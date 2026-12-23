import { resume } from "@/lib/resume";

export type Locale = "en" | "es";

export function localizedPath(locale: Locale, path: string) {
  return locale === "es" ? `/es${path === "/" ? "" : path}` : path;
}

const translatedExperience: Record<string, Partial<(typeof resume.experience)[number]>> = {
  "titan-os": {
    "role": "Ingeniera de automatización QA",
    "period": "Ago 2026 - Actualidad",
    "location": "Barcelona, España",
    "details": "Ingeniera de automatización QA en el equipo de Quality Engineering de un sistema operativo para Smart TV, trabajando con fabricantes de televisores, socios de streaming, servicios backend y múltiples entornos.",
    "responsibilities": [
      "Contribuyo a las pruebas automatizadas de extremo a extremo de las principales funcionalidades de TV, incluidos canales, inicio y deportes en distintos dispositivos y entornos de lanzamiento.",
      "Trabajo en la automatización y estabilización de pruebas de API en microservicios backend y entornos desde QA hasta producción, investigando fallos, causas raíz y mejoras de fiabilidad.",
      "Contribuyo a la migración de un conjunto de pruebas de rendimiento y monitorización de producción a un framework de automatización más moderno, incluyendo CI, Docker, ejecución y programación de tareas.",
      "Participo en la monitorización de producción y rendimiento mediante dispositivos físicos de TV y colaboro con equipos de desarrollo e infraestructura en la investigación de incidencias.",
      "Identifico y reporto defectos de producto y API, como problemas de mapeo de datos, fallos de endpoints e incompatibilidades de contratos.",
      "Contribuyo a las revisiones de código de automatización, utilidades de pruebas compartidas, mejoras del framework y documentación técnica.",
      "Aplico flujos de QA asistidos por IA y agentes para analizar resultados de pruebas, clasificar fallos, investigar causas raíz, generar evidencias, revisar PR y documentar calidad.",
      "Desarrollo flujos reutilizables que conectan requisitos, automatización, resultados de ejecución, información de Jira/Xray, documentación y validación en CI, manteniendo supervisión humana en decisiones relevantes.",
      "Exploro la automatización progresiva y la autonomía fiable en QA, manteniendo validación y aprobación humana cuando la fiabilidad y el riesgo lo requieren."
    ]
  },
  "fx-digital": {
    "role": "Analista QA – Ingeniera de automatización Mid",
    "period": "Ene 2025 - Jul 2026",
    "location": "Barcelona, España",
    "details": "Colaboré en aplicaciones OTT y de televisión conectada multiplataforma en entornos Agile, combinando automatización, QA manual, soporte de producción y mejora de procesos de calidad.",
    "responsibilities": [
      "Contribuí a iniciativas de pruebas automatizadas con Appium, TypeScript, BDD/Gherkin y GitLab CI/CD en Roku, Android TV, tvOS, Vega OS, Comcast, Rogers, Fetch e iOS.",
      "Creé y mantuve escenarios automatizados de regresión, flujos de pruebas reutilizables y procesos de validación multiplataforma para aplicaciones OTT.",
      "Investigué problemas específicos de plataforma, pruebas inestables, regresiones de lanzamiento e incidencias de producción en distintos dispositivos y entornos.",
      "Colaboré en la validación de CI/CD, soporte de lanzamientos, pruebas exploratorias y de localización, e investigación de problemas de producción.",
      "Participé en sesiones Agile de refinamiento, planificación, estimación y Three Amigos para alinear los criterios de calidad entre equipos.",
      "Introduje mejoras de herramientas y flujos de trabajo, incluyendo documentación de automatización, captura de evidencias y herramientas de apoyo a la validación visual.",
      "Orienté a integrantes junior de QA y colaboré con desarrolladores, partes interesadas y equipos multidisciplinarios para mejorar la calidad de entrega y la eficiencia operativa."
    ]
  },
  "grupo-digital": {
    "role": "Analista senior de QA manual – Instant Credit",
    "period": "Abr 2024 - Oct 2024",
    "location": "Barcelona, España",
    "details": "Colaboré en las actividades de QA del área Instant Credit de Banco Sabadell, contribuyendo a los flujos de pruebas e iniciativas de calidad durante una integración tecnológica empresarial.",
    "responsibilities": [
      "Realicé pruebas manuales, exploratorias, de regresión y de extremo a extremo de procesos financieros orientados al cliente y experiencias digitales adaptables.",
      "Estructuré y mantuve la documentación de escenarios QA y los flujos de pruebas en Confluence para mejorar la visibilidad y colaboración.",
      "Colaboré con desarrolladores y equipos multidisciplinarios en validación de incidencias, análisis de requisitos e iniciativas de calidad de entrega.",
      "Participé en ceremonias Agile, coordinación de pruebas y conversaciones sobre calidad en procesos de equipo en evolución.",
      "Propuse mejoras de procesos y buenas prácticas QA para reforzar la organización de pruebas, la claridad de los flujos de trabajo y la visibilidad de la calidad."
    ]
  },
  "revolt-digital": {
    "role": "Analista senior de QA manual",
    "period": "Dic 2021 - May 2024",
    "details": "Implementé procesos de QA y contribuí a la calidad de entrega de productos web y móviles, incluyendo mejoras operativas, incorporación de personal y colaboración Agile para clientes como GravyWork, VeriStyle y Modo Vacaciones.",
    "responsibilities": [
      "Como responsable de QA, contribuí al establecimiento de flujos de trabajo, prácticas de reporte de errores, procesos de pruebas y estándares de colaboración centrados en la calidad.",
      "Implementé y organicé la gestión de pruebas con Qase, incluyendo repositorios de proyectos, documentación y mejoras de procesos QA.",
      "Realicé pruebas manuales, exploratorias, de regresión, de extremo a extremo, backend y frontend de aplicaciones web y móviles.",
      "Colaboré con desarrolladores en depuración e investigación de incidencias, validando comportamiento frontend, respuestas backend, logs, datos JSON y procesos de bases de datos mediante SQL.",
      "Incorporé, formé y acompañé a integrantes del equipo de QA.",
      "Colaboré con desarrolladores, partes interesadas y clientes en refinamiento, validación de incidencias y conversaciones orientadas a la entrega.",
      "Preparé y apoyé demostraciones, sesiones de validación y revisiones con clientes y equipos multidisciplinarios.",
      "Contribuí a la visibilidad de QA, la colaboración operativa y la comunicación centrada en la calidad en equipos Agile."
    ]
  },
  "learnlight": {
    "role": "QA/QC – Ingeniera de pruebas y especialista en soporte",
    "period": "Abr 2019 - Dic 2021",
    "location": "Argentina",
    "details": "Combiné pruebas de software, soporte técnico y atención al cliente de una plataforma digital en un equipo Scrum que trabajaba íntegramente en inglés.",
    "responsibilities": [
      "Identifiqué, analicé, reporté y realicé el seguimiento de errores e incidencias.",
      "Brindé soporte técnico y atención al cliente para las funcionalidades y servicios de la plataforma.",
      "Analicé requisitos del producto y los desglosé en casos de prueba.",
      "Diseñé, revisé y validé casos de prueba.",
      "Ejecuté pruebas de regresión y de humo.",
      "Formé a nuevas incorporaciones y trabajé con metodología Scrum en un equipo íntegramente angloparlante."
    ]
  },
  "entrelazando": {
    "role": "Secretaria – Product Owner",
    "period": "Sep 2014 - Mar 2016",
    "details": "Coordiné las operaciones administrativas de profesionales de salud mental y desempeñé el rol de Product Owner del software interno, combinando organización de procesos, apoyo al equipo y validación de software.",
    "responsibilities": [
      "Gestioné las agendas institucionales de profesionales de salud mental.",
      "Gestioné la recepción y las actividades de caja en atención presencial y otros canales.",
      "Formé a nuevas incorporaciones y coordiné la distribución de tareas.",
      "Elaboré informes y planillas de asistencia para obras sociales.",
      "Desempeñé el rol de Product Owner de «PSIC», el software interno de la organización.",
      "Colaboré en la carga de datos y creación de bases de datos para perfiles de pacientes, agendas y pagos.",
      "Realicé pruebas manuales y apoyé el lanzamiento del software interno.",
      "Colaboré con profesionales y con el equipo para facilitar una comunicación clara."
    ]
  },
  "globant": {
    "role": "Analista QA/QC en Globant",
    "period": "Jun 2011 - Sep 2013",
    "details": "Contribuí a la calidad de software en equipos organizados mediante planificación de pruebas, regresión, validación de defectos, comunicación con clientes y liderazgo de un pequeño equipo.",
    "responsibilities": [
      "Identifiqué y reporté incidencias y confirmé o validé las reportadas por otras áreas.",
      "Ejecuté pruebas de regresión y de humo.",
      "Planifiqué pruebas y diseñé, revisé y validé casos de prueba.",
      "Preparé informes diarios y semanales de estado del proyecto.",
      "Me comuniqué directamente con clientes.",
      "Lideré un equipo de tres personas."
    ]
  }
};

