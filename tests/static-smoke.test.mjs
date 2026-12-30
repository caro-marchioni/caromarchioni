import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { hasExpectedLanguage } from "../scripts/page-language.mjs";

const out = new URL("../out/", import.meta.url);

function readPage(path) {
  return readFileSync(new URL(path, out), "utf8");
}

test("English homepage renders the immersive portfolio sections", () => {
  const html = readPage("index.html");

  assert.ok(hasExpectedLanguage(html, "/"));
  for (const id of ["top", "services", "shift-left", "contact"]) {
    assert.ok(html.includes(`id="${id}"`), `Missing homepage section: ${id}`);
  }
  for (const content of [
    "Making progress intentional",
    "Quality Engineering",
    "Digital Operations",
    "Ready to move forward?",
  ]) {
    assert.ok(html.includes(content), `Missing homepage content: ${content}`);
  }
  assert.ok(html.includes("/images/barcelona-panorama.webp"));
  assert.ok(html.includes("/images/shift-left.webp"));
});

test("Spanish homepage renders localized content and routes", () => {
  const html = readPage("es.html");

  assert.ok(hasExpectedLanguage(html, "/es"));
  for (const content of [
    "Haciendo que el progreso sea intencional",
    "Diagnóstico de operaciones",
    "¿Listo para dar el siguiente paso?",
    "#services",
    "/es/about",
  ]) {
    assert.ok(html.includes(content), `Missing Spanish homepage content: ${content}`);
  }
});

test("experience routes export in both languages with contribution details", () => {
  for (const language of ["", "es/"]) {
    const directory = new URL(`${language}experience/`, out);
    const pages = readdirSync(directory).filter(name => name.endsWith(".html"));

    assert.ok(pages.includes("titan-os.html"));
    assert.ok(pages.includes("fx-digital.html"));
    for (const page of pages) {
      const html = readPage(`${language}experience/${page}`);
      assert.ok(html.includes("Responsibilities") || html.includes("Responsabilidades"), page);
      assert.ok(!html.includes("This page is ready for the full case study"), page);
    }
  }
});

test("about routes export in English and Spanish", () => {
  assert.ok(!readPage("about.html").includes("A multidisciplinary profile"));
  for (const page of ["about.html", "es/about.html"]) {
    const html = readPage(page);
    assert.ok(html.includes('class="detail-summary"'));
    assert.ok(!html.includes('id="about-expertise"'));
    assert.ok(!html.includes('class="skill-dial"'));
    assert.ok(html.includes('id="experience"'));
    assert.ok(html.includes('class="experience-grid"'));
  }
  for (const page of ["index.html", "es.html"]) {
    assert.ok(!readPage(page).includes('id="experience"'));
  }
  assert.ok(!readPage("es/about.html").includes("Un perfil multidisciplinario"));
});

test("immersive homepage photography is included in the static export", () => {
  for (const image of [
    "images/barcelona-panorama.webp",
    "images/consulting-workspace.webp",
    "images/shift-left.webp",
  ]) {
    assert.ok(readFileSync(new URL(image, out)).length > 0, `Missing image: ${image}`);
  }
});

test("every page is reachable and internal links preserve the locale and section", () => {
  const pages = new Map();
  for (const file of readdirSync(out, { recursive: true })) {
    if (!file.endsWith(".html") || file === "404.html") continue;
    const route = file === "index.html" ? "/" : "/" + file.slice(0, -5);
    pages.set(route, readPage(file));
  }

  const prefix = process.env.GITHUB_ACTIONS === "true" ? "/caromarchioni" : "";
  const origin = "https://example.test";
  const spanish = route => /^\/es(?:\/|$)/.test(route);
  const links = new Map();
  for (const [route, html] of pages) {
    const destinations = new Set();
    links.set(route, destinations);
    const counterpart = spanish(route) ? route.slice(3) || "/" : "/es" + (route === "/" ? "" : route);
    let switcher;
    for (const [tag, href] of html.matchAll(/<a\s[^>]*?\bhref="([^"]*)"[^>]*>/gi)) {
      const url = new URL(href, origin + prefix + route);
      if (url.origin !== origin) continue;
      assert.ok(url.pathname.startsWith(prefix), href);
      const target = url.pathname.slice(prefix.length) || "/";
      const destination = pages.get(target);
      assert.ok(destination, route + " links to missing page " + href);
      if (url.hash) {
        assert.ok(destination.includes('id="' + url.hash.slice(1) + '"'), route + " links to missing section " + href);
      }
      if (/\bhreflang=/i.test(tag)) {
        switcher = target;
      } else {
        assert.equal(spanish(target), spanish(route), route + " changes language via " + href);
        destinations.add(target);
      }
    }
    assert.equal(switcher, counterpart, "Wrong language switch on " + route);
  }

  for (const home of ["/", "/es"]) {
    const reachable = new Set([home]);
    for (const page of reachable) {
      for (const next of links.get(page)) reachable.add(next);
    }
    for (const page of pages.keys()) {
      if (spanish(page) === spanish(home)) assert.ok(reachable.has(page), "Unreachable page " + page);
    }
  }
});

