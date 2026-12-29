import { useLayoutEffect, useRef } from "react";
import { Turnstile } from "@/app/turnstile";
import type { useContactForm } from "@/hooks/useContactForm";
import { copy, type Locale } from "@/lib/i18n";

type Props = {
  locale: Locale;
  form: ReturnType<typeof useContactForm>;
};

export function ContactModal({ locale, form }: Props) {
  const { setIsContactOpen, handleInquirySubmit, challengeAttempt, inquiryStatus, isSubmittingInquiry } = form;
  const t = copy[locale];

  const dialogRef = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const dialog = dialogRef.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="contact-modal"
      onCancel={() => setIsContactOpen(false)}
      aria-labelledby="contact-modal-title"
    >
      <div
        className="contact-modal-backdrop"
        onClick={() => setIsContactOpen(false)}
      />
      <div className="contact-modal-panel">
        <div className="contact-modal-header">
          <div>
            <h2 id="contact-modal-title">{t.inquiryTitle}</h2>
          </div>
          <button
            type="button"
            className="contact-modal-close"
            onClick={() => setIsContactOpen(false)}
            aria-label={t.closeForm}
          >
            {t.close}
          </button>
        </div>

        <form className="contact-form" onSubmit={handleInquirySubmit}>
          <div className="contact-form-grid">
            <label className="contact-field">
              <span>{t.firstName}</span>
              <input
                type="text"
                name="firstName"
                autoComplete="given-name" required maxLength={100}
              />
            </label>

            <label className="contact-field">
              <span>{t.lastName}</span>
              <input
                type="text"
                name="lastName"
                autoComplete="family-name" required maxLength={100}
              />
            </label>
          </div>

          <label className="contact-field">
            <span>{t.email}</span>
            <input type="email" name="email" autoComplete="email" required maxLength={254} />
          </label>

          <label className="contact-field">
            <span>{t.message}</span>
            <textarea required name="message" maxLength={2000} rows={8} />
          </label>

          <Turnstile key={challengeAttempt} locale={locale} />

          <div className="contact-form-footer">
            <p className={`contact-form-status contact-form-status-${inquiryStatus.type}`}>
              {inquiryStatus.type === "idle"
                ? t.maxChars
                : inquiryStatus.message}
            </p>
            <button
              type="submit"
              className="primary-action"
              disabled={isSubmittingInquiry}
            >
              {isSubmittingInquiry ? t.sending : t.send}
            </button>
          </div>
        </form>
      </div>
    </dialog>
  );
}
