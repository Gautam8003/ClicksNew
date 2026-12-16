import React from "react";
import "./about.css";
import { Link } from "react-router-dom";
import { useMedia } from "../context/useMedia.js";

/**
 * About ClicksNew page preserving the /about route with authentic studio context.
 */
export default function About({ onContactClick }) {
  const { getSlot } = useMedia();
  const aboutPortrait = getSlot("about-portrait");

  return (
    <main className="aboutcontainer">
      <section className="about-hero">
        <p className="about-label">About ClicksNew</p>
        <h1>How We Started</h1>
        <p className="about-lead">
          ClicksNew began with a simple commitment: to photograph Indian
          celebrations the way families actually experience them — filled with
          affection, sacred traditions, and fleeting everyday emotion.
        </p>
      </section>

      {aboutPortrait.url && aboutPortrait.status === "published" && (
        <div className="about-portrait-wrap">
          <img
            src={aboutPortrait.url}
            alt={aboutPortrait.title || "ClicksNew Photographer"}
          />
        </div>
      )}

      <section className="about-details">
        <div className="about-card">
          <h2>Our Approach</h2>
          <p>
            From Tamil Manjal Neerattu Vizha and Kerala Valaikappu to North,
            East, and West Indian wedding and family customs, we take time to
            understand each ceremony so moments unfold naturally in front of the
            lens.
          </p>
        </div>

        <div className="about-actions">
          <Link to="/" className="about-btn-secondary">
            Back to Portfolio
          </Link>
          <button
            type="button"
            className="about-btn-primary"
            onClick={onContactClick}
          >
            Contact ClicksNew
          </button>
        </div>
      </section>
    </main>
  );
}
