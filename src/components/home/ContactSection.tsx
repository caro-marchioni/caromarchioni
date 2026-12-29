"use client";

import { useContactForm } from "@/hooks/useContactForm";
import { ContactModal } from "./ContactModal";
import { ThankYouModal } from "./ThankYouModal";
import { copy, getResume, type Locale } from "@/lib/i18n";

export function ContactSection({ locale }: { locale: Locale }) {
  const resume = getResume(locale);
  const t = copy[locale];
  const contactLabels: Record<string, string> = locale === "en"
    ? { calendly: "Book a call", linkedin: "Connect on LinkedIn", instagram: "Follow on Instagram" }
    : { calendly: "Reserva una llamada", linkedin: "Conecta en LinkedIn", instagram: "Sígueme en Instagram" };
  const form = useContactForm(locale);

  return (
    <>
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
              onClick={() => form.setIsContactOpen(true)}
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

      {form.isContactOpen && <ContactModal locale={locale} form={form} />}
      {form.isThankYouOpen && <ThankYouModal locale={locale} />}
    </>
  );
}