test("services remain on the homepage without standalone pages or navigation links", () => {
  for (const page of ["services.html", "es/services.html"]) {
    assert.equal(existsSync(new URL(page, out)), false, page);
  }

  for (const page of ["index.html", "es.html"]) {
    const html = readPage(page);

    assert.ok(html.includes('id="services"'));
    assert.ok(html.includes('id="expertise"'));

    const nav = html.match(/<nav\b[^>]*>[\s\S]*?<\/nav>/i)?.[0];

    assert.ok(nav, `Missing navigation in ${page}`);
    assert.doesNotMatch(nav, /href="(?:[^"]*\/)?services\/?"/i);
  }

  assert.ok(readPage("index.html").includes("Business Health Assessment"));
  assert.ok(readPage("es.html").includes("Diagnóstico de operaciones"));
});

test("all service CTAs link directly to the localized contact page", () => {
  const prefix = process.env.GITHUB_ACTIONS === "true" ? "/caromarchioni" : "";

  for (const [page, label, destination] of [
    ["index.html", "Discuss this service", "/contact"],
    ["es.html", "Consultar sobre este servicio", "/es/contact"]
  ]) {
    const html = readPage(page);

    const links = [...html.matchAll(/<a\b[^>]*>/gi)]
      .map(match => match[0])
      .filter(tag => tag.includes(`aria-label="${label}`));

    assert.equal(links.length, 3);

    for (const link of links) {
      assert.ok(link.includes(`href="${prefix}${destination}"`), link);
    }
  }
});

test("all pages provide localized back-to-top footer navigation", () => {

  for (const file of readdirSync(out, { recursive: true })) {
    if (!file.endsWith(".html") || file === "404.html") continue;

    const html = readPage(file);
    const spanish = file === "es.html" || file.startsWith("es/");
    const topLabel = spanish ? "Volver arriba" : "Back to top";

    const footer = html.match(
      /<footer\b[^>]*class="gallery-footer"[^>]*>[\s\S]*?<\/footer>/i
    )?.[0];

    assert.ok(footer, `Missing footer in ${file}`);
    assert.equal(
      [...html.matchAll(/\bid="top"/g)].length,
      1,
      `Expected a unique top anchor in ${file}`
    );

    assert.ok(footer.includes('href="#top"'), file);
    assert.ok(footer.includes(topLabel), file);
    assert.ok(!footer.includes("footer-home-link"), file);
  }
});

test("contact pages provide localized back-to-home navigation", () => {
  const prefix = process.env.GITHUB_ACTIONS === "true" ? "/caromarchioni" : "";

  for (const [page, home, label] of [
    ["contact.html", "/", "Back to home"],
    ["es/contact.html", "/es", "Volver al inicio"]
  ]) {
    const html = readPage(page);

    const link = html.match(
      /<a\b[^>]*class="primary-action contact-back-link"[^>]*>[\s\S]*?<\/a>/i
    )?.[0];

    assert.ok(link, `Missing back link in ${page}`);
    assert.ok(link.includes(`href="${prefix}${home}"`), page);
    assert.ok(link.includes(label), page);
  }
});

test("primary CTA colours meet accessibility contrast requirements", () => {
  const base = readFileSync(new URL("../src/styles/base.css", import.meta.url), "utf8");
  const home = readFileSync(new URL("../src/styles/homepage.css", import.meta.url), "utf8");

  function token(css, name) {
    const match = css.match(new RegExp(`--${name}:\\s*(#[0-9a-f]{6});`, "i"));
    assert.ok(match, `Missing token: ${name}`);
    return match[1];
  }

  function luminance(hex) {
    const rgb = hex.slice(1).match(/.{2}/g).map(value => {
      const n = parseInt(value, 16) / 255;
      return n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4;
    });

    return rgb[0] * 0.2126 + rgb[1] * 0.7152 + rgb[2] * 0.0722;
  }

  function contrast(a, b) {
    const values = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (values[0] + 0.05) / (values[1] + 0.05);
  }

  const background = token(base, "cta-background");
  const foreground = token(base, "cta-foreground");
  const interactive = token(base, "cta-interactive-background");
  const interactiveText = token(base, "cta-interactive-foreground");

  assert.equal(background, "#B8432F");
  assert.equal(foreground, "#FFFFFF");
  assert.equal(interactive, "#F08A75");
  assert.equal(interactiveText, "#222222");

  assert.ok(contrast(background, foreground) >= 4.5);
  assert.ok(contrast(interactive, interactiveText) >= 4.5);

  for (const surface of [
    token(base, "paper"),
    token(base, "surface"),
    token(home, "editorial-light"),
    token(home, "editorial-surface")
  ]) {
    assert.ok(contrast(background, surface) >= 3);
  }

  assert.ok(contrast(interactive, token(home, "editorial-dark")) >= 3);
});

