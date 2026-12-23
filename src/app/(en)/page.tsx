import HomeView from "@/app/home-view";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("en", "/");
export default function Page() { return <HomeView locale="en" />; }
