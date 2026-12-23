import ServicesView from "@/app/services-view";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("en", "/services", "Consulting services", "Digital operations, process improvement and fractional QA for founder-led businesses and digital teams.");

export default function ServicesPage() {
  return <ServicesView locale="en" />;
}
