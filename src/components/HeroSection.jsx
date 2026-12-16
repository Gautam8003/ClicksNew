import React from "react";
import "./HeroSection.css";

/**
 * Cinematic hero section introducing ClicksNew with portfolio and contact CTAs.
 */
export default function HeroSection({ onExploreClick, onContactClick }) {
  return (
    <section className="hero-section" id="hero">
      <div className="hero-media">
        <img
          src={`${import.meta.env.BASE_URL}photos/Wedding.jpg`}
          alt="Traditional Indian celebration photography by ClicksNew"
          className="hero-bg-image"
        />
        <div className="hero-overlay" />
      </div>

      <div className="hero-content">
        <p className="hero-kicker">ClicksNew • Indian Photography Portfolio</p>
        <h1 className="hero-title">
          Capturing the Soul, Traditions &amp; Emotion of Indian Celebrations
        </h1>
        <p className="hero-subtitle">
          From sacred regional weddings and coming-of-age ceremonies to intimate
          family milestones across India — preserved with authenticity and warmth.
        </p>

        <div className="hero-actions">
          <button
            type="button"
            className="hero-btn hero-btn-primary"
            onClick={onExploreClick}
          >
            Explore Portfolio
          </button>
          <button
            type="button"
            className="hero-btn hero-btn-secondary"
            onClick={onContactClick}
          >
            Contact
          </button>
        </div>
      </div>
    </section>
  );
}
