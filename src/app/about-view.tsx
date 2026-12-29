import Link from "next/link";
import { ExpertiseSection } from "@/app/expertise-section";
import { SecondaryNav } from "@/app/secondary-nav";
import { copy, getResume, localizedPath, type Locale } from "@/lib/i18n";

export default function AboutView({ locale }: { locale: Locale }) {
  const resume = getResume(locale);
  const t = copy[locale];
  return (
    <main className="gallery-shell editorial-shell min-h-screen">
      <SecondaryNav locale={locale} />

      <section className="detail-page">
        <Link href={localizedPath(locale, "/")} className="gallery-link detail-back-link">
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
          {t.backHome}
        </Link>

        <header className="detail-header">
          <p className="gallery-kicker">{t.about}</p>
          <h1>{resume.name}</h1>
          <p className="detail-company">{resume.eyebrow}</p>
          <p className="detail-summary">{resume.aboutSummary}</p>
        </header>

        <section className="detail-placeholder">
          <p className="gallery-kicker">{t.overview}</p>
          <h2>{t.aboutHeading}</h2>
          <div className="about-points">
            {resume.aboutHighlights.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>
        </section>

        <section className="detail-placeholder" aria-labelledby="about-expertise">
          <h2 id="about-expertise">{t.timeline}</h2>
          <div className="skill-dial" aria-label={t.skills}>
            {resume.skills.map((skill) => <span key={skill}>{skill}</span>)}
          </div>
          {resume.highlights?.length ? (
            <div className="about-points">
              {resume.highlights.map((highlight) => <p key={highlight}>{highlight}</p>)}
            </div>
          ) : null}
        </section>
      </section>

      <ExpertiseSection locale={locale} />

      <footer className="gallery-footer">
        <span>&copy; {new Date().getFullYear()} {resume.name}</span>
        <span>caromarchioni</span>
      </footer>
    </main>
  );
}
