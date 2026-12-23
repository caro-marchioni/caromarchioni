import AboutView from "@/app/about-view";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("es", "/about", "Sobre mí");
export default function Page() { return <AboutView locale="es" />; }
