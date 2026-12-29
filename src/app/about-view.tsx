import Link from "next/link";
import { ExpertiseSection } from "@/app/expertise-section";
import { GalleryNav } from "@/app/gallery-nav";
import { copy, getResume, localizedPath, type Locale } from "@/lib/i18n";

export default function AboutView({ locale }: { locale: Locale }) {
  const resume = getResume(locale);
  const t = copy[locale];
  return (
    <main className="gallery-shell editorial-shell min-h-screen">
      <GalleryNav locale={locale} current="about" />

      <section className="about-section" id="main-content" tabIndex={-1} aria-labelledby="about-title">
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
          {t.backHome}
        </Link>

        <header className="about-heading">
          <h1 id="about-title">{resume.name}</h1>
          <p className="about-subtitle">{resume.eyebrow}</p>
          {resume.aboutSummary.map((paragraph) => (
            <p className="detail-summary" key={paragraph}>{paragraph}</p>
          ))}
        </header>
      </section>

      <ExpertiseSection locale={locale} />

      <footer className="gallery-footer">
        <span>&copy; {new Date().getFullYear()} {resume.name}</span>
        <span>caromarchioni</span>
      </footer>
    </main>
  );
}
