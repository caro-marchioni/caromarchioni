import test from "node:test";
import assert from "node:assert/strict";
import worker from "../worker/index.mjs";

const origin = "https://caromarchionireyes.com";

const redirects = [
  ["/services", "/#services"],
  ["/services/", "/#services"],
  ["/services.html", "/#services"],
  ["/es/services", "/es#services"],
  ["/es/services/", "/es#services"],
  ["/es/services.html", "/es#services"]
];

for (const [source, destination] of redirects) {
  test(`redirects ${source} to ${destination}`, async () => {
    const response = await worker.fetch(new Request(origin + source), {});

    assert.equal(response.status, 301);
    assert.equal(response.headers.get("Location"), origin + destination);
  });
}

test("preserves query parameters", async () => {
  const response = await worker.fetch(
    new Request(origin + "/services?utm_source=linkedin"),
    {}
  );

  assert.equal(response.status, 301);
  assert.equal(
    response.headers.get("Location"),
    origin + "/?utm_source=linkedin#services"
  );
});

test("supports HEAD requests", async () => {
  const response = await worker.fetch(
    new Request(origin + "/services", { method: "HEAD" }),
    {}
  );

  assert.equal(response.status, 301);
  assert.equal(response.headers.get("Location"), origin + "/#services");
});

test("preserves existing static routes", async () => {
  const response = await worker.fetch(
    new Request(origin + "/about"),
    {
      ASSETS: {
        fetch: async () => new Response("About page")
      }
    }
  );

  assert.equal(response.status, 200);
  assert.equal(await response.text(), "About page");
});
