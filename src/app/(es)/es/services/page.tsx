import ServicesView from "@/app/services-view";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("es", "/services", "Servicios de consultoría", "Operaciones digitales, mejora de procesos y QA fractional para empresas y equipos digitales.");

export default function ServicesPage() {
  return <ServicesView locale="es" />;
}
