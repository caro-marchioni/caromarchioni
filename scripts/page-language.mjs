export function hasExpectedLanguage(html, route) {
  const expected = route === "/es" || route.startsWith("/es/") ? "es" : "en";

  // Next.js can emit a doctype and build comments before the root tag.
  const root = html.match(/^(?:\s|<!doctype\s+html\s*>|<!--[\s\S]*?-->)*<html(?=\s|>)((?:[^>"']|"[^"]*"|'[^']*')*)>/i);
  if (!root) return false;

  // Consume whole attributes so data-lang and text inside quotes cannot match.
  const attributes = /\s+([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g;
  for (const [, name, doubleQuoted, singleQuoted, unquoted] of root[1].matchAll(attributes)) {
    if (name.toLowerCase() === "lang") {
      return (doubleQuoted ?? singleQuoted ?? unquoted)?.toLowerCase() === expected;
    }
  }
  return false;
}
