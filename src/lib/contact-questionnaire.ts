import questionnaireData from "./contact-questionnaire.json";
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

export const questionnaire = questionnaireData as QuestionnaireStep[];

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
    emailError: "Please enter a valid email address.",
    urlError: "Please enter a valid website URL starting with http:// or https://.",
    lengthError: "Your answer exceeds the maximum permitted length.",
    selectionError: "Please select a valid option.",
    multipleError: "Please select at least one valid option.",
    invalidError: "Please check your answer.",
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
    emailError: "Introduce una dirección de correo electrónico válida.",
    urlError: "Introduce una URL válida que comience con http:// o https://.",
    lengthError: "Tu respuesta supera la longitud máxima permitida.",
    selectionError: "Selecciona una opción válida.",
    multipleError: "Selecciona al menos una opción válida.",
    invalidError: "Revisa tu respuesta.",
  },
};