test("global navigation places the language switcher after About and Contact", () => {
  for (const file of readdirSync(out, { recursive: true })) {
    if (!file.endsWith(".html") || file === "404.html") continue;

    const nav = readPage(file).match(
      /<nav\b[^>]*class="gallery-nav"[^>]*>[\s\S]*?<\/nav>/i
    )?.[0];

    assert.ok(nav, `Missing global navigation in ${file}`);

    const about = nav.indexOf("gallery-nav-control gallery-link");
    const contact = nav.indexOf("gallery-nav-control gallery-connect");
    const language = nav.indexOf('class="language-toggle"');

    assert.ok(about >= 0, `Missing About link in ${file}`);
    assert.ok(contact > about, `Incorrect Contact position in ${file}`);
    assert.ok(language > contact, `Incorrect language switcher position in ${file}`);
  }
});

test("global navigation identifies the current About or Contact page", () => {
  for (const file of readdirSync(out, { recursive: true })) {
    if (!file.endsWith(".html") || file === "404.html") continue;

    const html = readPage(file);

    const about = html.match(
      /<a\b[^>]*class="gallery-nav-control gallery-link"[^>]*>/i
    )?.[0];

    const contact = html.match(
      /<a\b[^>]*class="gallery-nav-control gallery-connect"[^>]*>/i
    )?.[0];

    assert.ok(about, file);
    assert.ok(contact, file);

    assert.equal(
      about.includes('aria-current="page"'),
      ["about.html", "es/about.html"].includes(file),
      file
    );

    assert.equal(
      contact.includes('aria-current="page"'),
      ["contact.html", "es/contact.html"].includes(file),
      file
    );
  }
});

test("all service cards are fully clickable localized contact links", () => {
  const prefix = process.env.GITHUB_ACTIONS === "true" ? "/caromarchioni" : "";

  for (const [page, destination, label] of [
    ["index.html", "/contact", "Discuss this service"],
    ["es.html", "/es/contact", "Consultar sobre este servicio"]
  ]) {
    const html = readPage(page);

    const cards = [...html.matchAll(
      /<a\b[^>]*class="services-card"[^>]*>[\s\S]*?<\/a>/gi
    )].map(match => match[0]);

    assert.equal(cards.length, 3, page);

    for (const card of cards) {
      assert.ok(card.includes(`href="${prefix}${destination}"`), page);
      assert.ok(card.includes(`aria-label="${label}`), page);
      assert.ok(card.includes('class="services-type"'), page);
      assert.ok(card.includes("<h3"), page);
      assert.ok(card.includes('class="services-description"'), page);
      assert.ok(card.includes("<ul"), page);
      assert.ok(card.includes("<li"), page);
      assert.ok(card.includes('class="services-text-link"'), page);
      assert.equal([...card.matchAll(/<a\b/gi)].length, 1, "Nested link");
    }
  }
});