const spanishProfile = {
  "name": "Carolina Marchioni Reyes",
  "eyebrow": "Gestión y operaciones con foco en las personas",
  "heroHeading": "Ayudo a pequeñas y medianas empresas a crecer",
  "title": "Acompaño a empresas y equipos en crecimiento para mejorar sus procesos, fortalecer la experiencia del cliente y organizar las operaciones del día a día.",
  "aboutSummary": "Trabajo en operaciones, calidad, experiencia del cliente y apoyo a equipos, con experiencia en productos digitales, clínicas y pequeñas empresas de servicios. Mi trayectoria combina QA, mejora de procesos, psicología y docencia. Por eso abordo los desafíos de negocio poniendo el foco tanto en las personas como en la organización.",
  "aboutHighlights": [
    "Apoyo a pequeñas empresas, clínicas y equipos en crecimiento que necesitan sistemas más claros y operaciones diarias más estables.",
    "Experiencia en gestión de calidad, diseño de servicios, formación y coordinación práctica entre las partes implicadas.",
    "Un enfoque centrado en las personas, respaldado por mi formación en psicología y docencia universitaria."
  ],
  "skills": [
    "Resolución de problemas",
    "Aseguramiento de la calidad",
    "Gestión de negocios digitales",
    "Tailwind CSS",
    "UX de producto",
    "Estrategia de contenidos",
    "Comunicación con clientes",
    "Entrega de proyectos"
  ],
  "highlights": [
    "Transformo objetivos poco definidos en procesos claros y utilizables que mejoran la experiencia del usuario y del cliente.",
    "Combino el cuidado visual con soluciones fáciles de mantener.",
    "Me siento cómoda liderando proyectos desde la definición inicial hasta su puesta en producción."
  ]
};

