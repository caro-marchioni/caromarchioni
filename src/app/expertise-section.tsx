
import Link from "next/link";
import {
  copy,
  getResume,
  localizedPath,
  type Locale,
} from "@/lib/i18n";

const expertise = {
  en: {
    title: "Expertise & Experience",
    description:
      "A multidisciplinary background across technology, business management and psychology.",
    areas: [
      "Quality Engineering",
      "Digital Operations",
      "Process Improvement",
      "Agile Delivery",
      "Team Development",
      "Business Strategy",
      "Change Management",
      "Leadership Coaching",
    ],
  },
  es: {
    title: "Especialización y Experiencia",
    description:
      "Una trayectoria multidisciplinaria en tecnología, gestión de negocios y psicología.",
    areas: [
      "Ingeniería de calidad",
      "Operaciones digitales",
      "Mejora de procesos",
      "Entrega ágil",
      "Desarrollo de equipos",
      "Estrategia empresarial",
      "Gestión del cambio",
      "Coaching de liderazgo",
    ],
  },
} as const;

export function ExpertiseSection({
  locale,
}: {
  locale: Locale;
}) {
  const resume = getResume(locale);
  const t = copy[locale];
  const profile = expertise[locale];

  return (
    <section
      id="experience"
      className="gallery-section"
      aria-labelledby="experience-section-title"
    >
      <div className="section-heading">
        <h2 id="experience-section-title">
          {profile.title}
        </h2>

        <p className="immersive-expertise-intro">
          {profile.description}
        </p>
      </div>

      {/* Expertise areas */}

      <ul
        className="immersive-expertise-areas"
        id="skills"
        aria-label={t.focusAreas}
      >
        {profile.areas.map((area) => (
          <li key={area}>{area}</li>
        ))}
      </ul>

      {/* Professional experience grid */}

      <div className="experience-grid">
        {resume.experience.map((item) => (
          <Link
            key={`${item.role}-${item.period}`}
            href={localizedPath(
              locale,
              `/experience/${item.slug}`
            )}
            className="exhibit-card"
          >
            <div className="exhibit-info">
              <p className="exhibit-period">
                {item.period}
              </p>

              <h3>{item.role}</h3>

              <p className="exhibit-company">
                {item.company}
              </p>

              <p className="exhibit-description">
                {item.details}
              </p>

              <span className="exhibit-read-more">
                {t.readMore}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
