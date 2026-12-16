import React from "react";
import "./StorytellingSection.css";
import { useMedia } from "../context/useMedia.js";

/**
 * Photography-led emotional storytelling highlighting family bonds and traditions.
 */
export default function StorytellingSection() {
  const { getSectionSlots } = useMedia();
  const stories = getSectionSlots("storytelling");

  return (
    <section className="section-container storytelling-section" id="stories">
      <div className="section-header">
        <p className="section-label">Emotional Storytelling</p>
        <h2>Moments That Hold Meaning Beyond the Frame</h2>
        <p className="section-intro">
          Every celebration carries quiet glances, shared blessings, and
          unscripted joy between generations.
        </p>
      </div>

      <div className="stories-list">
        {stories.map((story) => (
          <article className="story-row" key={story.id}>
            <div className="story-image-wrap">
              <img
                src={story.url || story.fallbackUrl}
                alt={story.title}
                onError={(e) => {
                  if (story.fallbackUrl && e.currentTarget.src !== story.fallbackUrl) {
                    e.currentTarget.src = story.fallbackUrl;
                  }
                }}
              />
            </div>
            <div className="story-content">
              <p className="story-occasion">{story.category}</p>
              <h3>{story.title}</h3>
              <p>{story.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
