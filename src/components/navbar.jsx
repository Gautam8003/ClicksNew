import React, { useEffect, useRef, useState } from "react";
import "./navbar.css";
import { Link, useLocation } from "react-router-dom";

/**
 * Transparent primary navigation bar that fades out when the cursor is inactive
 * and navigates to Home when clicking ClicksNew.
 */
export default function Navbar({ onContactClick }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isIdle, setIsIdle] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [overHero, setOverHero] = useState(true);
  const idleTimerRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const updateSurfaceState = () => {
      const onHome = location.pathname === "/";
      const heroThreshold = window.innerHeight * 0.65;
      setOverHero(onHome && window.scrollY < heroThreshold);
    };

    updateSurfaceState();

    const resetIdleTimer = () => {
      setIsIdle(false);
      if (idleTimerRef.current) {
        clearTimeout(idleTimerRef.current);
      }
      idleTimerRef.current = setTimeout(() => {
        setIsIdle(true);
      }, 2400);
    };

    const handleScroll = () => {
      updateSurfaceState();
      resetIdleTimer();
    };

    resetIdleTimer();
    window.addEventListener("mousemove", resetIdleTimer, { passive: true });
    window.addEventListener("mousedown", resetIdleTimer, { passive: true });
    window.addEventListener("touchstart", resetIdleTimer, { passive: true });
    window.addEventListener("keydown", resetIdleTimer);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", updateSurfaceState, { passive: true });

    return () => {
      if (idleTimerRef.current) {
        clearTimeout(idleTimerRef.current);
      }
      window.removeEventListener("mousemove", resetIdleTimer);
      window.removeEventListener("mousedown", resetIdleTimer);
      window.removeEventListener("touchstart", resetIdleTimer);
      window.removeEventListener("keydown", resetIdleTimer);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updateSurfaceState);
    };
  }, [location.pathname]);

  const isHidden = isIdle && !isHovered && !menuOpen;

  const handleLogoClick = () => {
    setMenuOpen(false);
    if (location.pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleContactClick = () => {
    setMenuOpen(false);
    onContactClick?.();
  };

  return (
    <header
      className={`navbar-wrapper ${overHero ? "over-hero" : "over-light"} ${
        isHidden ? "nav-hidden" : "nav-visible"
      }`}
      onMouseEnter={() => {
        setIsHovered(true);
        setIsIdle(false);
      }}
      onMouseLeave={() => setIsHovered(false)}
    >
      <nav className="navbar" aria-label="Primary navigation">
        <div className="nav-logo">
          <Link to="/" onClick={handleLogoClick}>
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
              <Link
                to="/about"
                className="about-button"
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
