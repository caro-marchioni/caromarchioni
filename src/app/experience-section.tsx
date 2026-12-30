
import { ArrowIcon } from "@/components/ArrowIcon";
import Link from "next/link";
import {
  copy,
  getResume,
  localizedPath,
  type Locale,
} from "@/lib/i18n";

export function ExperienceSection({
  locale,
}: {
  locale: Locale;
}) {
  const resume = getResume(locale);
  const t = copy[locale];

  return (
    <section
      id="experience"
      data-nav-theme="light"
      className="about-section"
      aria-labelledby="experience-section-title"
    >
      <header className="about-heading">
        <h2 id="experience-section-title">
          {locale === "en" ? "Professional experience" : "Experiencia profesional"}
        </h2>
      </header>

      <div className="experience-grid">
        {resume.experience.map((item) => (
          <Link
            id={item.slug}
            key={item.slug}
            href={localizedPath(
              locale,
              `/experience/${item.slug}`
            )}
            className="exhibit-card"
          >
            <div className="exhibit-info">
              <p className="exhibit-period">
                {item.period}
              </p>

              <h3>{item.role}</h3>

              <p className="exhibit-company">
                {item.company}
              </p>

              <p className="exhibit-description">
                {item.details}
              </p>

              <span className="exhibit-read-more">
                {t.readMore} <ArrowIcon />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
