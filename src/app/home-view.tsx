"use client";

import { useRef, useState } from "react";
import type { FormEvent } from "react";
import { HomeIntro, ShiftLeftSection } from "@/app/home-intro";
import Link from "next/link";
import { GalleryNav } from "@/app/gallery-nav";
import { Turnstile } from "@/app/turnstile";
import { copy, getResume, localizedPath, type Locale } from "@/lib/i18n";

const EXPERIENCE_PAGE_SIZE = 3;
const expertise = {
  en: {
    title: "Expertise & experience",
    description: "A multidisciplinary background across technology, business management and psychology.",
    areas: ["Quality Engineering", "Digital Operations", "Process Improvement", "Agile Delivery", "Team Development"],
  },
  es: {
    title: "Especialización y experiencia",
    description: "Una trayectoria multidisciplinaria en tecnología, gestión de negocios y psicología.",
    areas: ["Ingeniería de calidad", "Operaciones digitales", "Mejora de procesos", "Entrega ágil", "Desarrollo de equipos"],
  },
} as const;
export default function HomeView({ locale }: { locale: Locale }) {
  const resume = getResume(locale);
  const t = copy[locale];
  const profile = expertise[locale];
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isThankYouOpen, setIsThankYouOpen] = useState(false);
  const [isSubmittingInquiry, setIsSubmittingInquiry] = useState(false);
  const [challengeAttempt, setChallengeAttempt] = useState(0);
  const [inquiryStatus, setInquiryStatus] = useState<{
    type: "idle" | "success" | "error";
    message: string;
  }>({ type: "idle", message: "" });
  const exhibitRailRef = useRef<HTMLDivElement>(null);

  const showExperienceArrows =
    resume.experience.length > EXPERIENCE_PAGE_SIZE;

  function scrollExhibits(direction: "left" | "right") {
    const rail = exhibitRailRef.current;
    if (!rail) return;

    const gap = parseFloat(getComputedStyle(rail).columnGap || "0") || 0;
    const card = rail.querySelector<HTMLElement>(".exhibit-card");
    const amount = (card?.offsetWidth ?? rail.clientWidth) + gap;
    rail.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });
  }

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

  return (
    <main className="gallery-shell editorial-shell immersive-homepage min-h-screen">

      <GalleryNav locale={locale} />

      <HomeIntro locale={locale} />

      <section id="experience" className="gallery-section" aria-labelledby="experience-section-title">
        <div className="section-heading">
          <h2 id="experience-section-title">{profile.title}</h2>
          <p className="immersive-expertise-intro">{profile.description}</p>
        </div>

        <ul className="immersive-expertise-areas" id="skills" aria-label={t.focusAreas}>
          {profile.areas.map((area) => <li key={area}>{area}</li>)}
        </ul>

        <div className="exhibit-rail">
          {showExperienceArrows ? (
            <button
              type="button"
              className="exhibit-arrow exhibit-arrow-left"
              aria-label={t.scrollLeft}
              onClick={() => scrollExhibits("left")}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M15 5 8 12l7 7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          ) : null}

          <div ref={exhibitRailRef} className="exhibit-wall">
            {resume.experience.map((item) => (
              <Link
                key={`${item.role}-${item.period}`}
                href={localizedPath(locale, `/experience/${item.slug}`)}
                className="exhibit-card"
              >
                <div className="exhibit-info">
                  <p className="exhibit-period">{item.period}</p>
                  <h3>{item.role}</h3>
                  <p className="exhibit-company">{item.company}</p>
                  <p className="exhibit-description">{item.details}</p>
                  <span className="exhibit-read-more">{t.readMore}</span>
                </div>
              </Link>
            ))}
          </div>

          {showExperienceArrows ? (
            <button
              type="button"
              className="exhibit-arrow exhibit-arrow-right"
              aria-label={t.scrollRight}
              onClick={() => scrollExhibits("right")}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="m9 5 7 7-7 7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          ) : null}
        </div>
      </section>

      <ShiftLeftSection locale={locale} />

      <section id="contact" className="contact-gallery">
        <div className="contact-panel">
          <h2>{locale === "en" ? "Let’s talk." : "Hablemos."}</h2>
          <p className="contact-intro">
            {locale === "en" ? "Tell me about your business and where you need support." : "Cuéntame sobre tu negocio y en qué necesitas apoyo."}
          </p>
          <div className="contact-links">
            <button
              type="button"
              className="primary-action contact-primary-action"
              onClick={() => setIsContactOpen(true)}
            >
              {t.getInTouch}
            </button>
            <div className="contact-socials">
              <p className="contact-socials-label">{t.contactOptions}</p>
              <div className="contact-socials-list">
                {resume.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target={
                      social.href.startsWith("mailto:") ? undefined : "_blank"
                    }
                    rel={
                      social.href.startsWith("mailto:")
                        ? undefined
                        : "noopener noreferrer"
                    }
                    className="contact-social-link"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {isContactOpen ? (
        <div
          className="contact-modal"
          role="dialog"
          aria-modal="true"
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
        </div>
      ) : null}

      {isThankYouOpen ? (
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
      ) : null}

      <footer className="gallery-footer">
        <span>&copy; {new Date().getFullYear()} {resume.name}</span>
        <span>caromarchioni</span>
      </footer>
    </main>
  );
}
