import { resume } from "@/lib/resume";

const degrees = resume.education.filter(item => item.institution.includes("UNLP"));
const professional = resume.education.filter(item => !item.institution.includes("UNLP"));

export function EducationSection() {
  return (
    <section id="education" className="editorial-section editorial-education" aria-labelledby="education-section-title">
      <div className="editorial-container editorial-education-layout">
        <header className="editorial-intro">
          <h2 id="education-section-title">Education.</h2>
          <p>University training in psychology and teaching, alongside professional development in software quality.</p>
        </header>
        <div className="editorial-education-list">
          {degrees.map(item => (
            <article className="editorial-qualification" key={item.title}>
              <h3>{item.title}</h3>
              <p className="editorial-meta">{item.institution} · {item.period}</p>
            </article>
          ))}
          <details className="editorial-disclosure editorial-more">
            <summary><span>Technical training &amp; certifications</span><span className="editorial-plus" aria-hidden="true" /></summary>
            {professional.map(item => (
              <article className="editorial-qualification" key={item.title}>
                <h3>{item.title}</h3>
                <p className="editorial-meta">{item.institution} · {item.period}</p>
              </article>
            ))}
          </details>
        </div>
      </div>
    </section>
  );
}
