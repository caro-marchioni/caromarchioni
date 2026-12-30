import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { getGalleryNavTheme } from "../src/lib/gallery-nav-theme.mjs";

test("navbar remains dark at the initial scroll position", () => {
  assert.equal(getGalleryNavTheme(0, 76, []), "dark");
  assert.equal(getGalleryNavTheme(-5, 76, []), "dark");
});

test("navbar becomes light when scrolling over dark content", () => {
  assert.equal(getGalleryNavTheme(1, 76, []), "light");
});

test("navbar becomes dark over a light section", () => {
  assert.equal(
    getGalleryNavTheme(500, 76, [{ top: 0, bottom: 400 }]),
    "dark"
  );
});

test("navbar switches themes correctly at section boundaries", () => {
  assert.equal(
    getGalleryNavTheme(500, 76, [{ top: 76, bottom: 400 }]),
    "dark"
  );

  assert.equal(
    getGalleryNavTheme(900, 76, [{ top: -400, bottom: 76 }]),
    "light"
  );
});

test("navbar returns to dark when scrolling back to the top", () => {
  assert.equal(getGalleryNavTheme(1, 76, []), "light");
  assert.equal(getGalleryNavTheme(0, 76, []), "dark");
});

test("adaptive navbar observes Home, About and Contact page containers", () => {
  const source = readFileSync(
    new URL("../src/app/gallery-nav.tsx", import.meta.url),
    "utf8"
  );

  assert.match(
    source,
    /\.closest\(\s*"\.immersive-homepage, \.editorial-about, \.contact-page-shell"\s*\)/
  );

  assert.ok(
    source.includes(':scope > main > [data-nav-theme="light"]'),
    "Contact light section must be observed inside main"
  );
});

test("mobile navbar remains dark while the scroll position settles near the top", () => {
  for (const scrollY of [-5, 0, 0.5, 1, 4, 8]) {
    assert.equal(getGalleryNavTheme(scrollY, 76, [], 8), "dark");
  }

  assert.equal(getGalleryNavTheme(9, 76, [], 8), "light");
  assert.equal(getGalleryNavTheme(4, 76, [], 8), "dark");
  assert.equal(getGalleryNavTheme(0, 76, [], 8), "dark");
});
