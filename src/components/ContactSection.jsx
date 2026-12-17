import React from "react";
import "./ContactSection.css";
import EnquiryForm from "./EnquiryForm.jsx";

const GMAIL_COMPOSE_URL =
  "https://mail.google.com/mail/?view=cm&fs=1&to=saravanastudio7@gmail.com&su=Photography%20Enquiry%20-%20ClicksNew";

/**
 * Homepage Contact Section with single clickable Phone/WhatsApp call link,
 * clickable Studio Email Gmail compose link, and physical-underlined enquiry form.
 */
export default function ContactSection() {
  return (
    <section className="section-container contact-section" id="contact">
      <div className="contact-section-grid">
        <div className="contact-cta">
          <p className="section-label">Get in Touch</p>
          <h2>Let&apos;s Preserve Your Family&apos;s Next Celebration</h2>
          <p className="contact-cta-copy">
            Planning a wedding, puberty ceremony, baby shower, birthday, or
            traditional family gathering anywhere in India? Tap our number to
            call, click our email to compose in Gmail, or send your enquiry
            directly from the form.
          </p>

          <div className="contact-info-list">
            <div className="contact-info-item">
              <span className="contact-info-tag">Phone / WhatsApp</span>
              <a
                href="tel:+919943764202"
                className="contact-info-btn"
                title="Call +91 99437 64202"
              >
                +91 99437 64202
              </a>
            </div>

            <div className="contact-info-item">
              <span className="contact-info-tag">Studio Email</span>
              <a
                href={GMAIL_COMPOSE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-info-btn"
                title="Compose email in Gmail"
              >
                saravanastudio7@gmail.com
              </a>
            </div>
          </div>
        </div>

        <EnquiryForm
          className="contact-section-form"
          heading="Send an Enquiry"
          subtitle="Fill in your details and choose Gmail or WhatsApp below to send."
        />
      </div>
    </section>
  );
}
