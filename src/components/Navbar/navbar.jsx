
import React, { useState } from "react";
import "./navbar.css";
import { Link } from "react-router-dom";

export default function Navbar({ onContactClick }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleContactClick = () => {
    onContactClick?.();
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="nav-logo">
        <Link to="/">ClicksNew</Link>
      </div>

      {/* Hamburger icon - mobile navigation */}
      <button
        className="hamburger"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      <div className={`rightside ${menuOpen ? "open" : ""}`}>
        <ul className="nav-links">

          {/* Contact */}
          <li>
            <button
              className="contact-button"
              onClick={handleContactClick}
            >
              Contact
            </button>
          </li>

          {/* About */}
          <li>
            <Link
              to="/about"
              onClick={() => setMenuOpen(false)}
            >
              About
            </Link>
          </li>

        </ul>
      </div>
    </nav>
  );
}
