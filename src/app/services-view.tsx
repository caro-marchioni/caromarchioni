
import { GalleryNav } from "@/app/gallery-nav";
import { SectionLink } from "@/app/section-link";
import { getResume, localizedPath, type Locale } from "@/lib/i18n";

const content = {
  en: {
    label: "Digital business consulting",
    title: "Build a business that\nworks better.",
    intro: "I help growing businesses bring structure to their operations, strengthen delivery quality and create more time for the work that matters.",
    contactButton: "Let’s talk about your business",
    explore: "Explore services",
    outcomesTitle: "More clarity. Less friction.",
    outcomes: [
      {
        title: "Less dependency on you",
        description: "Clear workflows and ownership, so your team knows what to do next",
      },
      {
        title: "Fewer repeated mistakes",
        description: "Build quality into everyday work, rather than fixing issues at the end",
      },
      {
        title: "Room to grow",
        description: "More visibility into delivery and capacity, without making everything more complicated",
      },
    ],
    ways: "Find the right level of support",
    offers: [
      {
        type: "Assessment",
        title: "Business Health Assessment",
        description: "Not sure where to begin? Lets work together to identify bottlenecks and decide what to improve first and set a 30 days plan to get started.",
        outputs: [
        "A review of your processes, tools and how the team works together",
        "A report on what is slowing work down",
        "Priorities list and how to measure progress",
        ],
      },
      {
        type: "Implementation",
        title: "90-Day Improvement Programme",
        description: "Tasks are taking up a lot of your team's time? Lets design the process, test it and measure how much can be improved in 90 days.",
        outputs: [
          "A new workflow your team can use",
          "Clear ownership and documentation",
          "A step-by-step guide and team training",
        ],
      },
      {
        type: "Ongoing partnership",
        title: "Fractional Consulting",
        description: "Access experienced strategic, operational and technical support for your business. Adapt, improve and grow with ongoing expert guidance",
        outputs: [
          "Operations or software quality support",
          "Agreed priorities and progress reviews",
          "Continuous improvement and measurement",
        ],
      },
    ],
    focus: "Two disciplines. One approach.",
    tracks: [
      {
        title: "Digital Operations",
        description: "Business consolidation, process improvement, project coordination, digital tools and documentation.",
      },
      {
        title: "Quality Engineering",
        description: "QA strategy, testing workflows, automation, CI/CD and release readiness.",
      },
    ],
    proof: "Experience across software quality, business management and psychology brings a practical, people-centered perspective to the way I work.",
    workLink: "Explore my professional experience",
    contactHeading: "What would make your business easier to run?",
    working: "Remote and asynchronous by default. We agree on scope, timelines, communication and how we will measure progress.",
  },

  es: {
    label: "Consultoría de negocios digitales",
    title: "Construye un negocio que\nfuncione mejor.",
    intro: "Ayudo a negocios en crecimiento a estructurar sus operaciones, mejorar la calidad de entrega y recuperar tiempo para el trabajo que realmente importa.",
    contactButton: "Hablemos de tu negocio",
    explore: "Explorar servicios",
    outcomesTitle: "Más claridad. Menos fricción.",
    outcomes: [
      {
        title: "Menos dependencia de ti",
        description: "Procesos y responsabilidades claros, para que tu equipo sepa cómo avanzar.",
      },
      {
        title: "Menos errores repetidos",
        description: "Integra la calidad en el trabajo diario, en lugar de corregir errores al final.",
      },
      {
        title: "Espacio para crecer",
        description: "Más visibilidad sobre la entrega y la capacidad del equipo, sin añadir complejidad.",
      },
    ],
    ways: "Encuentra el apoyo que necesitas",
    offers: [
      {
        type: "Diagnóstico",
        title: "Diagnóstico de operaciones",
        description: "¿No sabes por dónde empezar? Identifica cuellos de botella y decide qué mejorar primero.",
        outputs: [
        "Revisión de procesos, herramientas y cómo trabaja tu equipo",
        "Informe sobre lo que ralentiza el trabajo",
        "Lista de prioridades y cómo medir el progreso",
        ],
      },
      {
        type: "Implementación",
        title: "Programa de mejora operativa",
        description: "¿Tienes un desafío concreto? Conviértelo en una mejora práctica y sostenible.",
        outputs: [
          "Rediseño de un proceso prioritario",
          "Responsabilidades y documentación claras",
          "Prueba piloto y transferencia al equipo",
        ],
      },
      {
        type: "Colaboración continua",
        title: "Consultoría fraccionada",
        description: "¿Necesitas apoyo especializado sin otra contratación a tiempo completo? Mejora de forma continua.",
        outputs: [
          "Apoyo en operaciones o calidad de software",
          "Prioridades acordadas y revisión de avances",
          "Mejora continua y medición de resultados",
        ],
      },
    ],
    focus: "Dos disciplinas. Un mismo enfoque.",
    tracks: [
      {
        title: "Operaciones digitales",
        description: "Consolidación de negocios, mejora de procesos, coordinación de proyectos, herramientas digitales y documentación.",
      },
      {
        title: "Ingeniería de calidad",
        description: "Estrategia QA, procesos de pruebas, automatización, CI/CD y preparación de lanzamientos.",
      },
    ],
    proof: "Mi experiencia en calidad de software, gestión de negocios y psicología aporta una perspectiva práctica y centrada en las personas.",
    credentials: [
      "Más de 10 años en QA",
      "4 años de gestión digital de negocios",
      "Licenciada en Psicología",
    ],
    workLink: "Conoce mi experiencia profesional",
    contactHeading: "¿Qué haría que tu negocio fuera más fácil de gestionar?",
    working: "Trabajo en remoto y de forma asíncrona por defecto. Acordamos el alcance, los plazos, la comunicación y cómo medir los avances.",
  },
};

