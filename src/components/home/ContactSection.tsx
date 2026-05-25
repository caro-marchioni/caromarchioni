import { resume } from "@/lib/resume";

type ContactSectionProps = {
  onOpenContact: () => void;
};

export function ContactSection({ onOpenContact }: ContactSectionProps) {
  return (
    <section id="contact" className="contact-gallery">
      <div className="contact-panel">
        <p className="gallery-kicker">Available For</p>
        <h2>Support for businesses and teams operations</h2>
        <p className="contact-intro">
          Share your doubts, project or support need and I will get back to you
          with the next steps
        </p>
        <div className="contact-links">
          <button
            type="button"
            className="primary-action contact-primary-action"
            onClick={onOpenContact}
          >
            Lets Get In Touch
          </button>
          <div className="contact-socials">
            <p className="contact-socials-label">More Contact Options</p>
            <div className="contact-socials-list">
              {resume.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={
                    social.href.startsWith("mailto:") ? undefined : "_blank"
                  }
                  rel={
                    social.href.startsWith("mailto:")
                      ? undefined
                      : "noopener noreferrer"
                  }
                  className="contact-social-link"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
