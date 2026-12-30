import Link from "next/link";
import { ExperienceSection } from "@/app/experience-section";
import { GalleryNav } from "@/app/gallery-nav";
import { GalleryFooter } from "@/app/gallery-footer";
import { copy, getResume, localizedPath, type Locale } from "@/lib/i18n";

export default function AboutView({ locale }: { locale: Locale }) {
  const resume = getResume(locale);
  const t = copy[locale];
  return (
    <main className="gallery-shell editorial-shell editorial-about min-h-screen" id="top">
      <GalleryNav locale={locale} current="about" />

      <section className="about-intro" data-nav-theme="dark" id="main-content" tabIndex={-1} aria-labelledby="about-title">
        <Link href={localizedPath(locale, "/")} className="primary-action about-back-link">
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
          {t.backHomeShort}
        </Link>

        <header className="about-heading about-profile-heading">
          <h1 id="about-title">
            {resume.name.slice(0, resume.name.lastIndexOf(" "))}{" "}
            <span>{resume.name.slice(resume.name.lastIndexOf(" ") + 1)}</span>
          </h1>
          <div className="about-profile-copy">
            {resume.aboutSummary.map((paragraph) => (
              <p className="detail-summary" key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </header>
      </section>

      <ExperienceSection locale={locale} />

      <GalleryFooter locale={locale} />
    </main>
  );
}
