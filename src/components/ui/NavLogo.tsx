import { navBrand } from "@/config/nav";

export function NavLogo() {
  return (
    <>
      <span className="gallery-nav-logo" aria-hidden="true">
        {navBrand.initials.map((letter) => (
          <span key={letter} className="gallery-nav-logo-letter">
            {letter}
          </span>
        ))}
      </span>
      <span className="gallery-nav-identity">
        <span className="gallery-nav-name">{navBrand.name}</span>
        <span className="gallery-nav-role">{navBrand.role}</span>
      </span>
    </>
  );
}
