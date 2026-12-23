import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { SecondaryNav } from "@/components/layout/SecondaryNav";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { resume } from "@/lib/resume";

export default function AboutPage() {
  return (
    <PageShell nav={<SecondaryNav />}>
      <section className="detail-page">
        <Link href="/" className="gallery-link detail-back-link">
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
          Back to home
        </Link>

        <header className="detail-header">
          <p className="gallery-kicker">About Me</p>
          <h1>{resume.name}</h1>
          <p className="detail-company">{resume.eyebrow}</p>
          <p className="detail-summary">{resume.aboutSummary}</p>
        </header>

        <section className="detail-placeholder">
          <p className="gallery-kicker">Overview</p>
          <h2>A multidisciplinary profile built around people and operations.</h2>
          <div className="about-points">
            {resume.aboutHighlights.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>
        </section>
      </section>

      <SiteFooter />
    </PageShell>
  );
}
