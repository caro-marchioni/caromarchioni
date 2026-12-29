import { validateAnswers } from "../src/lib/contact-answer-validation.mjs";
import questionnaire from "../src/lib/contact-questionnaire.json"
  with { type: "json" };

const questions = questionnaire.flatMap(step => step.questions);

function isRecord(value) {
  return value !== null &&
    typeof value === "object" &&
    !Array.isArray(value);
}

export function validateContactSubmission(data) {
  if (
    !isRecord(data) ||
    data.version !== 1 ||
    !["en", "es"].includes(data.locale) ||
    typeof data.token !== "string" ||
    !data.token.trim() ||
    data.token.length > 2048 ||
    !isRecord(data.answers)
  ) {
    return { valid: false, errors: ["Invalid submission"] };
  }

  const errors = [];

  const allowedFields = new Set(questions.map(q => q.id));

  for (const field of Object.keys(data.answers)) {
    if (!allowedFields.has(field)) {
      errors.push(field);
    }
  }

  const result = validateAnswers(questions, data.answers);
  errors.push(...result.errors);
  const answers = result.answers;

  if (errors.length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    data: {
      version: data.version,
      locale: data.locale,
      token: data.token,
      answers,
    },
  };
}
