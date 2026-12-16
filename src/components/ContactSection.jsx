import React from "react";
import "./ContactSection.css";
import EnquiryForm from "./EnquiryForm.jsx";
import { useMedia } from "../context/useMedia.js";

/**
 * Homepage Contact Section with WhatsApp, phone, and enquiry form.
 */
export default function ContactSection() {
  const { getSlot } = useMedia();
  const contactMedia = getSlot("contact-banner");

  return (
    <section className="section-container contact-section" id="contact">
      <div className="contact-section-grid">
        <div className="contact-cta">
          <p className="section-label">Get in Touch</p>
          <h2>Let&apos;s Preserve Your Family&apos;s Next Celebration</h2>
          <p>
            Planning a wedding, puberty ceremony, baby shower, birthday, or
            traditional family gathering anywhere in India? Reach out directly
            or send a short enquiry.
          </p>

          {contactMedia.url && contactMedia.status === "published" && (
            <div className="contact-feature-image">
              <img
                src={contactMedia.url}
                alt={contactMedia.title || "ClicksNew celebration photography"}
              />
            </div>
          )}

          <div className="contact-direct-links">
            <a
              href="https://wa.me/919000000000"
              target="_blank"
              rel="noreferrer"
              className="direct-btn whatsapp-btn"
            >
              Chat on WhatsApp
            </a>
            <a href="tel:+919000000000" className="direct-btn phone-btn">
              Call +91 90000 00000
            </a>
          </div>
        </div>

        <EnquiryForm
          className="contact-section-form"
          heading="Send an Enquiry"
        />
      </div>
    </section>
  );
}
