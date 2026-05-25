import Link from "next/link";
import { heroProofItems } from "@/config/home";
import { resume } from "@/lib/resume";

export function HeroSection() {
  return (
    <section id="top" className="gallery-hero">
      <div className="hero-copy">
        <p className="hero-name">{resume.name}</p>
        <h1>{resume.heroHeading}</h1>
        <p className="gallery-kicker">{resume.eyebrow}</p>
        <p className="hero-title">{resume.title}</p>
        <div className="hero-actions">
          <Link href="/about" className="primary-action">
            Get to know me
          </Link>
        </div>
        <div className="hero-proof-strip" aria-label="Core focus areas">
          {heroProofItems.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>

      <div className="hero-installation" aria-hidden="true">
        <div className="hero-glow hero-glow-left" />
        <div className="hero-glow hero-glow-right" />
        <div className="hero-glow hero-glow-center" />
      </div>
    </section>
  );
}
