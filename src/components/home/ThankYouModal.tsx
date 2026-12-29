import { copy, type Locale } from "@/lib/i18n";

export function ThankYouModal({ locale }: { locale: Locale }) {
  const t = copy[locale];

  return (
    <div className="contact-modal" role="status" aria-live="polite">
      <div className="contact-modal-backdrop" />
      <div className="contact-modal-panel thank-you-panel">
        <p className="gallery-kicker">{t.thanks}</p>
        <h2>{t.sentTitle}</h2>
        <p className="contact-intro">
          {t.thanksText}
        </p>
      </div>
    </div>
  );
}
