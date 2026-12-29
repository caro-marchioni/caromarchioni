import { SectionLink } from "@/app/section-link";
import { notFound } from "next/navigation";
import { GalleryNav } from "@/app/gallery-nav";
import { copy, getResume, localizedPath, type Locale } from "@/lib/i18n";

export default function ExperienceView({ slug, locale }: { slug: string; locale: Locale }) {
  const resume = getResume(locale);
  const t = copy[locale];
  const item = resume.experience.find((entry) => entry.slug === slug);

  if (!item) {
    notFound();
  }

  return (
    <main className="gallery-shell editorial-shell min-h-screen">
      <GalleryNav locale={locale} current="experience" />

      <section className="detail-page" id="main-content" tabIndex={-1}>
        <SectionLink href={localizedPath(locale, "/about") + "#" + item.slug} className="detail-back-link">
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
          {t.backPortfolio}
        </SectionLink>

        <header className="detail-header">
          <p className="gallery-kicker">{item.period}</p>
          <h1>{item.role}</h1>
          <p className="detail-company">{item.company}{item.location ? ` · ${item.location}` : ""}</p>
          <p className="detail-summary">{item.details}</p>
        </header>

        {item.responsibilities?.length ? (
          <section className="detail-placeholder" aria-labelledby="responsibilities-title">
            <h2 id="responsibilities-title">{t.responsibilities}</h2>
            <ul className="detail-responsibilities">
              {item.responsibilities.map((responsibility) => (
                <li key={responsibility}>{responsibility}</li>
              ))}
            </ul>
          </section>
        ) : null}
      </section>

      <footer className="gallery-footer">
        <span>&copy; {new Date().getFullYear()} {resume.name}</span>
        <span>caromarchioni</span>
      </footer>
    </main>
  );
}
