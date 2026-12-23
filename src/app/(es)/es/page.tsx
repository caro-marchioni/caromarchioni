import HomeView from "@/app/home-view";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("es", "/");
export default function Page() { return <HomeView locale="es" />; }
