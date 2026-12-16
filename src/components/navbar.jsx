import React, { useState } from "react";
import "./navbar.css";
import { Link } from "react-router-dom";

/**
 * Primary navigation bar with ClicksNew branding, About route, and Contact trigger.
 */
export default function Navbar({ onContactClick }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleContactClick = () => {
    setMenuOpen(false);
    onContactClick?.();
  };

  return (
    <header className="navbar-wrapper">
      <nav className="navbar" aria-label="Primary navigation">
        <div className="nav-logo">
          <Link to="/" onClick={() => setMenuOpen(false)}>
            ClicksNew
          </Link>
        </div>

        <button
          type="button"
          className="nav-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <div className={`rightside ${menuOpen ? "open" : ""}`}>
          <ul className="nav-links">
            <li>
              <Link to="/about" onClick={() => setMenuOpen(false)}>
                About
              </Link>
            </li>
            <li>
              <button
                type="button"
                className="contact-button"
                onClick={handleContactClick}
              >
                Contact
              </button>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
