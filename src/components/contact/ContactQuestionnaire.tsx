"use client";

import { ArrowIcon } from "@/components/ArrowIcon";
import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import type { Locale } from "@/lib/i18n";
import { Turnstile } from "@/app/turnstile";
import { useQuestionnaireSubmission } from "@/hooks/useQuestionnaireSubmission";
import {
  questionnaire,
  questionnaireCopy,
  type Question,
} from "@/lib/contact-questionnaire";

import {
  validateAnswers,
  type Answers,
  type ValidationErrorCode,
} from "@/lib/contact-answer-validation.mjs";

export function ContactQuestionnaire({ locale }: { locale: Locale }) {
  const t = questionnaireCopy[locale];

  const {
    submit,
    isSubmitting,
    submissionError,
    challengeAttempt
  } = useQuestionnaireSubmission(locale);

  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [completed, setCompleted] = useState(false);

  const headingRef = useRef<HTMLHeadingElement>(null);
  const shouldFocus = useRef(false);

  const currentStep = questionnaire[step];
  const isLastStep = step === questionnaire.length - 1;

  useEffect(() => {
    if (shouldFocus.current) {
      headingRef.current?.focus();
      shouldFocus.current = false;
    }
  }, [step, completed]);

  function updateAnswer(id: string, value: string | string[]) {
    setAnswers(previous => ({
      ...previous,
      [id]: value,
    }));

    setErrors(previous => {
      const next = { ...previous };
      delete next[id];
      return next;
    });
  }

  function toggleOption(id: string, value: string) {
    const current = answers[id];
    const selected = Array.isArray(current) ? current : [];

    updateAnswer(
      id,
      selected.includes(value)
        ? selected.filter(item => item !== value)
        : [...selected, value]
    );
  }

  function validateStep() {
    const result = validateAnswers(currentStep.questions, answers);

    const messages: Record<ValidationErrorCode, string> = {
      REQUIRED: t.requiredError,
      INVALID_TYPE: t.invalidError,
      INVALID_EMAIL: t.emailError,
      INVALID_URL: t.urlError,
      MAX_LENGTH: t.lengthError,
      INVALID_SELECTION: t.selectionError,
      INVALID_MULTIPLE: t.multipleError,
    };

    const nextErrors: Record<string, string> = {};

    for (const id of result.errors) {
      const code = result.fieldErrors[id];
      nextErrors[id] = code ? messages[code] : t.invalidError;
    }

    setErrors(nextErrors);

    const firstError = result.errors[0];

    if (firstError) {
      document.getElementById(firstError)?.focus();
    }

    return result.errors.length === 0;
  }

  async function handleContinue(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSubmitting || !validateStep()) return;

    if (isLastStep) {
      const formData = new FormData(event.currentTarget);
      const token = String(formData.get("cf-turnstile-response") || "");

      const success = await submit(answers, token);

      if (success) {
        shouldFocus.current = true;
        setCompleted(true);
        setAnswers({});
      }

      return;
    }

    shouldFocus.current = true;

    setStep(previous => previous + 1);
  }

  function handleBack() {
    setErrors({});
    shouldFocus.current = true;
    setStep(previous => Math.max(0, previous - 1));
  }

  function renderQuestion(question: Question) {
    const value = answers[question.id];
    const textValue = typeof value === "string" ? value : "";
    const error = errors[question.id];
    const errorId = `${question.id}-error`;

    const label = (
      <>
        {question.label[locale]}
        {question.required ? (
          <span className="question-required" aria-hidden="true"> *</span>
        ) : (
          <span className="question-optional"> ({t.optional})</span>
        )}
      </>
    );

    const errorMessage = error ? (
      <p id={errorId} className="question-error" role="alert">
        {error}
      </p>
    ) : null;

    if (question.type === "multiple") {
      const selected = Array.isArray(value) ? value : [];
      const hintId = `${question.id}-hint`;
      const hint = question.required
        ? locale === "en"
          ? "Select at least one option (required)."
          : "Selecciona al menos una opción (obligatorio)."
        : t.multiple;

      return (
        <fieldset
          key={question.id}
          className="question-field"
          id={question.id}
          tabIndex={-1}
          aria-describedby={error ? `${hintId} ${errorId}` : hintId}
          aria-invalid={Boolean(error)}
        >
          <legend>{label}</legend>
          <p id={hintId} className="question-hint">{hint}</p>

          <div className="question-options">
            {question.options?.map(option => (
              <label
                key={option.value}
                className="question-option"
                data-selected={selected.includes(option.value)}
              >
                <input
                  type="checkbox"
                  name={question.id}
                  value={option.value}
                  checked={selected.includes(option.value)}
                  onChange={() => toggleOption(question.id, option.value)}
                />
                <span>{option.label[locale]}</span>
              </label>
            ))}
          </div>

          {errorMessage}
        </fieldset>
      );
    }

    const fieldProps = {
      id: question.id,
      name: question.id,
      required: question.required,
      value: textValue,
      "aria-invalid": Boolean(error),
      "aria-describedby": error ? errorId : undefined,
    };

    return (
      <div key={question.id} className="question-field">
        <label htmlFor={question.id}>{label}</label>

        {question.type === "single" ? (
          <select
            {...fieldProps}
            onChange={event =>
              updateAnswer(question.id, event.target.value)
            }
          >
            <option value="">{t.select}</option>

            {question.options?.map(option => (
              <option key={option.value} value={option.value}>
                {option.label[locale]}
              </option>
            ))}
          </select>
        ) : question.type === "textarea" ? (
          <textarea
            {...fieldProps}
            rows={4}
            maxLength={question.maxLength}
            onChange={event =>
              updateAnswer(question.id, event.target.value)
            }
          />
        ) : (
          <input
            {...fieldProps}
            type={question.type}
            maxLength={question.maxLength}
            autoComplete={
              question.id === "email" ? "email" :
              question.id === "companyName" ? "organization" :
              question.id === "website" ? "url" :
              undefined
            }
            onChange={event =>
              updateAnswer(question.id, event.target.value)
            }
          />
        )}

        {errorMessage}
      </div>
    );
  }

  if (completed) {
    return (
      <section className="questionnaire-complete">
        <h2 ref={headingRef} tabIndex={-1}>
          {locale === "en"
            ? "Thank you for getting in touch."
            : "Gracias por ponerte en contacto."}
        </h2>

        <p role="status">
          {locale === "en"
            ? "Your enquiry has been submitted successfully. I will review your answers and get back to you."
            : "Tu consulta se ha enviado correctamente. Revisaré tus respuestas y me pondré en contacto contigo."}
        </p>


      </section>
    );
  }

  return (
    <section className="questionnaire" aria-labelledby="questionnaire-title">
      <header className="questionnaire-header">
        <h2 id="questionnaire-title">{t.title}</h2>
        <p>{t.description}</p>
      </header>

      <ol className="questionnaire-progress" aria-label={t.step}>
        {questionnaire.map((item, index) => (
          <li
            key={item.title.en}
            data-active={index === step}
            data-complete={index < step}
            aria-current={index === step ? "step" : undefined}
          >
            <span className="questionnaire-progress-bar" />
            <span>{item.title[locale]}</span>
          </li>
        ))}
      </ol>

      <form noValidate onSubmit={handleContinue}>
        <div className="questionnaire-step-heading">
          <p>
            {t.step} {step + 1} {t.of} {questionnaire.length}
          </p>

          <h3 ref={headingRef} tabIndex={-1}>
            {currentStep.title[locale]}
          </h3>
        </div>

        <fieldset className="questionnaire-fields" disabled={isSubmitting}>
          {currentStep.questions.map(renderQuestion)}
        </fieldset>

        {isLastStep && (
          <Turnstile
            key={challengeAttempt}
            locale={locale}
            theme="light"
          />
        )}

        {isLastStep && submissionError && (
          <p className="question-error" role="alert">
            {submissionError}
          </p>
        )}

        <p className="questionnaire-privacy">{t.privacy}</p>

        <div className="questionnaire-actions">
          {step > 0 && (
            <button
              type="button"
              className="questionnaire-back"
              onClick={handleBack}
              disabled={isSubmitting}
            >
              <ArrowIcon direction="left" /> {t.back}
            </button>
          )}

          <button
            type="submit"
            className="questionnaire-next"
            disabled={isSubmitting}
            aria-busy={isSubmitting}
          >
            {isLastStep
              ? isSubmitting
                ? locale === "en" ? "Sending..." : "Enviando..."
                : t.submit
              : t.continue}
            <ArrowIcon direction="right" />
          </button>
        </div>
      </form>
    </section>
  );
}
