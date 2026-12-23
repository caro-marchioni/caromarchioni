import Link from "next/link";
import { resume } from "@/lib/resume";

export function WorkSection() {
  return (
    <section id="work" className="work-section" aria-labelledby="work-title">
      <div className="section-heading">
        <p className="gallery-kicker">Selected Work</p>
        <h2 id="work-title">A few ways I create value.</h2>
      </div>

      <div className="work-grid">
        {resume.projects.map((project) => (
          <article className="work-card" key={project.number}>
            <div className="work-card-meta">
              <span>{project.type}</span>
              <span>{project.number}</span>
            </div>
            <h3>{project.title}</h3>
            <p>{project.summary}</p>
            <div className="work-card-tags" aria-label={`${project.title} tools`}>
              {project.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <Link className="work-card-link" href={project.href}>
              Read the experience <span aria-hidden="true">↗</span>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
