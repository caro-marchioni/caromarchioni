import type { Question } from "./contact-questionnaire";

export type Answers = Record<string, string | string[]>;

export type ValidationErrorCode =
  | "REQUIRED"
  | "INVALID_TYPE"
  | "INVALID_EMAIL"
  | "INVALID_URL"
  | "MAX_LENGTH"
  | "INVALID_SELECTION"
  | "INVALID_MULTIPLE";

export function validateAnswers(
  questions: readonly Question[],
  inputAnswers: Answers
): {
  errors: string[];
  answers: Answers;
  fieldErrors: Partial<Record<string, ValidationErrorCode>>;
};
