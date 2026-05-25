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
      className={`gallery-shell min-h-screen bg-[#12121a] text-white${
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
