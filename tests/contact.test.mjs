import test from "node:test";
import assert from "node:assert/strict";
import worker from "../worker/index.mjs";

const origin = "https://caromarchionireyes.com";

const validBody = {
  firstName: "Test",
  lastName: "User",
  email: "test@example.com",
  message: "Testing the contact form.",
  token: "test-token"
};

function request(body = validBody, options = {}) {
  return new Request(`${origin}/api/contact`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Origin: origin
    },
    body: JSON.stringify(body),
    ...options
  });
}

function setup(t, overrides = {}) {
  const sent = [];

  const env = {
    TURNSTILE_SECRET_KEY: "test-secret",
    EMAIL: {
      async send(email) {
        sent.push(email);
      }
    },
    ASSETS: {
      async fetch() {
        return new Response("Static website");
      }
    },
    ...overrides
  };

  t.mock.method(globalThis, "fetch", async () =>
    Response.json({
      success: true,
      hostname: "caromarchionireyes.com",
      action: "contact"
    })
  );

  return { env, sent };
}

test("sends a valid contact enquiry", async t => {
  const { env, sent } = setup(t);

  const response = await worker.fetch(request(), env);

  assert.equal(response.status, 200);
  assert.equal(sent.length, 1);
  assert.equal(sent[0].to, "carolina.marchioni@gmail.com");
  assert.equal(sent[0].from, "info@caromarchionireyes.com");
  assert.equal(sent[0].replyTo, validBody.email);
});

test("rejects GET requests", async t => {
  const { env } = setup(t);

  const response = await worker.fetch(
    new Request(`${origin}/api/contact`),
    env
  );

  assert.equal(response.status, 405);
});

test("rejects requests from another origin", async t => {
  const { env, sent } = setup(t);

  const response = await worker.fetch(
    request(validBody, {
      headers: {
        "Content-Type": "application/json",
        Origin: "https://example.com"
      }
    }),
    env
  );

  assert.equal(response.status, 403);
  assert.equal(sent.length, 0);
});

test("rejects an invalid email", async t => {
  const { env, sent } = setup(t);

  const response = await worker.fetch(
    request({ ...validBody, email: "invalid" }),
    env
  );

  assert.equal(response.status, 400);
  assert.equal(sent.length, 0);
});

test("rejects an empty message", async t => {
  const { env, sent } = setup(t);

  const response = await worker.fetch(
    request({ ...validBody, message: "" }),
    env
  );

  assert.equal(response.status, 400);
  assert.equal(sent.length, 0);
});

test("rejects messages exceeding 2000 characters", async t => {
  const { env } = setup(t);

  const response = await worker.fetch(
    request({ ...validBody, message: "a".repeat(2001) }),
    env
  );

  assert.equal(response.status, 400);
});

test("rejects a failed Turnstile verification", async t => {
  const { env, sent } = setup(t);

  fetch.mock.mockImplementation(async () =>
    Response.json({ success: false })
  );

  const response = await worker.fetch(request(), env);

  assert.equal(response.status, 403);
  assert.equal(sent.length, 0);
});

test("rejects a mismatched Turnstile action", async t => {
  const { env, sent } = setup(t);

  fetch.mock.mockImplementation(async () =>
    Response.json({
      success: true,
      hostname: "caromarchionireyes.com",
      action: "different-action"
    })
  );

  const response = await worker.fetch(request(), env);

  assert.equal(response.status, 403);
  assert.equal(sent.length, 0);
});

test("handles email delivery failure", async t => {
  const { env } = setup(t, {
    EMAIL: {
      async send() {
        throw new Error("Email service unavailable");
      }
    }
  });

  const response = await worker.fetch(request(), env);

  assert.equal(response.status, 502);
});

test("preserves static website routing", async t => {
  const { env } = setup(t);

  const response = await worker.fetch(
    new Request(origin),
    env
  );

  assert.equal(response.status, 200);
  assert.equal(await response.text(), "Static website");
});
