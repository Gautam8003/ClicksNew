import React, { useEffect, useState } from "react";
import "./HeroSection.css";
import housewarming1 from "../assets/Housewarming/1.jpg";
import engagement2 from "../assets/Engagement/2.jpg";
import sixtyWedding2 from "../assets/60thwedding/2.jpg";
import birthday1 from "../assets/Birthday/1.jpg";
import getTogether1 from "../assets/Gettotogether/1.jpg";
import wedding1 from "../assets/Wedding/1.jpg";

const HERO_SLIDES = [
  {
    src: housewarming1,
    alt: "Indian family gathered around a sacred traditional ceremony photographed by ClicksNew",
    focalPoint: "65% 42%",
  },
  {
    src: engagement2,
    alt: "Indian couple exchanging engagement rings surrounded by joyful family",
    focalPoint: "center 24%",
  },
  {
    src: sixtyWedding2,
    alt: "60th wedding celebration surrounded by silk attire and brass temple lamps",
    focalPoint: "center 28%",
  },
  {
    src: birthday1,
    alt: "Lantern-lit evening milestone celebration in traditional attire",
    focalPoint: "center 25%",
  },
  {
    src: getTogether1,
    alt: "Smiling Indian family and friends reunion under evening festoon lights",
    focalPoint: "center 25%",
  },
  {
    src: wedding1,
    alt: "Traditional Indian wedding couple portrait by ClicksNew",
    focalPoint: "center 22%",
  },
];

const GMAIL_MAILTO =
  "mailto:saravanastudio7@gmail.com?subject=Photography%20Enquiry%20-%20ClicksNew";

/**
 * Full-screen luxury cinematic hero section with slow image movement,
 * subtle dark scrim, editorial headline, and direct phone & Gmail contact actions.
 */
export default function HeroSection({ onExploreClick, onContactClick }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return undefined;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="hero-section" id="hero">
      <div className="hero-media">
        {HERO_SLIDES.map((slide, index) => (
          <img
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            loading={index === 0 ? "eager" : "lazy"}
            fetchPriority={index === 0 ? "high" : "auto"}
            decoding="async"
            style={{ objectPosition: slide.focalPoint }}
            className={`hero-bg-image ${index === activeIndex ? "active" : ""}`}
          />
        ))}
        <div className="hero-overlay" />
      </div>

      <div className="hero-content">
        <p className="hero-kicker hero-stagger-1">
          ClicksNew &middot; Indian Photography Studio
        </p>
        <h1 className="hero-title hero-stagger-2">
          Every Moment Has a Story. We Make It Timeless.
        </h1>
        <p className="hero-subtitle hero-stagger-3">
          Capturing India&apos;s celebrations, traditions and unforgettable
          moments through the art of photography.
        </p>

        <div className="hero-actions hero-stagger-4">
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
            Contact Studio
          </button>
        </div>

        <div className="hero-direct-links hero-stagger-5">
          <a href="tel:+919943764202" className="hero-direct-link">
            <span className="hero-direct-label">Call</span>
            <span>+91 99437 64202</span>
          </a>
          <span className="hero-direct-sep" aria-hidden="true">
            &bull;
          </span>
          <a href={GMAIL_MAILTO} className="hero-direct-link">
            <span className="hero-direct-label">Email</span>
            <span>saravanastudio7@gmail.com</span>
          </a>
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
