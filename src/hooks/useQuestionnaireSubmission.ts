"use client";

import { useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";

type Answers = Record<string, string | string[]>;

const messages = {
  en: {
    verify: "Please complete the security verification.",
    validation: "Some answers are invalid. Go back and review your answers before submitting again.",
    security: "Security verification failed. Please complete it again.",
    payload: "Your answers are too long. Go back and shorten your text responses.",
    delivery: "Your enquiry could not be delivered. Please try again.",
    unavailable: "The service is temporarily unavailable. Please try again later.",
    network: "Unable to connect. Check your internet connection and try again.",
    error: "Your enquiry could not be submitted. Please try again."
  },
  es: {
    verify: "Por favor, completa la verificación de seguridad.",
    validation: "Algunas respuestas no son válidas. Vuelve atrás y revísalas antes de enviar el formulario.",
    security: "La verificación de seguridad ha fallado. Complétala de nuevo.",
    payload: "Tus respuestas son demasiado largas. Vuelve atrás y acorta las respuestas de texto.",
    delivery: "No se ha podido entregar tu consulta. Inténtalo de nuevo.",
    unavailable: "El servicio no está disponible temporalmente. Inténtalo más tarde.",
    network: "No se ha podido establecer la conexión. Comprueba tu conexión a internet e inténtalo de nuevo.",
    error: "No se ha podido enviar tu consulta. Inténtalo de nuevo."
  }
};

function getSubmissionError(locale: Locale, code: unknown, status: number) {
  const t = messages[locale];

  switch (code) {
    case "VALIDATION_ERROR":
      return t.validation;
    case "SECURITY_VERIFICATION_FAILED":
      return t.security;
    case "PAYLOAD_TOO_LARGE":
      return t.payload;
    case "DELIVERY_FAILED":
      return t.delivery;
    case "SERVICE_UNAVAILABLE":
      return t.unavailable;
    default:
      return status >= 500 ? t.unavailable : t.error;
  }
}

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

      const result = await response.json().catch(() => null);

      if (!response.ok || result?.success !== true) {
        setSubmissionError(
          getSubmissionError(locale, result?.code, response.status)
        );
        setChallengeAttempt(current => current + 1);
        return false;
      }

      return true;
    } catch {
      setSubmissionError(messages[locale].network);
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
