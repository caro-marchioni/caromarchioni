import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/PageShell";
import { SecondaryNav } from "@/components/layout/SecondaryNav";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { getExperienceBySlug, resume } from "@/lib/resume";

export function generateStaticParams() {
  return resume.experience.map((item) => ({
    slug: item.slug,
  }));
}

type ExperiencePageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function ExperiencePage({
  params,
}: ExperiencePageProps) {
  const { slug } = await params;
  const item = getExperienceBySlug(slug);

  if (!item) {
    notFound();
  }

  return (
    <PageShell nav={<SecondaryNav />}>
      <section className="detail-page">
        <Link href="/#experience" className="gallery-link detail-back-link">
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
          Back to experience
        </Link>

        <header className="detail-header">
          <p className="gallery-kicker">{item.period}</p>
          <h1>{item.role}</h1>
          <p className="detail-company">{item.company}{item.location ? ` · ${item.location}` : ""}</p>
          <p className="detail-summary">{item.details}</p>
        </header>

        {item.responsibilities?.length ? (
          <section className="detail-placeholder detail-responsibilities" aria-labelledby="responsibilities-title">
            <h2 id="responsibilities-title">Responsibilities &amp; contributions</h2>
            <ul className="detail-responsibilities-list">
              {item.responsibilities.map((responsibility) => (
                <li key={responsibility}>{responsibility}</li>
              ))}
            </ul>
          </section>
        ) : null}

      </section>

      <SiteFooter />
    </PageShell>
  );
}
