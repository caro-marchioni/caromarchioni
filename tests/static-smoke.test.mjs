import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

const out = new URL("../out/", import.meta.url);

test("static homepage includes the core professional sections", () => {
  const html = readFileSync(new URL("index.html", out), "utf8");
  for (const id of ["about", "expertise", "experience", "education", "contact"]) {
    assert.ok(html.includes('id="' + id + '"'), "Missing section: " + id);
  }
  for (const label of ["Fractional QA", "Quality Engineering", "University Teaching Qualification", "Titan OS"]) {
    assert.ok(html.includes(label), "Missing content: " + label);
  }
  assert.ok(html.includes("https://www.linkedin.com/in/carolina-mr/"));
});

test("experience routes export without case study placeholders", () => {
  const directory = new URL("experience/", out);
  const pages = readdirSync(directory).filter(name => name.endsWith(".html"));
  assert.ok(pages.includes("titan-os.html"));
  assert.ok(pages.includes("business-management.html"));
  for (const page of pages) {
    const html = readFileSync(new URL(page, directory), "utf8");
    assert.ok(!html.includes("This page is ready for the full case study"), page);
  }
});

test("homepage provides two clear service paths and a low-friction enquiry", () => {
  const html = readFileSync(new URL("index.html", out), "utf8");
  for (const id of ["business-operations", "software-quality"]) {
    assert.ok(html.includes('id="' + id + '"'), "Missing service destination: " + id);
    assert.ok(html.includes('href="#' + id + '"'), "Missing service link: " + id);
  }
  assert.ok(html.includes("Better processes."));
  assert.ok(html.includes("Stronger businesses."));
  assert.ok(html.includes("/images/gracia-hero.jpg"));
  assert.ok(readFileSync(new URL("images/gracia-hero.jpg", out)).length > 0);
  assert.ok(html.includes("mailto:carolina.marchioni@gmail.com?subject=Project%20enquiry"));
  assert.ok(!/<h1[^>]*>\s*Carolina Marchioni Reyes\s*<\/h1>/.test(html));
});

test("editorial homepage retains expandable service and career content", () => {
  const html = readFileSync(new URL("index.html", out), "utf8");
  for (const label of ["Digital Operations", "Process Improvement", "Fractional QA", "Quality Engineering", "More experience", "Technical training"]) {
    assert.ok(html.includes(label), "Missing content: " + label);
  }
  assert.ok(html.includes("<details"));
  assert.ok(html.includes("/images/chocon.jpg"));
  assert.ok(readFileSync(new URL("images/chocon.jpg", out)).length > 0);
});
