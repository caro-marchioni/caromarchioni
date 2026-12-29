import type { ComponentProps } from "react";

// Native fragments preserve browser history, focus, and open-in-new-tab behavior.
// Unlike Next Link, a plain anchor needs the static hosting prefix explicitly.
export function SectionLink({ href, ...props }: ComponentProps<"a"> & { href: string }) {
  const prefix = href.startsWith("/") ? process.env.NEXT_PUBLIC_BASE_PATH : "";
  return <a href={(prefix || "") + href} {...props} />;
}
