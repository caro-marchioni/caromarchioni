import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Space_Grotesk } from "next/font/google";
import { HashScrollManager } from "@/app/hash-scroll-manager";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title: "Carolina Marchioni Reyes | Digital Operations & Quality Engineering",
  description:
    "Remote digital operations, process improvement, fractional QA and quality engineering for founders and digital teams.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={spaceGrotesk.variable}>
        <HashScrollManager />
        {children}
      </body>
    </html>
  );
}
