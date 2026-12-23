import { SectionLink } from "@/app/section-link";

const basePath = process.env.GITHUB_ACTIONS === "true" ? "/caromarchioni" : "";

export function AboutSection() {
  return (
    <section id="about" className="editorial-about" aria-labelledby="about-title">
      <div className="editorial-about-photo" aria-hidden="true"
        style={{ backgroundImage: `url("${basePath}/images/chocon.jpg")` }} />
      <div className="editorial-about-body">
        <div>
          <h2 id="about-title">A technical mind.<br /><em>A human perspective.</em></h2>
          <p>I bring together software quality, business management and psychology to improve how people, processes and technology work together.</p>
          <p>I believe good systems should make work simpler, not more complicated.</p>
          <SectionLink href="#experience" className="editorial-link">Explore my background <span aria-hidden="true">↗</span></SectionLink>
        </div>
      </div>
    </section>
  );
}
