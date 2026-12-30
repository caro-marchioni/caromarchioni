import { test } from "node:test";
import assert from "node:assert/strict";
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
