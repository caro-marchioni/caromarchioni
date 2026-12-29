import Link from "next/link";
import { ContactQuestionnaire } from "@/components/contact/ContactQuestionnaire";
import { GalleryNav } from "@/app/gallery-nav";
import { GalleryFooter } from "@/app/gallery-footer";
import { copy, localizedPath, type Locale } from "@/lib/i18n";

const content = {
  en: {
    kicker: "Let's work together",
    title: "What's your next step?",
    intro: "Every business is different. Tell me a little about yours.",
    nextTitle: "What happens next?",
    nextDescription:
      "I'll review your responses and get in touch to arrange an introductory conversation.",
  },
  es: {
    kicker: "Trabajemos juntos",
    title: "¿Cuál es tu próximo paso?",
    intro: "Cada negocio es diferente. Cuéntame un poco sobre el tuyo.",
    nextTitle: "¿Qué sucede después?",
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
        <Link href={localizedPath(locale, "/")} className="detail-back-link">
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
          {copy[locale].backHome}
        </Link>

        <header className="contact-page-intro">
          <p className="gallery-kicker">{t.kicker}</p>
          <h1>{t.title}</h1>
          <p>{t.intro}</p>
        </header>

        <div className="contact-questionnaire-container">
          <ContactQuestionnaire locale={locale} />
        </div>

        <section className="contact-page-next">
          <h2>{t.nextTitle}</h2>
          <p>{t.nextDescription}</p>
        </section>
      </main>

      <GalleryFooter locale={locale} secondaryText="Making progress intentional." />
    </div>
  );
}
