import { resume } from "@/lib/resume";

export function ContactSection() {
  return (
    <section id="contact" className="editorial-contact" aria-labelledby="contact-section-title">
      <div className="editorial-container editorial-contact-inner">
        <h2 id="contact-section-title">Let&apos;s make work<br /><em>work better.</em></h2>
        <p>Have a project or a challenge in mind? I work remotely with businesses and digital teams.</p>
        <div className="editorial-contact-actions">
          <a className="editorial-contact-button" href={`mailto:${resume.email}?subject=Project%20enquiry`}>
            Start a conversation <span aria-hidden="true">↗</span>
          </a>
          <a className="editorial-link" href="https://www.linkedin.com/in/carolina-mr/" target="_blank" rel="noopener noreferrer">Connect on LinkedIn <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>
  );
}
