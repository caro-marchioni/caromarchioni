import { ArrowIcon } from "@/components/ArrowIcon";
import { getResume, localizedPath, type Locale } from "@/lib/i18n";
import { SectionLink } from "@/app/section-link";

export function ContactSection({ locale }: { locale: Locale }) {
  const linkedin = getResume(locale).socials.find(
    social => social.label.trim().toLowerCase() === "linkedin"
  );

  const t = locale === "en"
    ? {
        heading: "Ready to move forward?",
        intro: "Let's explore how I can help your business improve, adapt and grow.",
        contact: "Let's talk",
        linkedin: "Connect on LinkedIn",
      }
    : {
        heading: "¿Listo para dar el siguiente paso?",
        intro: "Exploremos cómo puedo ayudar a tu negocio a mejorar, adaptarse y crecer.",
        contact: "Hablemos",
        linkedin: "Conecta en LinkedIn",
      };

  return (
    <section id="contact" className="contact-gallery" aria-labelledby="home-contact-title">
      <div className="contact-panel">
        <div className="contact-copy">
          <h2 id="home-contact-title">{t.heading}</h2>
          <p className="contact-intro">{t.intro}</p>
        </div>

        <div className="contact-actions">
          <SectionLink
            href={localizedPath(locale, "/contact")}
            className="primary-action contact-primary-action"
          >
            {t.contact} <ArrowIcon />
          </SectionLink>

          {linkedin && (
            <a
              href={linkedin.href}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-social-link"
            >
              {t.linkedin} <ArrowIcon className="contact-arrow" />
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
