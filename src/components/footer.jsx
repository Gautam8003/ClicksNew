import React from "react";
import "./footer.css";
import { Link, useLocation, useNavigate } from "react-router-dom";

const MAILTO_URL =
  "mailto:saravanastudio7@gmail.com?subject=Photography%20Enquiry%20-%20ClicksNew";

/**
 * Luxury dark site footer with ClicksNew branding, minimal navigation,
 * direct phone & mailto contact links, and copyright.
 */
export default function Footer({ onContactClick }) {
  const location = useLocation();
  const navigate = useNavigate();

  const handleGalleryClick = (e) => {
    e.preventDefault();
    if (location.pathname === "/") {
      document.getElementById("gallery")?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    navigate("/");
    window.setTimeout(() => {
      document.getElementById("gallery")?.scrollIntoView({ behavior: "smooth" });
    }, 120);
  };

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
          <Link to="/">Home</Link>
          <a href="#gallery" onClick={handleGalleryClick}>
            Gallery
          </a>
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
            <span className="footer-contact-label">Phone / WhatsApp</span>{" "}
            <a href="tel:+919943764202">+91 99437 64202</a>
          </p>
          <p>
            <span className="footer-contact-label">Email</span>{" "}
            <a href={MAILTO_URL}>saravanastudio7@gmail.com</a>
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2026 ClicksNew. All rights reserved.</p>
      </div>
    </footer>
  );
}
