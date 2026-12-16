import React, { useState } from "react";
import "./CulturalSection.css";
import { REGIONAL_GROUPS } from "../data/portfolioData";
import { useMedia } from "../context/useMedia.js";

/**
 * Showcases distinctive Indian state and regional celebration traditions.
 */
export default function CulturalSection() {
  const { getSectionSlots } = useMedia();
  const [activeRegionId, setActiveRegionId] = useState(REGIONAL_GROUPS[0].id);

  const regionalSlots = getSectionSlots("regional");
  const activeStates = regionalSlots.filter(
    (item) => item.region === activeRegionId
  );

  return (
    <section className="section-container cultural-section" id="cultural">
      <div className="section-header">
        <p className="section-label">Indian Cultural Photography</p>
        <h2>Every State Carries Its Own Rituals &amp; Heritage</h2>
        <p className="section-intro">
          From South Indian temple vows and Manjal Neerattu Vizha to Punjabi,
          Bengali, Gujarati, and Maharashtrian celebrations — each tradition is
          documented with cultural accuracy.
        </p>
      </div>

      <div className="cultural-tabs" role="tablist" aria-label="Indian regions">
        {REGIONAL_GROUPS.map((region) => (
          <button
            key={region.id}
            type="button"
            role="tab"
            aria-selected={activeRegionId === region.id}
            className={`cultural-tab ${
              activeRegionId === region.id ? "active" : ""
            }`}
            onClick={() => setActiveRegionId(region.id)}
          >
            {region.name}
          </button>
        ))}
      </div>

      <div className="cultural-states-grid">
        {activeStates.map((item) => (
          <article className="cultural-state-item" key={item.id}>
            <div className="cultural-state-img">
              <img
                src={item.url || item.fallbackUrl}
                alt={`${item.title} cultural photography`}
                onError={(e) => {
                  if (item.fallbackUrl && e.currentTarget.src !== item.fallbackUrl) {
                    e.currentTarget.src = item.fallbackUrl;
                  }
                }}
              />
            </div>
            <div className="cultural-state-body">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
