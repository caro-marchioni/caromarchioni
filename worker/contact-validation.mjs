import questionnaire from "../src/lib/contact-questionnaire.json"
  with { type: "json" };

const questions = questionnaire.flatMap(step => step.questions);

function isRecord(value) {
  return value !== null &&
    typeof value === "object" &&
    !Array.isArray(value);
}

function isValidUrl(value) {
  try {
    const url = new URL(value);
    return ["http:", "https:"].includes(url.protocol);
  } catch {
    return false;
  }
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
  const answers = {};

  const allowedFields = new Set(questions.map(q => q.id));

  for (const field of Object.keys(data.answers)) {
    if (!allowedFields.has(field)) {
      errors.push(field);
    }
  }

  for (const question of questions) {
    const value = Object.hasOwn(data.answers, question.id)
      ? data.answers[question.id]
      : undefined;

    const allowed = question.options?.map(option => option.value) ?? [];

    if (question.type === "multiple") {
      if (
        !Array.isArray(value) ||
        (question.required && value.length === 0) ||
        value.length > allowed.length ||
        new Set(value).size !== value.length ||
        !value.every(item => allowed.includes(item))
      ) {
        errors.push(question.id);
        continue;
      }

      answers[question.id] = value;
      continue;
    }

    if (value === undefined && !question.required) {
      answers[question.id] = "";
      continue;
    }

    if (typeof value !== "string") {
      errors.push(question.id);
      continue;
    }

    const normalized = value.trim();

    if (
      (question.required && !normalized) ||
      (question.maxLength && value.length > question.maxLength)
    ) {
      errors.push(question.id);
      continue;
    }

    if (question.type === "single" && !allowed.includes(normalized)) {
      errors.push(question.id);
      continue;
    }

    if (
      question.type === "email" &&
      (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized) ||
        /[\r\n]/.test(value))
    ) {
      errors.push(question.id);
      continue;
    }

    if (
      question.type === "url" &&
      normalized &&
      !isValidUrl(normalized)
    ) {
      errors.push(question.id);
      continue;
    }

    answers[question.id] = normalized;
  }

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
