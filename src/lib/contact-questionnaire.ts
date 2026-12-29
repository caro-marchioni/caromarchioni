import type { Locale } from "@/lib/i18n";

type Translation = Record<Locale, string>;

type Option = {
  value: string;
  label: Translation;
};

export type Question = {
  id: string;
  label: Translation;
  type: "text" | "email" | "url" | "textarea" | "single" | "multiple";
  required: boolean;
  options?: Option[];
  maxLength?: number;
};

type QuestionnaireStep = {
  title: Translation;
  questions: Question[];
};

const tr = (en: string, es: string): Translation => ({ en, es });

const option = (value: string, en: string, es: string): Option => ({
  value,
  label: tr(en, es),
});

export const questionnaire: QuestionnaireStep[] = [
  {
    title: tr("Your business", "Tu negocio"),
    questions: [
      {
        id: "companyName",
        label: tr("Company name", "Nombre de la empresa"),
        type: "text",
        required: true,
        maxLength: 150,
      },
      {
        id: "contactName",
        label: tr("Contact name and role", "Nombre y cargo"),
        type: "text",
        required: true,
        maxLength: 150,
      },
      {
        id: "email",
        label: tr("Contact email", "Correo electrónico"),
        type: "email",
        required: true,
        maxLength: 254,
      },
      {
        id: "website",
        label: tr("Company website", "Sitio web de la empresa"),
        type: "url",
        required: false,
        maxLength: 500,
      },
      {
        id: "businessDescription",
        label: tr(
          "What does your business do?",
          "¿A qué se dedica tu negocio?"
        ),
        type: "textarea",
        required: true,
        maxLength: 1500,
      },
      {
        id: "teamSize",
        label: tr(
          "How many people work in your business?",
          "¿Cuántas personas trabajan en tu negocio?"
        ),
        type: "single",
        required: true,
        options: [
          option("solo", "Just me", "Solo yo"),
          option("2-5", "2–5", "2–5"),
          option("6-10", "6–10", "6–10"),
          option("11-30", "11–30", "11–30"),
          option("31+", "31+", "31+"),
        ],
      },
      {
        id: "customerType",
        label: tr(
          "Who are your main customers?",
          "¿Quiénes son tus principales clientes?"
        ),
        type: "single",
        required: true,
        options: [
          option("b2b", "Businesses (B2B)", "Empresas (B2B)"),
          option("b2c", "Consumers (B2C)", "Consumidores (B2C)"),
          option("both", "Both", "Ambos"),
          option("other", "Other", "Otros"),
        ],
      },
    ],
  },
  {
    title: tr("Your objectives", "Tus objetivos"),
    questions: [
      {
        id: "businessStage",
        label: tr(
          "What stage is your business currently in?",
          "¿En qué etapa se encuentra tu negocio?"
        ),
        type: "single",
        required: true,
        options: [
          option("starting", "Starting operations", "Inicio de operaciones"),
          option("consolidating", "Consolidating operations", "Consolidación de operaciones"),
          option("growing", "Growing and expanding", "Crecimiento y expansión"),
          option("scaling", "Scaling the team and processes", "Escalado del equipo y los procesos"),
          option("transforming", "Restructuring or transforming", "Reestructuración o transformación"),
        ],
      },
      {
        id: "improvementAreas",
        label: tr(
          "Which areas would you like to improve?",
          "¿Qué áreas te gustaría mejorar?"
        ),
        type: "multiple",
        required: true,
        options: [
          option("growth", "Business consolidation and growth", "Consolidación y crecimiento del negocio"),
          option("processes", "Processes and workflows", "Procesos y flujos de trabajo"),
          option("team", "Team organization and delegation", "Organización del equipo y delegación"),
          option("delivery", "Project and delivery management", "Gestión de proyectos y entregas"),
          option("automation", "Tools and automation", "Herramientas y automatización"),
          option("quality", "Software quality and testing", "Calidad de software y testing"),
          option("other", "Other / Not sure yet", "Otros / Aún no lo sé"),
        ],
      },
      {
        id: "challenges",
        label: tr(
          "What are your biggest challenges right now?",
          "¿Cuáles son tus principales desafíos actualmente?"
        ),
        type: "multiple",
        required: true,
        options: [
          option("dependency", "Founder dependency", "Dependencia de la persona fundadora"),
          option("roles", "Unclear roles and responsibilities", "Roles y responsabilidades poco claros"),
          option("workflows", "Inconsistent workflows", "Flujos de trabajo inconsistentes"),
          option("delays", "Delivery delays", "Retrasos en las entregas"),
          option("capacity", "Limited capacity to grow", "Capacidad de crecimiento limitada"),
          option("communication", "Communication and coordination issues", "Problemas de comunicación y coordinación"),
          option("manual", "Manual or repetitive work", "Trabajo manual o repetitivo"),
          option("fragmentation", "Fragmented tools and information", "Herramientas e información fragmentadas"),
          option("rework", "Quality issues and rework", "Problemas de calidad y retrabajo"),
          option("other", "Other / Not sure", "Otros / No lo sé"),
        ],
      },
      {
        id: "objectives",
        label: tr(
          "What would you like to achieve by working together?",
          "¿Qué te gustaría conseguir trabajando juntos?"
        ),
        type: "multiple",
        required: true,
        options: [
          option("standardize", "Standardize processes", "Estandarizar procesos"),
          option("quality", "Improve delivery quality", "Mejorar la calidad de las entregas"),
          option("independence", "Reduce founder dependency", "Reducir la dependencia de la persona fundadora"),
          option("ownership", "Clarify roles and ownership", "Clarificar roles y responsabilidades"),
          option("coordination", "Improve team coordination", "Mejorar la coordinación del equipo"),
          option("efficiency", "Increase operational efficiency", "Aumentar la eficiencia operativa"),
          option("automation", "Automate repetitive tasks", "Automatizar tareas repetitivas"),
          option("visibility", "Improve visibility and reporting", "Mejorar la visibilidad y los informes"),
          option("growth", "Prepare for sustainable growth", "Preparar el negocio para un crecimiento sostenible"),
          option("other", "Other / Not sure", "Otros / No lo sé"),
        ],
      },
    ],
  },
  {
    title: tr("Additional context", "Contexto adicional"),
    questions: [
      {
        id: "tools",
        label: tr(
          "What tools or platforms do you currently use to manage your business?",
          "¿Qué herramientas o plataformas utilizas para gestionar tu negocio?"
        ),
        type: "textarea",
        required: true,
        maxLength: 1500,
      },
      {
        id: "previousConsulting",
        label: tr(
          "Have you previously worked with a consultant or implemented improvement initiatives?",
          "¿Has trabajado anteriormente con un consultor o implementado iniciativas de mejora?"
        ),
        type: "textarea",
        required: false,
        maxLength: 1500,
      },
      {
        id: "additionalInformation",
        label: tr(
          "Is there anything else we should know before our meeting?",
          "¿Hay algo más que debamos saber antes de nuestra reunión?"
        ),
        type: "textarea",
        required: false,
        maxLength: 1500,
      },
    ],
  },
];

export const questionnaireCopy = {
  en: {
    title: "Tell me about your business.",
    description: "Short answers are sufficient.",
    privacy: "Please do not include confidential information or credentials.",
    step: "Step",
    of: "of",
    optional: "Optional",
    required: "Required",
    multiple: "Select all that apply.",
    select: "Select an option",
    back: "Back",
    continue: "Continue",
    submit: "Send enquiry",
    requiredError: "Please complete this field.",
  },
  es: {
    title: "Cuéntame sobre tu negocio.",
    description: "Las respuestas breves son suficientes.",
    privacy: "No incluyas información confidencial ni credenciales.",
    step: "Paso",
    of: "de",
    optional: "Opcional",
    required: "Obligatorio",
    multiple: "Selecciona todas las opciones que correspondan.",
    select: "Selecciona una opción",
    back: "Anterior",
    continue: "Continuar",
    submit: "Enviar consulta",
    requiredError: "Completa este campo.",
  },
};
