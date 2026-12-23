import { SecondaryNav } from "@/app/secondary-nav";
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
      { title: "Less dependency on you", description: "Clear workflows and ownership, so your team knows what to do next." },
      { title: "Fewer repeated mistakes", description: "Build quality into everyday work, rather than fixing issues at the end." },
      { title: "Room to grow", description: "More visibility into delivery and capacity, without making everything more complicated." },
    ],
    ways: "Find the right level of support.",
    offers: [
      {
        type: "Assessment",
        title: "Operations Clarity Audit",
        description: "Not sure where to start? Identify bottlenecks and decide what to improve first.",
        outputs: ["Operational assessment", "Prioritized recommendations", "30-day action plan"],
      },
      {
        type: "Implementation",
        title: "Operations Improvement Sprint",
        description: "Have a specific challenge? Turn it into a practical, maintainable improvement.",
        outputs: ["One priority workflow redesigned", "Clear ownership and documentation", "Pilot and team handover"],
      },
      {
        type: "Ongoing partnership",
        title: "Fractional DBM & Quality Engineering",
        description: "Need experienced support without another full-time hire? Build consistency over time.",
        outputs: ["Operations or software quality support", "Agreed priorities and progress reviews", "Continuous improvement and measurement"],
      },
    ],
    focus: "Two disciplines. One approach.",
    tracks: [
      { title: "Digital Operations", description: "Business consolidation, process improvement, project coordination, digital tools and documentation." },
      { title: "Quality Engineering", description: "QA strategy, testing workflows, automation, CI/CD and release readiness." },
    ],
    proof: "Experience across software quality, business management and psychology brings a practical, people-centered perspective to the way I work.",
    credentials: ["10+ years in QA", "4 years in digital business management", "Degree in Psychology"],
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
      { title: "Menos dependencia de ti", description: "Procesos y responsabilidades claros, para que tu equipo sepa cómo avanzar." },
      { title: "Menos errores repetidos", description: "Integra la calidad en el trabajo diario, en lugar de corregir errores al final." },
      { title: "Espacio para crecer", description: "Más visibilidad sobre la entrega y la capacidad del equipo, sin añadir complejidad." },
    ],
    ways: "Encuentra el apoyo que necesitas.",
    offers: [
      {
        type: "Diagnóstico",
        title: "Diagnóstico de operaciones",
        description: "¿No sabes por dónde empezar? Identifica cuellos de botella y decide qué mejorar primero.",
        outputs: ["Evaluación operativa", "Recomendaciones priorizadas", "Plan de acción de 30 días"],
      },
      {
        type: "Implementación",
        title: "Sprint de mejora operativa",
        description: "¿Tienes un desafío concreto? Conviértelo en una mejora práctica y sostenible.",
        outputs: ["Rediseño de un proceso prioritario", "Responsabilidades y documentación claras", "Prueba piloto y transferencia al equipo"],
      },
      {
        type: "Colaboración continua",
        title: "Gestión digital e ingeniería de calidad",
        description: "¿Necesitas apoyo especializado sin otra contratación a tiempo completo? Mejora de forma continua.",
        outputs: ["Apoyo en operaciones o calidad de software", "Prioridades acordadas y revisión de avances", "Mejora continua y medición de resultados"],
      },
    ],
    focus: "Dos disciplinas. Un mismo enfoque.",
    tracks: [
      { title: "Operaciones digitales", description: "Consolidación de negocios, mejora de procesos, coordinación de proyectos, herramientas digitales y documentación." },
      { title: "Ingeniería de calidad", description: "Estrategia QA, procesos de pruebas, automatización, CI/CD y preparación de lanzamientos." },
    ],
    proof: "Mi experiencia en calidad de software, gestión de negocios y psicología aporta una perspectiva práctica y centrada en las personas.",
    credentials: ["Más de 10 años en QA", "4 años de gestión digital de negocios", "Licenciada en Psicología"],
    workLink: "Conoce mi experiencia profesional",
    contactHeading: "¿Qué haría que tu negocio fuera más fácil de gestionar?",
    working: "Trabajo en remoto y de forma asíncrona por defecto. Acordamos el alcance, los plazos, la comunicación y cómo medir los avances.",
  },
};

export default function ServicesView({ locale }: { locale: Locale }) {
  const t = content[locale];
  const resume = getResume(locale);
  const home = localizedPath(locale, "/");
  const contactHref = home + "#contact";

  return (
    <main className="gallery-shell editorial-shell consulting-shell min-h-screen">
      <SecondaryNav locale={locale} current="services" />
      <div className="services-page">
        <header className="services-hero">
          <div className="services-hero-copy">
            <p className="services-type">{t.label}</p>
            <h1>{t.title}</h1>
            <p className="services-intro">{t.intro}</p>
            <div className="services-actions">
              <SectionLink href={contactHref} className="services-button">{t.contactButton} <span aria-hidden="true">↗</span></SectionLink>
              <a href="#engagement-title" className="services-text-link">{t.explore} <span aria-hidden="true">↓</span></a>
            </div>
          </div>

        </header>

        <section className="services-outcomes" aria-labelledby="outcomes-title">
          <h2 id="outcomes-title">{t.outcomesTitle}</h2>
          <div className="services-outcomes-grid">
            {t.outcomes.map((outcome) => (
              <article key={outcome.title}>
                <span className="services-check" aria-hidden="true">✓</span>
                <h3>{outcome.title}</h3>
                <p>{outcome.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="services-section" aria-labelledby="engagement-title">
          <h2 id="engagement-title">{t.ways}</h2>
          <div className="services-grid">
            {t.offers.map((offer) => (
              <article className="services-card" key={offer.title}>
                <p className="services-type">{offer.type}</p>
                <h3>{offer.title}</h3>
                <p className="services-description">{offer.description}</p>
                <ul>
                  {offer.outputs.map((output) => <li key={output}>{output}</li>)}
                </ul>
                <SectionLink href={contactHref} className="services-text-link">
                  {locale === "en" ? "Discuss this service" : "Consultar sobre este servicio"} <span aria-hidden="true">↗</span>
                </SectionLink>
              </article>
            ))}
          </div>
        </section>

        <section className="services-expertise" aria-labelledby="specialization-title">
          <div className="services-expertise-intro">
            <h2 id="specialization-title">{t.focus}</h2>
            <p>{t.proof}</p>
            <ul className="services-credentials">
              {t.credentials.map((credential) => <li key={credential}>{credential}</li>)}
            </ul>
            <SectionLink href={home + "#experience"} className="services-text-link">{t.workLink} <span aria-hidden="true">↗</span></SectionLink>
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

        <section className="services-contact" aria-labelledby="services-contact-title">
          <div>
            <h2 id="services-contact-title">{t.contactHeading}</h2>
            <p>{t.working}</p>
          </div>
          <SectionLink href={contactHref} className="services-button">{t.contactButton} <span aria-hidden="true">↗</span></SectionLink>
        </section>
      </div>
      <footer className="gallery-footer">
        <span>&copy; {new Date().getFullYear()} {resume.name}</span>
        <span>caromarchioni</span>
      </footer>
    </main>
  );
}
