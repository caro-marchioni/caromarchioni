import type { ReactNode } from "react";

type PageShellProps = {
  children: ReactNode;
  nav: ReactNode;
  overflowHidden?: boolean;
};

export function PageShell({
  children,
  nav,
  overflowHidden = false,
}: PageShellProps) {
  return (
    <main
      className={`gallery-shell min-h-screen bg-[#FBFAF8] text-[#222222]${
        overflowHidden ? " overflow-hidden" : ""
      }`}
    >
      <div className="gallery-backdrop" />
      <div className="gallery-grain" />
      {nav}
      {children}
    </main>
  );
}
