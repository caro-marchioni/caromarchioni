import Link from "next/link";
import { ContactQuestionnaire } from "@/components/contact/ContactQuestionnaire";
import { GalleryNav } from "@/app/gallery-nav";
import { GalleryFooter } from "@/app/gallery-footer";
import { copy, localizedPath, type Locale } from "@/lib/i18n";

const content = {
  en: {
    title: "What's your",
    accent: "next step?",
    intro: "Every business is different. Tell me a little about yours.",
    nextDescription:
      "I'll review your responses and get in touch to arrange an introductory conversation.",
  },
  es: {
    title: "¿Cuál es tu",
    accent: "próximo paso?",
    intro: "Cada negocio es diferente. Cuéntame un poco sobre el tuyo.",
    nextDescription:
      "Revisaré tus respuestas y me pondré en contacto contigo para organizar una primera conversación.",
  },
};

export default function ContactView({ locale }: { locale: Locale }) {
  const t = content[locale];

  return (
    <div className="gallery-shell contact-page-shell" id="top">
      <GalleryNav locale={locale} current="contact" />

      <main className="contact-page" id="main-content" tabIndex={-1}>
        <header className="contact-page-intro" data-nav-theme="dark">
          <Link
            href={localizedPath(locale, "/")}
            className="primary-action contact-back-link"
          >
            <svg
              className="detail-back-icon"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                d="M15 5 8 12l7 7"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {copy[locale].backHomeShort}
          </Link>

          <div className="contact-intro-copy">
            <h1>{t.title} <span>{t.accent}</span></h1>
            <div className="contact-intro-details">
              <p>{t.intro}</p>
              <p>{t.nextDescription}</p>
            </div>
          </div>
        </header>

        <div className="contact-page-content" data-nav-theme="light">
          <div className="contact-questionnaire-container">
            <ContactQuestionnaire locale={locale} />
          </div>
        </div>
      </main>

      <GalleryFooter locale={locale} />
    </div>
  );
}
