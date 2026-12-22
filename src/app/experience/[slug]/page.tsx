import Link from "next/link";
import { notFound } from "next/navigation";
import { SecondaryNav } from "@/app/secondary-nav";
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
    <main className="gallery-shell min-h-screen bg-[#12121a] text-white">
      <div className="gallery-backdrop" />
      <div className="gallery-grain" />
      <SecondaryNav />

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
          Back to portfolio
        </Link>

        <header className="detail-header">
          <p className="gallery-kicker">{item.period}</p>
          <h1>{item.role}</h1>
          <p className="detail-company">{item.company}{item.location ? ` · ${item.location}` : ""}</p>
          <p className="detail-summary">{item.details}</p>
        </header>

        {item.responsibilities?.length ? (
          <section className="detail-placeholder" aria-labelledby="responsibilities-title">
            <h2 id="responsibilities-title">Responsibilities &amp; contributions</h2>
            <ul className="list-disc space-y-3 pl-5 text-white/80">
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
