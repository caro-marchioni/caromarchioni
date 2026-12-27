"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { HomeIntro, ShiftLeftSection } from "@/app/home-intro";
import { ServicesSection, ServicesExpertise } from "@/app/services-view";
import { GalleryNav } from "@/app/gallery-nav";
import { SectionLink } from "@/app/section-link";
import { Turnstile } from "@/app/turnstile";
import { copy, getResume, type Locale } from "@/lib/i18n";

export default function HomeView({ locale }: { locale: Locale }) {
  const resume = getResume(locale);
  const t = copy[locale];
  const contactLabels: Record<string, string> = locale === "en"
    ? { calendly: "Book a call", linkedin: "Connect on LinkedIn", instagram: "Follow on Instagram" }
    : { calendly: "Reserva una llamada", linkedin: "Conecta en LinkedIn", instagram: "Sígueme en Instagram" };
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

  return (
    <main className="gallery-shell editorial-shell immersive-homepage min-h-screen">

      <GalleryNav locale={locale} />

      <HomeIntro locale={locale} />

      <ServicesSection locale={locale} embedded />

      <ShiftLeftSection locale={locale} />

      <div id="expertise" className="services-page consulting-shell" data-nav-theme="light">
        <ServicesExpertise locale={locale} />
      </div>

      <section id="contact" className="contact-gallery" aria-labelledby="home-contact-title">
        <div className="contact-panel">
          <div className="contact-copy">
            <h2 id="home-contact-title">{locale === "en" ? "Let’s talk." : "Hablemos."}</h2>
            <p className="contact-intro">
              {locale === "en" ? "Tell me about your business and where you need support." : "Cuéntame sobre tu negocio y en qué necesitas apoyo."}
            </p>
            <button
              type="button"
              className="primary-action contact-primary-action"
              onClick={() => setIsContactOpen(true)}
            >
              {t.getInTouch} <span aria-hidden="true">↗</span>
            </button>
          </div>
          <div className="contact-methods">
            <h3>{locale === "en" ? "Other ways to connect" : "Otras formas de contacto"}</h3>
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
                  {contactLabels[social.label.trim().toLowerCase()] ?? social.label}
                  <span className="contact-arrow" aria-hidden="true">↗</span>
                </a>
              ))}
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
        <SectionLink href="#top" className="footer-top-link">
          {locale === "en" ? "Back to top" : "Volver arriba"} <span aria-hidden="true">↑</span>
        </SectionLink>
      </footer>
    </main>
  );
}
