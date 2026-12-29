import { test } from "node:test";
import assert from "node:assert/strict";
import { hasExpectedLanguage } from "../scripts/page-language.mjs";

function page(attributes) {
  return `<!DOCTYPE html><!--build-id--><html ${attributes}><body>
    <nav><a lang="en" href="/">EN</a><a lang="es" href="/es">ES</a></nav>
  </body></html>`;
}

test("a bilingual switcher cannot mask the wrong root language", () => {
  assert.equal(hasExpectedLanguage(page('lang="en"'), "/es/about"), false);
  assert.equal(hasExpectedLanguage(page('lang="es"'), "/about"), false);
});

test("missing root lang fails even with similar attributes and localized links", () => {
  assert.equal(hasExpectedLanguage(page('data-lang="es" hreflang="es"'), "/es"), false);
});

test("matching root language passes in both locales", () => {
  assert.equal(hasExpectedLanguage(page('lang="en"'), "/"), true);
  assert.equal(hasExpectedLanguage(page("class='site' lang='es'"), "/es/services"), true);
});
