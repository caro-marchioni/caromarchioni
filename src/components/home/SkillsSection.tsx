import { SectionLink } from "@/app/section-link";
import { resume } from "@/lib/resume";

const serviceGroups = [
  {
    id: "business-operations",
    title: "For growing businesses",
    items: resume.expertise.slice(0, 2),
  },
  {
    id: "software-quality",
    title: "For product and engineering teams",
    items: resume.expertise.slice(2, 4),
  },
];

export function SkillsSection() {
  return (
    <section id="expertise" className="editorial-section editorial-services" aria-labelledby="expertise-section-title">
      <div className="editorial-container editorial-services-layout">
        <header className="editorial-intro">
          <h2 id="expertise-section-title">How I can help.</h2>
          <p>Practical support to consolidate your business and improve delivery.</p>
          <SectionLink href="#contact" className="editorial-link">Discuss your needs <span aria-hidden="true">↗</span></SectionLink>
        </header>
        <div className="editorial-service-list">
          {serviceGroups.map((group) => (
            <article id={group.id} className="editorial-service-group" key={group.id}>
              <h3>{group.title}</h3>
              <div>
                {group.items.map((item) => (
                  <details key={item.title} className="editorial-disclosure editorial-service">
                    <summary><span>{item.title}</span><span className="editorial-plus" aria-hidden="true" /></summary>
                    <div className="editorial-service-description">
                      <p>{item.description}</p>
                      <p className="editorial-meta">{item.tools}</p>
                    </div>
                  </details>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