test("homepage contact section links to the questionnaire and LinkedIn without Calendly", () => {
  const prefix = process.env.GITHUB_ACTIONS === "true" ? "/caromarchioni" : "";

  for (const [page, destination] of [
    ["index.html", "/contact"],
    ["es.html", "/es/contact"]
  ]) {
    const section = readPage(page).match(
      /<section\b[^>]*\bid="contact"[^>]*>[\s\S]*?<\/section>/i
    )?.[0];

    assert.ok(section, page);
    assert.ok(section.includes(`href="${prefix}${destination}"`), page);
    assert.match(section, /href="https?:\/\/(?:www\.)?linkedin\.com\//i);
    assert.doesNotMatch(section, /calendly/i);
  }
});

test("Shift Left has one service CTA and Expertise links to the top of About", () => {
  const prefix = process.env.GITHUB_ACTIONS === "true" ? "/caromarchioni" : "";

  for (const [page, about] of [
    ["index.html", "/about"],
    ["es.html", "/es/about"]
  ]) {
    const html = readPage(page);

    const shift = html.match(
      /<section\b[^>]*\bid="shift-left"[^>]*>[\s\S]*?<\/section>/i
    )?.[0];

    assert.ok(shift, page);
    assert.equal([...shift.matchAll(/<a\b/gi)].length, 1, page);
    assert.ok(shift.includes('href="#services"'), page);

    const expertise = html.match(
      /<section\b[^>]*class="services-expertise"[^>]*>[\s\S]*?<\/section>/i
    )?.[0];

    assert.ok(expertise, page);
    assert.ok(expertise.includes(`href="${prefix}${about}"`), page);
    assert.equal([...expertise.matchAll(/<a\b/gi)].length, 1, page);
  }
});

test("About renders the editorial introduction and seven localized experience cards", () => {
  const prefix = process.env.GITHUB_ACTIONS === "true" ? "/caromarchioni" : "";
  const slugs = [
    "titan-os", "fx-digital", "grupo-digital", "revolt-digital",
    "learnlight", "entrelazando", "globant"
  ];

  for (const [page, locale, home, label, title] of [
    ["about.html", "", "/", "Back to home", "Professional experience"],
    ["es/about.html", "/es", "/es", "Volver al inicio", "Experiencia profesional"]
  ]) {
    const html = readPage(page);

    assert.match(html, /<main\b[^>]*class="[^"]*\beditorial-about\b[^"]*"/);
    assert.match(html, /<section\b(?=[^>]*id="main-content")(?=[^>]*data-nav-theme="dark")[^>]*>/);
    assert.match(html, /<section\b(?=[^>]*id="experience")(?=[^>]*data-nav-theme="light")[^>]*>/);

    assert.ok(html.includes(title), page);
    assert.doesNotMatch(html, /\bclass="about-subtitle"/);
    assert.doesNotMatch(html, /\bclass="immersive-expertise-areas"/);
    assert.doesNotMatch(html, /\bid="skills"/);

    const back = html.match(
      /<a\b[^>]*class="primary-action about-back-link"[^>]*>[\s\S]*?<\/a>/i
    )?.[0];

    assert.ok(back, `Missing back link in ${page}`);
    assert.ok(back.includes(`href="${prefix}${home}"`), page);
    assert.ok(back.includes(label), page);

    const cards = [...html.matchAll(/<a\b[^>]*class="exhibit-card"[^>]*>/g)]
      .map(match => match[0]);

    assert.equal(cards.length, slugs.length, page);

    for (const slug of slugs) {
      const card = cards.find(link => link.includes(`id="${slug}"`));
      assert.ok(card, `Missing ${slug} in ${page}`);
      assert.ok(card.includes(`href="${prefix}${locale}/experience/${slug}"`), card);
    }
  }
});

test("Contact renders the shared editorial layout and preserves the questionnaire", () => {
  for (const [page, intro, invitation, next] of [
    [
      "contact.html",
      "Every business is different",
      "Tell me a little about yours.",
      "review your responses"
    ],
    [
      "es/contact.html",
      "Cada negocio es diferente",
      "Cuéntame un poco sobre el tuyo.",
      "Revisaré tus respuestas"
    ]
  ]) {
    const html = readPage(page);

    const header = html.match(
      /<header\b(?=[^>]*class="contact-page-intro")(?=[^>]*data-nav-theme="dark")[^>]*>[\s\S]*?<\/header>/
    )?.[0];

    assert.ok(header, `Missing dark introduction in ${page}`);
    assert.ok(header.includes(`<p>${intro}</p>`), page);
    assert.ok(header.includes(`<p>${invitation}`), page);
    assert.ok(header.includes(next), page);
    assert.doesNotMatch(header, /What happens next\?|¿Qué sucede después\?/);

    assert.match(
      html,
      /<div\b(?=[^>]*class="contact-page-content")(?=[^>]*data-nav-theme="light")[^>]*>/
    );

    assert.ok(html.includes('class="questionnaire"'), page);
    assert.ok(html.includes('class="questionnaire-progress"'), page);
    assert.match(html, /<form\b/);
    assert.ok(html.includes('id="companyName"'), page);
    assert.ok(html.includes('id="email"'), page);
    assert.doesNotMatch(html, /\bclass="contact-page-next"/);
  }
});

test("navigation and CTA arrows use accessible SVG icons instead of emoji", () => {
  for (const page of [
    "index.html",
    "es.html",
    "about.html",
    "es/about.html",
    "contact.html",
    "es/contact.html",
  ]) {
    const html = readPage(page);

    const icons = [...html.matchAll(
      /<svg\b[^>]*class="arrow-icon(?: [^"]*)?"[^>]*>/g
    )];

    assert.ok(icons.length > 0, `Missing arrow icons in ${page}`);

    for (const [icon] of icons) {
      assert.match(icon, /stroke="currentColor"/);
      assert.match(icon, /aria-hidden="true"/);
      assert.match(icon, /focusable="false"/);
    }

    assert.doesNotMatch(html, /[↗↑→←↓]/, page);
  }
});
