"use client";

import { ContactModal } from "@/components/home/ContactModal";
import { ThankYouModal } from "@/components/home/ThankYouModal";
import { useContactForm } from "@/hooks/useContactForm";

export function ContactSection() {
  const {
    challengeAttempt,
    handleInquirySubmit,
    inquiryStatus,
    isContactOpen,
    isSubmittingInquiry,
    isThankYouOpen,
    setIsContactOpen,
  } = useContactForm();

  return (
    <>
      <section id="contact" className="editorial-contact" aria-labelledby="contact-section-title">
        <div className="editorial-container editorial-contact-inner">
          <h2 id="contact-section-title">Let&apos;s make work<br /><em>work better.</em></h2>
          <p>Have a project or a challenge in mind? I work remotely with businesses and digital teams.</p>
          <div className="editorial-contact-actions">
            <button
              className="editorial-contact-button"
              type="button"
              onClick={() => setIsContactOpen(true)}
            >
              Start a conversation <span aria-hidden="true">↗</span>
            </button>
            <a className="editorial-link" href="https://www.linkedin.com/in/carolina-mr/" target="_blank" rel="noopener noreferrer">Connect on LinkedIn <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>
      {isContactOpen ? (
        <ContactModal
          challengeAttempt={challengeAttempt}
          inquiryStatus={inquiryStatus}
          isSubmittingInquiry={isSubmittingInquiry}
          onClose={() => setIsContactOpen(false)}
          onSubmit={handleInquirySubmit}
        />
      ) : null}
      {isThankYouOpen ? <ThankYouModal /> : null}
    </>
  );
}
