"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { emailJsConfig } from "@/config/contact";

type InquiryStatus = {
  type: "idle" | "success" | "error";
  message: string;
};

type EmailJsClient = {
  init: (publicKey: string) => void;
  send: (
    serviceId: string,
    templateId: string,
    templateParams: Record<string, string>
  ) => Promise<unknown>;
};

export function useContactForm() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isThankYouOpen, setIsThankYouOpen] = useState(false);
  const [isSubmittingInquiry, setIsSubmittingInquiry] = useState(false);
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
    const emailjsClient = (window as Window & {
      emailjs?: EmailJsClient;
    }).emailjs;

    if (!emailjsClient) {
      setInquiryStatus({
        type: "error",
        message: "The contact form is temporarily unavailable.",
      });
      return;
    }

    setIsSubmittingInquiry(true);
    setInquiryStatus({ type: "idle", message: "" });

    try {
      emailjsClient.init(emailJsConfig.publicKey);
      await emailjsClient.send(
        emailJsConfig.serviceId,
        emailJsConfig.templateId,
        {
          firstName,
          lastName,
          email,
          message,
        }
      );

      form.reset();
      setInquiryStatus({
        type: "success",
        message: "Inquiry sent successfully.",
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
    handleInquirySubmit,
    setIsContactOpen,
  };
}
