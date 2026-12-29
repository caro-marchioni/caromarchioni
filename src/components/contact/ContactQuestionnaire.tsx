"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import type { Locale } from "@/lib/i18n";
import {
  questionnaire,
  questionnaireCopy,
  type Question,
} from "@/lib/contact-questionnaire";

type Answers = Record<string, string | string[]>;

export function ContactQuestionnaire({ locale }: { locale: Locale }) {
  const t = questionnaireCopy[locale];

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
    const nextErrors: Record<string, string> = {};

    for (const question of currentStep.questions) {
      const value = answers[question.id];

      const empty = Array.isArray(value)
        ? value.length === 0
        : !value?.trim();

      if (question.required && empty) {
        nextErrors[question.id] = t.requiredError;
      }
    }

    setErrors(nextErrors);

    const firstError = Object.keys(nextErrors)[0];

    if (firstError) {
      document.getElementById(firstError)?.focus();
    }

    return Object.keys(nextErrors).length === 0;
  }

  function handleContinue(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!validateStep()) return;

    shouldFocus.current = true;

    if (isLastStep) {
      setCompleted(true);
      return;
    }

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

      return (
        <fieldset
          key={question.id}
          className="question-field"
          id={question.id}
          tabIndex={-1}
          aria-describedby={error ? errorId : undefined}
          aria-invalid={Boolean(error)}
        >
          <legend>{label}</legend>
          <p className="question-hint">{t.multiple}</p>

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
            ? "Questionnaire completed."
            : "Cuestionario completado."}
        </h2>

        <p role="status">
          {locale === "en"
            ? "Preview only. Your answers have not been submitted."
            : "Vista previa. Tus respuestas no se han enviado."}
        </p>

        <button
          type="button"
          className="questionnaire-back"
          onClick={() => {
            shouldFocus.current = true;
            setCompleted(false);
          }}
        >
          {locale === "en" ? "Review answers" : "Revisar respuestas"}
        </button>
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

      <form onSubmit={handleContinue}>
        <div className="questionnaire-step-heading">
          <p>
            {t.step} {step + 1} {t.of} {questionnaire.length}
          </p>

          <h3 ref={headingRef} tabIndex={-1}>
            {currentStep.title[locale]}
          </h3>
        </div>

        <div className="questionnaire-fields">
          {currentStep.questions.map(renderQuestion)}
        </div>

        <p className="questionnaire-privacy">{t.privacy}</p>

        <div className="questionnaire-actions">
          {step > 0 && (
            <button
              type="button"
              className="questionnaire-back"
              onClick={handleBack}
            >
              ← {t.back}
            </button>
          )}

          <button type="submit" className="questionnaire-next">
            {isLastStep
              ? locale === "en" ? "Finish preview" : "Finalizar vista previa"
              : t.continue}
            <span aria-hidden="true"> →</span>
          </button>
        </div>
      </form>
    </section>
  );
}
