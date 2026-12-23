"use client";

import { useState } from "react";
import type { FormEvent } from "react";

type InquiryStatus = {
  type: "idle" | "success" | "error";
  message: string;
};

export function useContactForm() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isThankYouOpen, setIsThankYouOpen] = useState(false);
  const [isSubmittingInquiry, setIsSubmittingInquiry] = useState(false);
  const [challengeAttempt, setChallengeAttempt] = useState(0);
  const [inquiryStatus, setInquiryStatus] = useState<InquiryStatus>({
    type: "idle",
    message: "",
  });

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
      setInquiryStatus({
        type: "error",
        message: "Please complete the security verification.",
      });
      return;
    }

    setIsSubmittingInquiry(true);
    setInquiryStatus({ type: "idle", message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName,
          lastName,
          email,
          message,
          token,
        }),
      });
      const result: unknown = await response.json();

      if (
        !response.ok ||
        !result ||
        typeof result !== "object" ||
        !("success" in result) ||
        result.success !== true
      ) {
        const errorMessage =
          result &&
          typeof result === "object" &&
          "error" in result &&
          typeof result.error === "string"
            ? result.error
            : "Unable to send your message.";
        throw new Error(errorMessage);
      }

      form.reset();
      setInquiryStatus({
        type: "success",
        message: "Inquiry sent successfully.",
      });
      setIsContactOpen(false);
      setIsThankYouOpen(true);
      window.setTimeout(() => {
        setIsThankYouOpen(false);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }, 2200);
    } catch (error) {
      setChallengeAttempt(current => current + 1);
      setInquiryStatus({
        type: "error",
        message:
          error instanceof Error && error.message
            ? error.message
            : "There was a problem sending your message. Please try again.",
      });
    } finally {
      setIsSubmittingInquiry(false);
    }
  }

  return {
    inquiryStatus,
    isContactOpen,
    isSubmittingInquiry,
    isThankYouOpen,
    challengeAttempt,
    handleInquirySubmit,
    setIsContactOpen,
  };
}
