import { resume } from "@/lib/resume";

export function SkillsSection() {
  return (
    <section id="skills" className="timeline-section">
      <div className="section-heading">
        <p className="gallery-kicker">Dial The Timeline</p>
        <h2>Core skills for practical product quality.</h2>
      </div>

      <div className="skill-dial" aria-label="Skills">
        {resume.skills.map((skill) => (
          <span key={skill}>{skill}</span>
        ))}
      </div>

      <div className="highlight-grid">
        {resume.highlights.map((highlight) => (
          <p key={highlight}>{highlight}</p>
        ))}
      </div>
    </section>
  );
}
