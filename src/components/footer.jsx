import React from "react";
import "./footer.css";
import { Link } from "react-router-dom";

/**
 * Site footer with ClicksNew branding, About/Contact navigation, contact details, and copyright.
 */
export default function Footer({ onContactClick }) {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            ClicksNew
          </Link>
          <p className="footer-tagline">
            Indian Celebrations &amp; Cultural Photography
          </p>
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          <Link to="/about">About</Link>
          <button
            type="button"
            className="footer-contact-link"
            onClick={onContactClick}
          >
            Contact
          </button>
        </nav>

        <div className="footer-contact-info">
          <p>
            Phone / WhatsApp:{" "}
            <a href="tel:+919943764202">+91 99437 64202</a>
          </p>
          <p>
            Email:{" "}
            <a href="mailto:saravanastudio7@gmail.com">
              saravanastudio7@gmail.com
            </a>
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2026 ClicksNew. All rights reserved.</p>
      </div>
    </footer>
  );
}
