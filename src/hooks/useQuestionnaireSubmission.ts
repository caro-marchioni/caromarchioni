"use client";

import { useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";

type Answers = Record<string, string | string[]>;

const messages = {
  en: {
    verify: "Please complete the security verification.",
    error: "Your enquiry could not be submitted. Please try again."
  },
  es: {
    verify: "Por favor, completa la verificación de seguridad.",
    error: "No se ha podido enviar tu consulta. Inténtalo de nuevo."
  }
};

export function useQuestionnaireSubmission(locale: Locale) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState("");
  const [challengeAttempt, setChallengeAttempt] = useState(0);

  const submittingRef = useRef(false);

  async function submit(answers: Answers, token: string) {
    if (submittingRef.current) return false;

    if (!token.trim()) {
      setSubmissionError(messages[locale].verify);
      return false;
    }

    submittingRef.current = true;
    setIsSubmitting(true);
    setSubmissionError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          version: 1,
          locale,
          token,
          answers
        })
      });

      const result = await response.json();

      if (!response.ok || result?.success !== true) {
        throw new Error("Submission failed");
      }

      return true;
    } catch {
      setSubmissionError(messages[locale].error);
      setChallengeAttempt(current => current + 1);
      return false;
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  }

  return {
    submit,
    isSubmitting,
    submissionError,
    challengeAttempt
  };
}
