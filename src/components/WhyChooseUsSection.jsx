import React from "react";
import "./WhyChooseUsSection.css";
import { Link } from "react-router-dom";
import { useMedia } from "../context/useMedia.js";

/**
 * Authentic introduction to the photographer, approach, and behind-the-scenes work.
 */
export default function WhyChooseUsSection() {
  const { getSlot } = useMedia();
  const btsMedia = getSlot("why-bts");

  return (
    <section className="section-container why-section" id="why-choose-us">
      <div className="why-layout">
        <div className="why-text">
          <p className="section-label">About the Photographer &amp; Approach</p>
          <h2>Why Families Trust ClicksNew With Their Celebrations</h2>
          <p className="why-lead">
            ClicksNew approaches Indian celebrations with quiet observation,
            respect for every ritual, and patience for genuine human emotion.
          </p>

          <ul className="why-points">
            <li>
              <strong>Cultural Sensitivity:</strong> Understanding the pacing
              and significance of regional ceremonies across Indian states so
              sacred moments are never interrupted.
            </li>
            <li>
              <strong>Unobtrusive Documentary Style:</strong> Focusing on real
              expressions, family interactions, and natural light rather than
              forced staging.
            </li>
            <li>
              <strong>Thoughtful Visual Narrative:</strong> From preparation and
              behind-the-scenes details to final blessings, every frame connects
              into one honest story.
            </li>
          </ul>

          <Link to="/about" className="why-about-link">
            Read More About ClicksNew
          </Link>
        </div>

        <div className="why-media">
          <img
            src={btsMedia.url || btsMedia.fallbackUrl}
            alt={btsMedia.title || "Behind the scenes photography perspective by ClicksNew"}
            onError={(e) => {
              if (btsMedia.fallbackUrl && e.currentTarget.src !== btsMedia.fallbackUrl) {
                e.currentTarget.src = btsMedia.fallbackUrl;
              }
            }}
          />
          <p className="why-caption">
            {btsMedia.title ||
              "Behind the lens: observant framing built around people and place."}
          </p>
        </div>
      </div>
    </section>
  );
}
