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
          <p>Phone / WhatsApp: +91 90000 00000</p>
          <p>Email: hello@clicksnew.in</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2026 ClicksNew. All rights reserved.</p>
      </div>
    </footer>
  );
}
