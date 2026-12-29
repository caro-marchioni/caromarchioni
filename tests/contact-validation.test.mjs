import test from "node:test";
import assert from "node:assert/strict";
import { validateContactSubmission } from "../worker/contact-validation.mjs";

const validBody = {
  version: 1,
  locale: "en",
  token: "test-token",
  answers: {
    companyName: "Example Company",
    contactName: "Jane Smith, Founder",
    email: "jane@example.com",
    website: "https://example.com",
    businessDescription: "Digital services",
    teamSize: "6-10",
    customerType: "b2b",
    businessStage: "growing",
    improvementAreas: ["processes", "automation"],
    challenges: ["dependency", "manual"],
    objectives: ["efficiency", "growth"],
    tools: "Notion and Slack",
    previousConsulting: "",
    additionalInformation: ""
  }
};

test("accepts a valid questionnaire", () => {
  const result = validateContactSubmission(validBody);
  assert.equal(result.valid, true);
});

test("accepts Spanish submissions", () => {
  const result = validateContactSubmission({
    ...validBody,
    locale: "es"
  });
  assert.equal(result.valid, true);
});

test("accepts omitted optional fields", () => {
  const body = structuredClone(validBody);
  delete body.answers.website;
  delete body.answers.previousConsulting;
  delete body.answers.additionalInformation;
  assert.equal(validateContactSubmission(body).valid, true);
});

const invalidAnswers = [
  ["empty company name", "companyName", ""],
  ["whitespace-only contact name", "contactName", "   "],
  ["invalid email", "email", "invalid"],
  ["invalid website", "website", "not-a-url"],
  ["unsupported URL protocol", "website", "ftp://example.com"],
  ["invalid team size", "teamSize", "unknown"],
  ["invalid customer type", "customerType", "unknown"],
  ["invalid business stage", "businessStage", "unknown"],
  ["empty improvement areas", "improvementAreas", []],
  ["invalid challenge", "challenges", ["unknown"]],
  ["duplicate objectives", "objectives", ["growth", "growth"]],
  ["incorrect answer type", "tools", 123],
  ["excessive text length", "businessDescription", "a".repeat(1501)],
  ["unknown field", "unexpectedField", "value"]
];

for (const [description, field, value] of invalidAnswers) {
  test("rejects " + description, () => {
    const body = structuredClone(validBody);
    body.answers[field] = value;

    const result = validateContactSubmission(body);

    assert.equal(result.valid, false);
    assert.ok(result.errors.includes(field));
  });
}

test("rejects a missing required field", () => {
  const body = structuredClone(validBody);
  delete body.answers.companyName;
  assert.equal(validateContactSubmission(body).valid, false);
});

test("rejects a missing security token", () => {
  const body = structuredClone(validBody);
  delete body.token;
  assert.equal(validateContactSubmission(body).valid, false);
});

test("rejects an unsupported locale", () => {
  assert.equal(validateContactSubmission({
    ...validBody,
    locale: "fr"
  }).valid, false);
});

test("rejects an unsupported schema version", () => {
  assert.equal(validateContactSubmission({
    ...validBody,
    version: 2
  }).valid, false);
});
