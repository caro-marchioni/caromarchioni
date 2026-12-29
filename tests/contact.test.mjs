import { validBody } from "./fixtures/contact-submission.mjs";
import test from "node:test";
import assert from "node:assert/strict";
import worker from "../worker/index.mjs";

const origin = "https://caromarchionireyes.com";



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
  assert.equal(sent[0].replyTo, validBody.answers.email);
});

test("rejects GET requests", async t => {
  const { env } = setup(t);

  const response = await worker.fetch(
    new Request(`${origin}/api/contact`),
    env
  );

  assert.equal(response.status, 405);
  assert.equal((await response.json()).code, "METHOD_NOT_ALLOWED");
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
  assert.equal((await response.json()).code, "FORBIDDEN");
  assert.equal(sent.length, 0);
});

test("rejects an invalid email", async t => {
  const { env, sent } = setup(t);

  const response = await worker.fetch(
    request({ ...validBody, answers: { ...validBody.answers, email: "invalid" } }),
    env
  );

  assert.equal(response.status, 400);
  assert.equal((await response.json()).code, "VALIDATION_ERROR");
  assert.equal(sent.length, 0);
});

test("rejects an empty business description", async t => {
  const { env, sent } = setup(t);

  const response = await worker.fetch(
    request({ ...validBody, answers: { ...validBody.answers, businessDescription: "" } }),
    env
  );

  assert.equal(response.status, 400);
  assert.equal((await response.json()).code, "VALIDATION_ERROR");
  assert.equal(sent.length, 0);
});

test("rejects business descriptions exceeding 1500 characters", async t => {
  const { env } = setup(t);

  const response = await worker.fetch(
    request({ ...validBody, answers: { ...validBody.answers, businessDescription: "a".repeat(1501) } }),
    env
  );

  assert.equal(response.status, 400);
  assert.equal((await response.json()).code, "VALIDATION_ERROR");
});

test("rejects a failed Turnstile verification", async t => {
  const { env, sent } = setup(t);

  fetch.mock.mockImplementation(async () =>
    Response.json({ success: false })
  );

  const response = await worker.fetch(request(), env);

  assert.equal(response.status, 403);
  assert.equal((await response.json()).code, "SECURITY_VERIFICATION_FAILED");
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
  assert.equal((await response.json()).code, "SECURITY_VERIFICATION_FAILED");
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
  assert.equal((await response.json()).code, "DELIVERY_FAILED");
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

test("includes English questionnaire content in the email", async t => {
  const { env, sent } = setup(t);
  const response = await worker.fetch(request(), env);

  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { success: true });
  assert.equal(sent.length, 1);
  assert.ok(sent[0].text.includes("Language: en"));
  assert.ok(sent[0].text.includes(validBody.answers.companyName));
  assert.ok(sent[0].text.includes(validBody.answers.businessDescription));
});

test("includes Spanish questionnaire content in the email", async t => {
  const { env, sent } = setup(t);
  const response = await worker.fetch(
    request({ ...validBody, locale: "es" }),
    env
  );

  assert.equal(response.status, 200);
  assert.equal(sent.length, 1);
  assert.ok(sent[0].text.includes("Language: es"));
  assert.ok(sent[0].text.includes(validBody.answers.companyName));
});

test("formats questionnaire option labels in the email", async t => {
  const { env, sent } = setup(t);
  const { default: questionnaire } = await import(
    "../src/lib/contact-questionnaire.json",
    { with: { type: "json" } }
  );

  const response = await worker.fetch(request(), env);

  assert.equal(response.status, 200);

  for (const step of questionnaire) {
    for (const question of step.questions) {
      assert.ok(sent[0].text.includes(question.label.en));

      if (!question.options) continue;

      const answer = validBody.answers[question.id];
      const values = Array.isArray(answer) ? answer : [answer];

      for (const option of question.options) {
        if (values.includes(option.value)) {
          assert.ok(sent[0].text.includes(option.label.en));
        }
      }
    }
  }
});

test("excludes security credentials from the email", async t => {
  const { env, sent } = setup(t);
  const response = await worker.fetch(request(), env);

  assert.equal(response.status, 200);
  assert.equal(sent[0].text.includes(validBody.token), false);
  assert.equal(sent[0].text.includes(env.TURNSTILE_SECRET_KEY), false);
});

test("rejects a mismatched Turnstile hostname", async t => {
  const { env, sent } = setup(t);

  fetch.mock.mockImplementation(async () =>
    Response.json({
      success: true,
      hostname: "example.com",
      action: "contact"
    })
  );

  const response = await worker.fetch(request(), env);

  assert.equal(response.status, 403);
  assert.equal((await response.json()).code, "SECURITY_VERIFICATION_FAILED");
  assert.equal(sent.length, 0);
});

test("handles a missing Turnstile secret", async t => {
  const { env, sent } = setup(t, {
    TURNSTILE_SECRET_KEY: undefined
  });

  const response = await worker.fetch(request(), env);

  assert.equal(response.status, 503);
  assert.equal((await response.json()).code, "SERVICE_UNAVAILABLE");
  assert.equal(sent.length, 0);
});

test("rejects malformed JSON", async t => {
  const { env, sent } = setup(t);
  const response = await worker.fetch(
    request(validBody, { body: "invalid-json" }),
    env
  );

  assert.equal(response.status, 400);
  assert.equal((await response.json()).code, "INVALID_REQUEST");
  assert.equal(sent.length, 0);
});

test("rejects unsupported content types", async t => {
  const { env, sent } = setup(t);
  const response = await worker.fetch(
    request(validBody, {
      headers: {
        "Content-Type": "text/plain",
        Origin: origin
      }
    }),
    env
  );

  assert.equal(response.status, 415);
  assert.equal((await response.json()).code, "INVALID_CONTENT_TYPE");
  assert.equal(sent.length, 0);
});

test("rejects oversized requests", async t => {
  const { env, sent } = setup(t);
  const response = await worker.fetch(
    request(validBody, { body: "a".repeat(49153) }),
    env
  );

  assert.equal(response.status, 413);
  assert.equal((await response.json()).code, "PAYLOAD_TOO_LARGE");
  assert.equal(sent.length, 0);
});

test("rejects legacy contact submissions", async t => {
  const { env, sent } = setup(t);
  const response = await worker.fetch(
    request({
      firstName: "Jane",
      lastName: "Smith",
      email: "jane@example.com",
      message: "Legacy enquiry",
      token: "test-token"
    }),
    env
  );

  assert.equal(response.status, 400);
  assert.equal((await response.json()).code, "VALIDATION_ERROR");
  assert.equal(sent.length, 0);
});

test("handles a Turnstile service HTTP failure", async t => {
  const { env, sent } = setup(t);

  fetch.mock.mockImplementation(async () =>
    Response.json(
      { success: false },
      { status: 503 }
    )
  );

  const response = await worker.fetch(request(), env);

  assert.equal(response.status, 503);
  assert.equal((await response.json()).code, "SERVICE_UNAVAILABLE");
  assert.equal(sent.length, 0);
});

test("handles a Turnstile network failure", async t => {
  const { env, sent } = setup(t);

  fetch.mock.mockImplementation(async () => {
    throw new Error("Network unavailable");
  });

  const response = await worker.fetch(request(), env);

  assert.equal(response.status, 503);
  assert.equal((await response.json()).code, "SERVICE_UNAVAILABLE");
  assert.equal(sent.length, 0);
});
