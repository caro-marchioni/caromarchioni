import type { ReactNode } from "react";
import { Space_Grotesk } from "next/font/google";
import { HashScrollManager } from "@/app/hash-scroll-manager";
import "@/app/globals.css";
import type { Locale } from "@/lib/i18n";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export default function SiteLayout({ children, locale }: { children: ReactNode; locale: Locale }) {
  return (
    <html lang={locale} suppressHydrationWarning>
      <body className={spaceGrotesk.variable}>
        <HashScrollManager />
        {children}
      </body>
    </html>
  );
}
