"use client";

import type { FormEvent } from "react";

type ContactModalProps = {
  inquiryStatus: {
    type: "idle" | "success" | "error";
    message: string;
  };
  isSubmittingInquiry: boolean;
  onClose: () => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

export function ContactModal({
  inquiryStatus,
  isSubmittingInquiry,
  onClose,
  onSubmit,
}: ContactModalProps) {
  return (
    <div
      className="contact-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
    >
      <div className="contact-modal-backdrop" onClick={onClose} />
      <div className="contact-modal-panel">
        <div className="contact-modal-header">
          <div>
            <h2 id="contact-modal-title">Submit your concern</h2>
          </div>
          <button
            type="button"
            className="contact-modal-close"
            onClick={onClose}
            aria-label="Close contact form"
          >
            Close
          </button>
        </div>

        <form className="contact-form" onSubmit={onSubmit}>
          <div className="contact-form-grid">
            <label className="contact-field">
              <span>First Name</span>
              <input type="text" name="firstName" autoComplete="given-name" />
            </label>

            <label className="contact-field">
              <span>Last Name</span>
              <input type="text" name="lastName" autoComplete="family-name" />
            </label>
          </div>

          <label className="contact-field">
            <span>Email</span>
            <input type="email" name="email" autoComplete="email" />
          </label>

          <label className="contact-field">
            <span>How could I help you?</span>
            <textarea name="message" maxLength={2000} rows={8} />
          </label>

          <div className="contact-form-footer">
            <p
              className={`contact-form-status contact-form-status-${inquiryStatus.type}`}
            >
              {inquiryStatus.type === "idle"
                ? "Maximum 2000 characters."
                : inquiryStatus.message}
            </p>
            <button
              type="submit"
              className="primary-action"
              disabled={isSubmittingInquiry}
            >
              {isSubmittingInquiry ? "Sending..." : "Send"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
