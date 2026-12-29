import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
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
    "Let’s talk.",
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
    "Hablemos.",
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

test("about and services routes export in English and Spanish", () => {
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
  assert.ok(readPage("services.html").includes("Digital business consulting"));
  assert.ok(readPage("es/services.html").includes("Consultoría de negocios digitales"));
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
