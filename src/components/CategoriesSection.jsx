import React from "react";
import "./CategoriesSection.css";
import { FEATURED_CATEGORIES } from "../data/portfolioData";

/**
 * Featured photography categories for Indian celebrations and occasions.
 */
export default function CategoriesSection({ onSelectCategory }) {
  return (
    <section className="section-container categories-section" id="categories">
      <div className="section-header">
        <p className="section-label">Featured Photography Categories</p>
        <h2>Celebrations We Document Across India</h2>
        <p className="section-intro">
          Dedicated visual storytelling for weddings, puberty ceremonies, baby
          showers, birthdays, engagements, naming ceremonies, anniversaries,
          housewarmings, and family traditions.
        </p>
      </div>

      <div className="categories-grid">
        {FEATURED_CATEGORIES.map((category) => (
          <article className="category-item" key={category.id}>
            <div className="category-image-wrap">
              <img src={category.image} alt={category.title} />
            </div>
            <div className="category-body">
              <h3>{category.title}</h3>
              <p>{category.subtitle}</p>
              <button
                type="button"
                className="category-link-btn"
                onClick={() => onSelectCategory?.(category.id)}
              >
                View Collection
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