// Business outcomes
// More clarity. Less friction.

export function ServicesOutcomes({ locale }: { locale: Locale }) {
  const t = content[locale];

  return (
    <section
      className="services-outcomes"
      aria-labelledby="outcomes-title"
    >
      <h2 id="outcomes-title">{t.outcomesTitle}</h2>

      <div className="services-outcomes-grid">
        {t.outcomes.map((outcome) => (
          <article key={outcome.title}>
            <span className="services-check" aria-hidden="true">
              ✓
            </span>
            <h3>{outcome.title}</h3>
            <p>{outcome.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

// Services introduction and service cards

export function ServicesExpertise({ locale }: { locale: Locale }) {
  const t = content[locale];

  return (
  <section
    className="services-expertise"
    aria-labelledby="specialization-title"
  >
    <div className="services-expertise-intro">
      <h2 id="specialization-title">{t.focus}</h2>

      <p>{t.proof}</p>

      <SectionLink
        href={localizedPath(locale, "/about") + "#experience"}
        className="services-text-link"
      >
        {t.workLink} <span aria-hidden="true">↗</span>
      </SectionLink>
    </div>

    <div className="services-tracks">
      {t.tracks.map((track) => (
        <article key={track.title}>
          <h3>{track.title}</h3>
          <p>{track.description}</p>
        </article>
      ))}
    </div>
  </section>
);
}

export function ServicesSection({
  locale,
  embedded = false,
}: {
  locale: Locale;
  embedded?: boolean;
}) {
  const t = content[locale];
  const home = localizedPath(locale, "/");
  const contactHref = embedded ? "#contact" : home + "#contact";
  const offers = t.offers;
  const discuss = locale === "en" ? "Discuss this service" : "Consultar sobre este servicio";

  return (
    <section
      id="services"
      data-nav-theme={embedded ? "light" : undefined}
      className="services-page consulting-shell"
      aria-label={t.label}
    >
      {/* Expertise — standalone Services page */}
      {!embedded && (
        <>
          <h1 id="main-content" tabIndex={-1}>{t.label}</h1>
          <ServicesExpertise locale={locale} />
        </>
      )}

      {/* Find the right level of support. */}

      <section
        className="services-section"
        aria-labelledby="engagement-title"
      >
        <h2 id="engagement-title">{t.ways}</h2>

        <div className="services-grid">
          {offers.map((offer) => (
            <article
              className="services-card"
              key={offer.title}
            >
              <p className="services-type">{offer.type}</p>

              <h3>{offer.title}</h3>

              <p className="services-description">
                {offer.description}
              </p>

              <ul>
                {offer.outputs.map((output) => (
                  <li key={output}>{output}</li>
                ))}
              </ul>

              <SectionLink
                href={contactHref}
                aria-label={`${discuss} – ${offer.title}`}
                className="services-text-link"
              >
                {discuss}{" "}
                <span aria-hidden="true">↗</span>
              </SectionLink>
            </article>
          ))}
        </div>
      </section>


      {/* Outcomes on standalone Services page only */}

      {!embedded && <ServicesOutcomes locale={locale} />}

      {/* Contact on standalone Services page only */}

      {!embedded && (
        <section
          className="services-contact"
          aria-labelledby="services-contact-title"
        >
          <div>
            <h2 id="services-contact-title">
              {t.contactHeading}
            </h2>
            <p>{t.working}</p>
          </div>

          <SectionLink
            href={contactHref}
            className="services-button"
          >
            {t.contactButton}{" "}
            <span aria-hidden="true">↗</span>
          </SectionLink>
        </section>
      )}
    </section>
  );
}

// Standalone Services page

export default function ServicesView({ locale }: { locale: Locale }) {
  const resume = getResume(locale);

  return (
    <main className="gallery-shell editorial-shell consulting-shell min-h-screen">
      <GalleryNav locale={locale} current="services" />

      <ServicesSection locale={locale} />

      <footer className="gallery-footer">
        <span>
          &copy; {new Date().getFullYear()} {resume.name}
        </span>
        <span>caromarchioni</span>
      </footer>
    </main>
  );
}
