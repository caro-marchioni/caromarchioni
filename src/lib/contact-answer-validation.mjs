function isValidUrl(value) {
  try {
    const url = new URL(value);
    return ["http:", "https:"].includes(url.protocol);
  } catch {
    return false;
  }
}

export function validateAnswers(questions, inputAnswers) {
  const errors = [];
  const answers = {};
  const fieldErrors = {};

  function addError(id, code) {
    errors.push(id);
    fieldErrors[id] = code;
  }

  for (const question of questions) {
    const value = Object.hasOwn(inputAnswers, question.id)
      ? inputAnswers[question.id]
      : undefined;

    const allowed = question.options?.map(option => option.value) ?? [];

    if (question.type === "multiple") {
      if (
        question.required &&
        (value === undefined ||
          (Array.isArray(value) && value.length === 0))
      ) {
        addError(question.id, "REQUIRED");
        continue;
      }

      if (
        !Array.isArray(value) ||
        (question.required && value.length === 0) ||
        value.length > allowed.length ||
        new Set(value).size !== value.length ||
        !value.every(item => allowed.includes(item))
      ) {
        addError(question.id, "INVALID_MULTIPLE");
        continue;
      }

      answers[question.id] = value;
      continue;
    }

    if (value === undefined && !question.required) {
      answers[question.id] = "";
      continue;
    }

    if (value === undefined && question.required) {
      addError(question.id, "REQUIRED");
      continue;
    }

    if (typeof value !== "string") {
      addError(question.id, "INVALID_TYPE");
      continue;
    }

    const normalized = value.trim();

    if (question.required && !normalized) {
      addError(question.id, "REQUIRED");
      continue;
    }

    if (question.maxLength && value.length > question.maxLength) {
      addError(question.id, "MAX_LENGTH");
      continue;
    }

    if (question.type === "single" && !allowed.includes(normalized)) {
      addError(question.id, "INVALID_SELECTION");
      continue;
    }

    if (
      question.type === "email" &&
      (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized) ||
        /[\r\n]/.test(value))
    ) {
      addError(question.id, "INVALID_EMAIL");
      continue;
    }

    if (
      question.type === "url" &&
      normalized &&
      !isValidUrl(normalized)
    ) {
      addError(question.id, "INVALID_URL");
      continue;
    }

    answers[question.id] = normalized;
  }

  return { errors, answers, fieldErrors };
}
