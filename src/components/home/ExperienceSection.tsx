import Link from "next/link";
import { resume } from "@/lib/resume";
import type { ExperienceItem } from "@/types/resume";

const selectedSlugs = new Set(["titan-os", "fx-digital", "business-management"]);

function CareerRow({ item }: { item: ExperienceItem }) {
  return (
    <article className="editorial-career-row">
      <Link href={`/experience/${item.slug}`} className="editorial-career-link">
        <div>
          <p className="editorial-meta">{item.company} · {item.period}</p>
          <h3>{item.role}</h3>
        </div>
        <span className="editorial-arrow" aria-hidden="true">↗</span>
      </Link>
    </article>
  );
}

export function ExperienceSection() {
  return (
    <section id="experience" className="editorial-section editorial-career" aria-labelledby="experience-section-title">
      <div className="editorial-container editorial-split">
        <header className="editorial-intro">
          <h2 id="experience-section-title">Professional experience.</h2>
          <p>Experience across technology, digital delivery and the day-to-day reality of running a business.</p>
        </header>
        <div className="editorial-career-list">
          {resume.experience.filter(item => selectedSlugs.has(item.slug)).map(item => (
            <CareerRow key={item.slug} item={item} />
          ))}
          <details className="editorial-disclosure editorial-more">
            <summary><span>More experience</span><span className="editorial-plus" aria-hidden="true" /></summary>
            {resume.experience.filter(item => !selectedSlugs.has(item.slug)).map(item => (
              <CareerRow key={item.slug} item={item} />
            ))}
          </details>
        </div>
      </div>
    </section>
  );
}
