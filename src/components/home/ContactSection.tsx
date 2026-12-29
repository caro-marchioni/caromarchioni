"use client";

import { copy, getResume, localizedPath, type Locale } from "@/lib/i18n";
import { SectionLink } from "@/app/section-link";

export function ContactSection({ locale }: { locale: Locale }) {
  const resume = getResume(locale);
  const t = copy[locale];
  const contactLabels: Record<string, string> = locale === "en"
    ? { calendly: "Book a call", linkedin: "Connect on LinkedIn" }
    : { calendly: "Reserva una llamada", linkedin: "Conecta en LinkedIn" };

  return (
      <section id="contact" className="contact-gallery" aria-labelledby="home-contact-title">
        <div className="contact-panel">
          <div className="contact-copy">
            <h2 id="home-contact-title">{locale === "en" ? "Let’s talk." : "Hablemos."}</h2>
            <p className="contact-intro">
              {locale === "en" ? "Tell me about your business and where you need support." : "Cuéntame sobre tu negocio y en qué necesitas apoyo."}
            </p>
            <SectionLink
              href={localizedPath(locale, "/contact")}
              className="primary-action contact-primary-action"
            >
              {t.getInTouch} <span aria-hidden="true">↗</span>
            </SectionLink>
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

  );
}
