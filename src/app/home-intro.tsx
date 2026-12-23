import Image from "next/image";
import Link from "next/link";
import { copy, localizedPath, type Locale } from "@/lib/i18n";

const content = {
  en: {
    specialty: "Digital business management · Quality engineering",
    headline: ["Better ways of working.", "Stronger businesses."],
    description: "I help small and growing businesses consolidate their operations, improve processes and build the foundations for sustainable growth.",
    proof: [
      ["10+ years", "Software quality assurance"],
      ["4 years", "Small business management"],
      ["Psychology", "Degree & university teaching qualification · UNLP"],
    ],
    shiftKicker: "My approach · Shift Left",
    shiftTitle: ["Look left.", "Think ahead."],
    shiftDescription: [
      "Quality begins long before the final result.",
      "I apply the Shift Left mindset to technology and business operations: identifying risks early, understanding people and designing processes that prevent problems rather than repeatedly solving them.",
    ],
    moreAbout: "More about me",
    panoramaAlt: "Panoramic Barcelona skyline and the Mediterranean Sea framed by trees",
    shiftAlt: "Pedestrian crossing marked LOOK LEFT",
  },
  es: {
    specialty: "Gestión digital de negocios · Ingeniería de calidad",
    headline: ["Mejores formas de trabajar.", "Negocios más sólidos."],
    description: "Ayudo a pequeñas empresas y negocios en crecimiento a consolidar sus operaciones, mejorar sus procesos y sentar las bases de un crecimiento sostenible.",
    proof: [
      ["Más de 10 años", "Aseguramiento de la calidad del software"],
      ["4 años", "Gestión de pequeños negocios"],
      ["Psicología", "Licenciatura y profesorado · UNLP"],
    ],
    shiftKicker: "Mi enfoque · Shift Left",
    shiftTitle: ["Mira a la izquierda.", "Anticípate."],
    shiftDescription: [
      "La calidad empieza mucho antes del resultado final.",
      "Aplico la filosofía Shift Left a la tecnología y a las operaciones de negocio: identificar riesgos a tiempo, comprender a las personas y diseñar procesos que prevengan problemas en lugar de resolverlos una y otra vez.",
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
            <h1>{c.headline[0]} <span>{c.headline[1]}</span></h1>
            <p className="immersive-description">{c.description}</p>
            <div className="hero-actions">
              <Link href={localizedPath(locale, "/services")} className="primary-action">
                {t.exploreServices} <span aria-hidden="true">↗</span>
              </Link>
              <Link href={localizedPath(locale, "/about")} className="ghost-action">{t.about}</Link>
            </div>
          </div>
        </section>

        <section className="immersive-wrap immersive-proof" aria-label={locale === "en" ? "Professional background" : "Trayectoria profesional"}>
          {c.proof.map(([title, detail]) => (
            <div key={title}><strong>{title}</strong><p>{detail}</p></div>
          ))}
        </section>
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
            <Link href={localizedPath(locale, "/services")} className="primary-action">
              {locale === "en" ? "Explore my services" : t.exploreServices} <span aria-hidden="true">↗</span>
            </Link>
            <Link href={localizedPath(locale, "/about")} className="ghost-action">
              {c.moreAbout} <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
