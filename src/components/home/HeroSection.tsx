import { SectionLink } from "@/app/section-link";

const basePath = process.env.GITHUB_ACTIONS === "true" ? "/caromarchioni" : "";

export function HeroSection() {
  return (
    <>
      <section id="top" className="consulting-hero photo-hero" aria-labelledby="hero-title">
        <div
          className="photo-hero-image"
          aria-hidden="true"
          style={{ backgroundImage: `url("${basePath}/images/gracia-hero.jpg")` }}
        />
        <div className="photo-hero-inner">
          <div className="photo-hero-copy">
            <h1 id="hero-title">
              Better processes.<br />
              <em>Stronger businesses.</em>
            </h1>
            <p className="consulting-lead">
              Connecting people, technology and business operations.
            </p>
            <SectionLink href="#expertise" className="photo-hero-cta">
              Explore my services <span aria-hidden="true">↓</span>
            </SectionLink>
          </div>
        </div>
      </section>

      <div className="photo-hero-followup">
        <dl className="consulting-proof" aria-label="Professional credentials">
          <div><dt>10+ years</dt><dd>Software quality experience</dd></div>
          <div><dt>4 years</dt><dd>Digital business management</dd></div>
          <div><dt>Psychology &amp; teaching</dt><dd>University degrees · UNLP</dd></div>
        </dl>
        <div className="photo-service-paths" aria-label="Find the right support">
          <SectionLink href="#business-operations">
            Digital operations <span aria-hidden="true">↗</span>
          </SectionLink>
          <SectionLink href="#software-quality">
            Fractional QA &amp; Quality Engineering <span aria-hidden="true">↗</span>
          </SectionLink>
        </div>
      </div>
    </>
  );
}
