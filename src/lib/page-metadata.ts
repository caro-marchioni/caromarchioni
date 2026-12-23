import type { Metadata } from "next";
import { localizedPath, type Locale } from "@/lib/i18n";

const domain = "https://caromarchionireyes.com";

export function pageMetadata(locale: Locale, path: string, title?: string, description?: string): Metadata {
  return {
    metadataBase: new URL(domain),
    title: title ? `${title} | Carolina Marchioni Reyes` : locale === "en" ? "Caro Marchioni | Digital Business Manager" : "Caro Marchioni | Gestión de negocios digitales",
    description: description ?? (locale === "en" ? "Digital business management, quality engineering and operations support." : "Gestión de negocios digitales, ingeniería de calidad y apoyo a las operaciones."),
    alternates: {
      canonical: localizedPath(locale, path),
      languages: { en: path, es: localizedPath("es", path), "x-default": path },
    },
  };
}
