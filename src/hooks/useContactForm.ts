"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { copy, type Locale } from "@/lib/i18n";

export function useContactForm(locale: Locale) {
  const t = copy[locale];
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isThankYouOpen, setIsThankYouOpen] = useState(false);
  const [isSubmittingInquiry, setIsSubmittingInquiry] = useState(false);
  const [challengeAttempt, setChallengeAttempt] = useState(0);
  const [inquiryStatus, setInquiryStatus] = useState<{
    type: "idle" | "success" | "error";
    message: string;
  }>({ type: "idle", message: "" });

  async function handleInquirySubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    const firstName = String(formData.get("firstName") || "").trim();
    const lastName = String(formData.get("lastName") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();
    const token = String(formData.get("cf-turnstile-response") || "");

    if (!token) {
      setInquiryStatus({ type: "error", message: t.verify });
      return;
    }

    setIsSubmittingInquiry(true);
    setInquiryStatus({ type: "idle", message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ firstName, lastName, email, message, token }),
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || t.error);
      }

      form.reset();
      setInquiryStatus({
        type: "success",
        message: t.sent,
      });
      setIsContactOpen(false);
      setIsThankYouOpen(true);
      window.setTimeout(() => {
        setIsThankYouOpen(false);
        const topSection = document.getElementById("top");
        if (topSection) {
          topSection.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }, 2200);
    } catch (error) {
      setChallengeAttempt(current => current + 1);
      setInquiryStatus({
        type: "error",
        message:
          locale === "en" && error instanceof Error && error.message ? error.message : t.error,
      });
    } finally {
      setIsSubmittingInquiry(false);
    }
  }

  return {
    isContactOpen, setIsContactOpen, isThankYouOpen,
    isSubmittingInquiry, challengeAttempt, inquiryStatus, handleInquirySubmit,
  };
}
