import AboutView from "@/app/about-view";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("en", "/about", "About me");
export default function Page() { return <AboutView locale="en" />; }