export function getResume(locale: Locale): typeof resume {
  if (locale === "en") return resume;
  return {
    ...resume,
    ...spanishProfile,
    experience: resume.experience.map((item) => ({
      ...item,
      ...translatedExperience[item.slug],
    })),
  };
}

export const copy = {
  en: {
    work: "Work",
    services: "Services",
    exploreServices: "Explore services",
    contact: "Contact",
    backTop: "Back to top",
    backHome: "Back to home",
    backPortfolio: "Back to portfolio",
    language: "Language",
    about: "About Me",
    overview: "Overview",
    aboutHeading: "A multidisciplinary profile built around people and operations.",
    responsibilities: "Responsibilities & contributions",
    knowMe: "Get to know me",
    focusAreas: "Core focus areas",
    operations: "Operations",
    clientExperience: "Client Experience",
    quality: "Quality",
    training: "Training",
    portfolio: "Portfolio",
    portfolioHeading: "A multidisciplinary background applied to real business needs",
    scrollLeft: "Scroll experience left",
    scrollRight: "Scroll experience right",
    readMore: "Read more ↗",
    timeline: "Expertise",
    skillsHeading: "Skills that connect people, processes and quality.",
    skills: "Skills",
    available: "Available For",
    contactHeading: "Let’s talk about your business.",
    contactIntro: "Tell me about your challenges or what you need support with, and we can explore the next steps.",
    getInTouch: "Get in touch",
    contactOptions: "More Contact Options",
    inquiryTitle: "Tell me about your business",
    close: "Close",
    closeForm: "Close contact form",
    firstName: "First Name",
    lastName: "Last Name",
    email: "Email",
    message: "How could I help you?",
    maxChars: "Maximum 2000 characters.",
    sending: "Sending...",
    send: "Send",
    thanks: "Thank You",
    sentTitle: "Your inquiry has been sent.",
    thanksText: "Thank you for reaching out. I will review your message and get back to you soon.",
    unavailable: "The contact form is temporarily unavailable.",
    verify: "Please complete the security verification.",
    sent: "Inquiry sent successfully.",
    error: "There was a problem sending your message. Please try again.",
  },
  es: {
    work: "Experiencia",
    services: "Servicios",
    exploreServices: "Ver servicios",
    contact: "Contacto",
    backTop: "Volver arriba",
    backHome: "Volver al inicio",
    backPortfolio: "Volver a la experiencia",
    language: "Idioma",
    about: "Sobre mí",
    overview: "Mi perfil",
    aboutHeading: "Un perfil multidisciplinario centrado en las personas y las operaciones.",
    responsibilities: "Responsabilidades y contribuciones",
    knowMe: "Conóceme",
    focusAreas: "Áreas de especialización",
    operations: "Operaciones",
    clientExperience: "Experiencia del cliente",
    quality: "Calidad",
    training: "Formación",
    portfolio: "Portafolio",
    portfolioHeading: "Una trayectoria multidisciplinaria aplicada a necesidades reales de negocio",
    scrollLeft: "Desplazar experiencia a la izquierda",
    scrollRight: "Desplazar experiencia a la derecha",
    readMore: "Leer más ↗",
    timeline: "Especialización",
    skillsHeading: "Competencias que conectan personas, procesos y calidad.",
    skills: "Competencias",
    available: "Servicios",
    contactHeading: "Hablemos de tu negocio.",
    contactIntro: "Cuéntame tus dudas, tu proyecto o qué tipo de apoyo necesitas y te contactaré para definir los próximos pasos.",
    getInTouch: "Hablemos",
    contactOptions: "Otras formas de contacto",
    inquiryTitle: "Cuéntame tu consulta",
    close: "Cerrar",
    closeForm: "Cerrar formulario de contacto",
    firstName: "Nombre",
    lastName: "Apellido",
    email: "Correo electrónico",
    message: "¿Cómo puedo ayudarte?",
    maxChars: "Máximo 2000 caracteres.",
    sending: "Enviando...",
    send: "Enviar",
    thanks: "Gracias",
    sentTitle: "Tu consulta ha sido enviada.",
    thanksText: "Gracias por contactar conmigo. Revisaré tu mensaje y te responderé pronto.",
    unavailable: "El formulario de contacto no está disponible temporalmente.",
    verify: "Completa la verificación de seguridad.",
    sent: "Consulta enviada correctamente.",
    error: "No se pudo enviar tu mensaje. Inténtalo de nuevo.",
  },
};
