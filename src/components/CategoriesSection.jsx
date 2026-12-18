import React from "react";
import "./CategoriesSection.css";
import { FEATURED_CATEGORIES } from "../data/portfolioData";

/**
 * Featured luxury photography category cards prioritizing Weddings,
 * Pre-wedding, Birthdays, and Traditional Functions.
 */
export default function CategoriesSection({ onSelectCategory }) {
  return (
    <section className="section-surface-dark" id="categories">
      <div className="section-container categories-section">
        <div className="section-header reveal-item">
          <p className="section-label">Featured Collections</p>
          <h2>Celebrations We Document Across India</h2>
          <p className="section-intro">
            Select a collection to explore weddings, pre-wedding stories,
            birthdays, and traditional Indian functions in the gallery.
          </p>
        </div>

        <div className="categories-grid">
          {FEATURED_CATEGORIES.map((category, index) => (
            <button
              type="button"
              className={`category-card reveal-item ${index === 0 || index === 3 ? "category-card-featured" : ""}`}
              key={category.id}
              onClick={() => onSelectCategory?.(category.id)}
              aria-label={`Explore ${category.title} collection in the gallery`}
            >
              <div className="category-image-wrap">
                <img
                  src={category.image}
                  alt={category.alt}
                  width={category.width}
                  height={category.height}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: category.focalPoint }}
                />
                <div className="category-scrim" />
              </div>

              <div className="category-overlay-content">
                <span className="category-eyebrow">{category.eyebrow}</span>
                <h3>{category.title}</h3>
                <p>{category.subtitle}</p>
                <span className="category-cta">
                  View Collection <span aria-hidden="true">&rarr;</span>
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
