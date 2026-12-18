import React from "react";
import "./StorytellingSection.css";
import { EMOTIONAL_STORIES } from "../data/portfolioData";

/**
 * Cinematic image-and-text storytelling section highlighting emotions,
 * family connections, cultural traditions, celebrations, and meaningful details.
 */
export default function StorytellingSection() {
  return (
    <section className="section-surface-ivory" id="stories">
      <div className="section-container storytelling-section">
        <div className="section-header reveal-item">
          <p className="section-label">Emotional Storytelling</p>
          <h2>More Than Photographs. Memories That Stay Forever.</h2>
          <p className="section-intro">
            Every celebration holds unscripted emotions, deep family
            connections, sacred cultural traditions, shared celebrations, and
            meaningful details worth keeping intact for generations.
          </p>
        </div>

        <div className="stories-list">
          {EMOTIONAL_STORIES.map((story, index) => (
            <article
              className={`story-row reveal-item ${
                index % 2 === 1 ? "story-row-reverse" : ""
              }`}
              key={story.id}
            >
              <div className="story-image-wrap">
                <img
                  src={story.image}
                  alt={story.alt || story.title}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: story.focalPoint || "center" }}
                />
              </div>
              <div className="story-content">
                <p className="story-pillar">{story.pillar}</p>
                <h3>{story.title}</h3>
                <p className="story-occasion">{story.occasion}</p>
                <p className="story-copy">{story.caption}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
