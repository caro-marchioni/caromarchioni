import type { ReactNode } from "react";
import SiteLayout from "@/app/site-layout";

export default function RootLayout({ children }: { children: ReactNode }) {
  return <SiteLayout locale="en">{children}</SiteLayout>;
}
