export function ThankYouModal() {
  return (
    <div className="contact-modal" role="status" aria-live="polite">
      <div className="contact-modal-backdrop" />
      <div className="contact-modal-panel thank-you-panel">
        <p className="gallery-kicker">Thank You</p>
        <h2>Your inquiry has been sent.</h2>
        <p className="contact-intro">
          Thank you for reaching out. I will review your message and get back to
          you soon.
        </p>
      </div>
    </div>
  );
}
