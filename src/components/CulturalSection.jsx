import React, { useState } from "react";
import "./CulturalSection.css";
import { CULTURAL_REGIONS } from "../data/portfolioData";

/**
 * Showcases distinctive Indian state and regional celebration traditions.
 */
export default function CulturalSection() {
  const [activeRegionId, setActiveRegionId] = useState(CULTURAL_REGIONS[0].id);

  const activeRegion =
    CULTURAL_REGIONS.find((region) => region.id === activeRegionId) ||
    CULTURAL_REGIONS[0];

  return (
    <section className="section-surface-dark" id="cultural">
      <div className="section-container cultural-section">
        <div className="section-header reveal-item">
          <p className="section-label">Indian Cultural Heritage</p>
          <h2>Every State Carries Its Own Rituals &amp; Heritage</h2>
          <p className="section-intro">
            From South Indian temple vows and Manjal Neerattu Vizha to Punjabi,
            Bengali, Gujarati, and Maharashtrian celebrations — each tradition
            is documented with cultural care.
          </p>
        </div>

        <div
          className="cultural-tabs reveal-item"
          role="tablist"
          aria-label="Indian regions"
        >
          {CULTURAL_REGIONS.map((region) => (
            <button
              key={region.id}
              type="button"
              role="tab"
              aria-selected={activeRegion.id === region.id}
              className={`cultural-tab ${
                activeRegion.id === region.id ? "active" : ""
              }`}
              onClick={() => setActiveRegionId(region.id)}
            >
              {region.name}
            </button>
          ))}
        </div>

        <div className="cultural-states-grid">
          {activeRegion.states.map((item) => (
            <article className="cultural-state-item" key={item.state}>
              <div className="cultural-state-img">
                <img
                  src={item.image}
                  alt={item.alt || `${item.state} cultural photography`}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: item.focalPoint || "center" }}
                />
              </div>
              <div className="cultural-state-body">
                <h3>{item.state}</h3>
                <p>{item.traditions}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
