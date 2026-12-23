import { resume } from "@/lib/resume";

export function SiteFooter() {
  return (
    <footer className="gallery-footer">
      <div className="gallery-footer-copy">
        <span>&copy; {new Date().getFullYear()} {resume.name}</span>
        <span>{resume.eyebrow}</span>
      </div>
      <nav className="gallery-footer-links" aria-label="Contact links">
        <a href={`mailto:${resume.email}`}>Email</a>
        {resume.socials.map((social) => (
          <a
            key={social.label}
            href={social.href}
            target={social.href.startsWith("mailto:") ? undefined : "_blank"}
            rel={
              social.href.startsWith("mailto:")
                ? undefined
                : "noopener noreferrer"
            }
          >
            {social.label}
          </a>
        ))}
      </nav>
    </footer>
  );
}
