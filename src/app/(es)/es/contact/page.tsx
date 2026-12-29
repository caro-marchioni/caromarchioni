import ContactView from "@/app/contact-view";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(
  "es",
  "/contact",
  "Contacto",
  "Cuéntame sobre tu negocio y exploremos cómo podemos trabajar juntos."
);

export default function ContactPage() {
  return <ContactView locale="es" />;
}
