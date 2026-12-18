import React from "react";
import "./ContactSection.css";

const MAILTO_URL =
  "mailto:saravanastudio7@gmail.com?subject=Photography%20Enquiry%20-%20ClicksNew";

/**
 * Luxury cinematic Contact Section with two primary conversion actions:
 * Phone contact (tel:) and Gmail contact (mailto:), plus optional modal trigger.
 */
export default function ContactSection({ onContactClick }) {
  return (
    <section className="contact-cinema-section" id="contact">
      <div className="contact-cinema-backdrop" aria-hidden="true">
        <img
          src={`${import.meta.env.BASE_URL}photos/housepooja.jpg`}
          alt=""
          loading="lazy"
          decoding="async"
        />
        <div className="contact-cinema-scrim" />
      </div>

      <div className="section-container contact-cinema-inner reveal-item">
        <p className="section-label">Begin a Conversation</p>
        <h2>Let&apos;s Capture Your Next Beautiful Moment.</h2>
        <p className="contact-cinema-copy">
          Planning a wedding, pre-wedding session, birthday, or traditional
          family ceremony anywhere in India? Reach out directly by phone or
          email to discuss your celebration.
        </p>

        <div className="contact-primary-actions">
          <a
            href="tel:+919943764202"
            className="contact-action-card"
            aria-label="Call ClicksNew at +91 99437 64202"
          >
            <span className="contact-action-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path
                  d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="contact-action-meta">
              <span className="contact-action-label">Phone / WhatsApp</span>
              <span className="contact-action-value">+91 99437 64202</span>
            </span>
            <span className="contact-action-arrow" aria-hidden="true">
              &rarr;
            </span>
          </a>

          <a
            href={MAILTO_URL}
            className="contact-action-card"
            aria-label="Email ClicksNew at saravanastudio7@gmail.com"
          >
            <span className="contact-action-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <rect
                  x="3"
                  y="5"
                  width="18"
                  height="14"
                  rx="2"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <path
                  d="M3 7l9 6 9-6"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="contact-action-meta">
              <span className="contact-action-label">Gmail Contact</span>
              <span className="contact-action-value">
                saravanastudio7@gmail.com
              </span>
            </span>
            <span className="contact-action-arrow" aria-hidden="true">
              &rarr;
            </span>
          </a>
        </div>

        {onContactClick ? (
          <button
            type="button"
            className="contact-secondary-trigger"
            onClick={onContactClick}
          >
            Or compose a guided message
          </button>
        ) : null}
      </div>
    </section>
  );
}
