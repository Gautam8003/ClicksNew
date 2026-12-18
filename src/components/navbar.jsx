import React, { useEffect, useState } from "react";
import "./navbar.css";
import { Link, useLocation, useNavigate } from "react-router-dom";

/**
 * Minimal transparent navigation bar over the hero that transitions
 * smoothly into a subtle dark translucent surface on scroll.
 */
export default function Navbar({ onContactClick }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [overHero, setOverHero] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const updateSurfaceState = () => {
      const onHome = location.pathname === "/";
      const heroThreshold = Math.max(120, window.innerHeight * 0.14);
      setOverHero(onHome && window.scrollY < heroThreshold);
    };

    updateSurfaceState();
    window.addEventListener("scroll", updateSurfaceState, { passive: true });
    window.addEventListener("resize", updateSurfaceState, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateSurfaceState);
      window.removeEventListener("resize", updateSurfaceState);
    };
  }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  const handleHomeClick = () => {
    setMenuOpen(false);
    if (location.pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleGalleryClick = (e) => {
    e.preventDefault();
    setMenuOpen(false);

    if (location.pathname === "/") {
      const target = document.getElementById("gallery");
      target?.scrollIntoView({ behavior: "smooth" });
      return;
    }

    navigate("/");
    window.setTimeout(() => {
      document.getElementById("gallery")?.scrollIntoView({ behavior: "smooth" });
    }, 120);
  };

  const handleContactClick = () => {
    setMenuOpen(false);
    onContactClick?.();
  };

  return (
    <header className={`navbar-wrapper ${overHero ? "over-hero" : "scrolled-dark"}`}>
      <nav className="navbar" aria-label="Primary navigation">
        <div className="nav-logo">
          <Link to="/" onClick={handleHomeClick}>
            ClicksNew
          </Link>
        </div>

        <button
          type="button"
          className="nav-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-nav-menu"
        >
          <span aria-hidden="true">{menuOpen ? "✕" : "☰"}</span>
        </button>

        <div id="primary-nav-menu" className={`rightside ${menuOpen ? "open" : ""}`}>
          <ul className="nav-links">
            <li>
              <Link
                to="/"
                className={`nav-link ${location.pathname === "/" ? "active" : ""}`}
                onClick={handleHomeClick}
              >
                Home
              </Link>
            </li>
            <li>
              <a
                href="#gallery"
                className="nav-link"
                onClick={handleGalleryClick}
              >
                Gallery
              </a>
            </li>
            <li>
              <Link
                to="/about"
                className={`nav-link ${location.pathname === "/about" ? "active" : ""}`}
                onClick={() => setMenuOpen(false)}
              >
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
