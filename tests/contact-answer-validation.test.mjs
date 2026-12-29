import test from "node:test";
import assert from "node:assert/strict";

import questionnaire from "../src/lib/contact-questionnaire.json"
  with { type: "json" };

import { validateAnswers } from "../src/lib/contact-answer-validation.mjs";
import { validBody } from "./fixtures/contact-submission.mjs";

const firstStep = questionnaire[0].questions;

test("accepts valid first-step answers without later steps", () => {
  const answers = Object.fromEntries(
    firstStep.map(question => [
      question.id,
      validBody.answers[question.id]
    ])
  );

  const result = validateAnswers(firstStep, answers);

  assert.deepEqual(result.errors, []);
  assert.deepEqual(result.fieldErrors, {});
});

const cases = [
  ["accepts HTTPS website", "website", "https://example.com", null],
  ["accepts HTTP website", "website", "http://example.com", null],
  ["accepts empty optional website", "website", "", null],
  ["accepts omitted optional website", "website", undefined, null],
  ["rejects FTP website", "website", "ftp://example.com", "INVALID_URL"],
  ["rejects missing URL protocol", "website", "example.com", "INVALID_URL"],
  ["rejects JavaScript URL", "website", "javascript:alert(1)", "INVALID_URL"],
  ["rejects invalid email", "email", "invalid-email", "INVALID_EMAIL"],
  ["rejects empty email", "email", "", "REQUIRED"],
  ["rejects whitespace-only company", "companyName", "   ", "REQUIRED"],
  ["rejects missing contact name", "contactName", undefined, "REQUIRED"],
  ["rejects excessive company name", "companyName", "a".repeat(151), "MAX_LENGTH"],
  ["rejects invalid team size", "teamSize", "invalid", "INVALID_SELECTION"],
  ["rejects incorrect answer type", "companyName", 123, "INVALID_TYPE"]
];

for (const [name, field, value, expected] of cases) {
  test(name, () => {
    const answers = { ...validBody.answers };

    if (value === undefined) {
      delete answers[field];
    } else {
      answers[field] = value;
    }

    const result = validateAnswers(firstStep, answers);

    assert.deepEqual(result.errors, expected ? [field] : []);
    assert.equal(result.fieldErrors[field], expected ?? undefined);
  });
}

const secondStep = questionnaire[1].questions;

test("rejects empty required multiple selection", () => {
  const result = validateAnswers(secondStep, {
    ...validBody.answers,
    improvementAreas: []
  });

  assert.deepEqual(result.errors, ["improvementAreas"]);
  assert.equal(result.fieldErrors.improvementAreas, "REQUIRED");
});

test("rejects invalid multiple selection", () => {
  const result = validateAnswers(secondStep, {
    ...validBody.answers,
    improvementAreas: ["invalid"]
  });

  assert.deepEqual(result.errors, ["improvementAreas"]);
  assert.equal(result.fieldErrors.improvementAreas, "INVALID_MULTIPLE");
});

test("rejects duplicate multiple selections", () => {
  const result = validateAnswers(secondStep, {
    ...validBody.answers,
    improvementAreas: ["processes", "processes"]
  });

  assert.deepEqual(result.errors, ["improvementAreas"]);
  assert.equal(result.fieldErrors.improvementAreas, "INVALID_MULTIPLE");
});

test("validation does not mutate existing answers", () => {
  const answers = {
    ...validBody.answers,
    companyName: "  Example Company  "
  };

  const original = structuredClone(answers);
  const result = validateAnswers(firstStep, answers);

  assert.deepEqual(result.errors, []);
  assert.deepEqual(answers, original);
  assert.equal(result.answers.companyName, "Example Company");
});
