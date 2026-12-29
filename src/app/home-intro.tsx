import Image from "next/image";
import Link from "next/link";
import { SectionLink } from "@/app/section-link";
import { copy, localizedPath, type Locale } from "@/lib/i18n";

const content = {
  en: {
    specialty: "Digital Business Management · Quality Engineering",
    headline: "Making progress intentional",
    description: "I help growing businesses consolidate their operations, improve processes and build the foundations for sustainable growth",
    proof: [
      ["10+ years", "Software Quality Experience · ISTQB Certified"],
      ["4 years", "Digital Business Management"],
      ["Psychology", "Degree and Teaching Qualification · UNLP · Argentina"],
    ],
    // EN
    shiftKicker: "Shift Left Approach",
    shiftTitle: ["Think left", "Think ahead"],
    shiftDescription: [
      "Quality begins long before the final result",
      "By applying the Shift Left mindset, I help organisations address complexity at its source rather than manage its consequences",
      "My approach focuses on identifying strengths and, understanding people and designing processes that prevent problems instead of repeatedly solving them",
    ],
    moreAbout: "More about me",
    panoramaAlt: "Panoramic Barcelona skyline and the Mediterranean Sea framed by trees",
    shiftAlt: "Pedestrian crossing marked LOOK LEFT",
  },
  es: {
    specialty: "Gestión digital de negocios · Ingeniería de calidad",
    headline: "Haciendo que el progreso sea intencional",
    description: "Ayudo a negocios en crecimiento a consolidar sus operaciones, mejorar sus procesos y sentar las bases de un crecimiento sostenible",
    proof: [
      ["Más de 10 años", "Aseguramiento de la calidad del software · Certificación ISTQB"],
      ["4 años", "Gestión de pequeños negocios"],
      ["Psicología", "Licenciatura y Profesorado · UNLP · Argentina"],
    ],
    // ES
    shiftKicker: "Enfoque Shift Left",
    shiftTitle: ["Aplica Shift Left", "Anticípate"],
    shiftDescription: [
      "La calidad empieza mucho antes del resultado final",
      "Mi enfoque traslada la filosofía Shift Left al ámbito tecnológico y empresarial, integrando la prevención de riesgos, la comprensión del factor humano y el diseño de procesos que aborden las causas de los problemas, no solo sus consecuencias",
    ],
    moreAbout: "Más sobre mí",
    panoramaAlt: "Panorámica de Barcelona y el mar Mediterráneo enmarcados por árboles",
    shiftAlt: "Paso peatonal con la señalización LOOK LEFT",
  },
} as const;

export function HomeIntro({ locale }: { locale: Locale }) {
  const c = content[locale];
  const t = copy[locale];
  return (
    <>
      <div id="top" className="immersive-hero-stage">
        <div className="immersive-hero-media">
          <Image src="/images/barcelona-panorama.webp" alt={c.panoramaAlt} width={1920} height={1280} priority unoptimized />
        </div>
        <section className="immersive-wrap immersive-hero">
          <div className="immersive-message">
            <p className="immersive-kicker">{c.specialty}</p>
            <h1 id="main-content" tabIndex={-1}>{c.headline}</h1>
            <p className="immersive-description">{c.description}</p>
            <div className="hero-actions">
              <SectionLink href="#services" className="primary-action">
                {t.exploreServices} <span aria-hidden="true">↗</span>
              </SectionLink>
              <Link href={localizedPath(locale, "/about")} className="ghost-action">{t.about}</Link>
            </div>
          </div>
        </section>

        <div className="immersive-proof-band">
          <section className="immersive-wrap immersive-proof" aria-label={locale === "en" ? "Professional background" : "Trayectoria profesional"}>
            {c.proof.map(([title, detail]) => (
              <div key={title}><strong>{title}</strong><p>{detail}</p></div>
            ))}
          </section>
        </div>
      </div>

    </>
  );
}

export function ShiftLeftSection({ locale }: { locale: Locale }) {
  const c = content[locale];
  const t = copy[locale];
  return (
    <section className="immersive-shift-left" id="shift-left" aria-labelledby="shift-left-title">
      <div className="immersive-shift-media">
        <Image src="/images/shift-left.webp" alt={c.shiftAlt} width={1440} height={1486} unoptimized />
      </div>
      <div className="immersive-wrap immersive-shift-inner">
        <div className="immersive-shift-copy">
          <p className="immersive-kicker">{c.shiftKicker}</p>
          <h2 id="shift-left-title">{c.shiftTitle[0]} <span>{c.shiftTitle[1]}</span></h2>
          {c.shiftDescription.map((paragraph) => <p key={paragraph} className="immersive-shift-description">{paragraph}</p>)}
          <div className="hero-actions immersive-shift-actions">
            <SectionLink href="#services" className="primary-action">
              {locale === "en" ? "Explore my services" : t.exploreServices} <span aria-hidden="true">↗</span>
            </SectionLink>
            <Link href={localizedPath(locale, "/about")} className="ghost-action">
              {c.moreAbout} <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
