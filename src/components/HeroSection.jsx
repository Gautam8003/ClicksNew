import React, { useEffect, useState } from "react";
import "./HeroSection.css";

const HERO_SLIDES = [
  {
    src: `${import.meta.env.BASE_URL}photos/Wedding.jpg`,
    alt: "Traditional Indian wedding photography by ClicksNew",
  },
  {
    src: `${import.meta.env.BASE_URL}photos/birthday.jpg`,
    alt: "Warm Indian birthday celebration photography",
  },
  {
    src: `${import.meta.env.BASE_URL}photos/maternity.jpg`,
    alt: "Traditional baby shower and Valaikappu photography",
  },
  {
    src: `${import.meta.env.BASE_URL}photos/wedding.png`,
    alt: "Sacred Indian cultural rituals and ceremony moments",
  },
  {
    src: `${import.meta.env.BASE_URL}photos/travel.jpg`,
    alt: "Heritage celebrations and family portraits across India",
  },
];

/**
 * Cinematic hero section with an auto-advancing photography slideshow.
 */
export default function HeroSection({ onExploreClick, onContactClick }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hero-section" id="hero">
      <div className="hero-media">
        {HERO_SLIDES.map((slide, index) => (
          <img
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            className={`hero-bg-image ${index === activeIndex ? "active" : ""}`}
          />
        ))}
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

      <div className="hero-dots" role="tablist" aria-label="Hero slideshow">
        {HERO_SLIDES.map((slide, index) => (
          <button
            key={slide.src}
            type="button"
            role="tab"
            aria-selected={index === activeIndex}
            aria-label={`Show slide ${index + 1}`}
            className={`hero-dot ${index === activeIndex ? "active" : ""}`}
            onClick={() => setActiveIndex(index)}
          />
        ))}
      </div>
    </section>
  );
}
