import React from "react";
import "./StorytellingSection.css";
import { EMOTIONAL_STORIES } from "../data/portfolioData";

/**
 * Photography-led emotional storytelling highlighting family bonds and traditions.
 */
export default function StorytellingSection() {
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
        {EMOTIONAL_STORIES.map((story) => (
          <article className="story-row" key={story.id}>
            <div className="story-image-wrap">
              <img src={story.image} alt={story.title} />
            </div>
            <div className="story-content">
              <p className="story-occasion">{story.occasion}</p>
              <h3>{story.title}</h3>
              <p>{story.caption}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
