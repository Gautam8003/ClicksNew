import React, { useState } from "react";
import "./photogrid.css";
import { GALLERY_CATEGORIES, REGIONS } from "../data/portfolioData";
import { useMedia } from "../context/useMedia.js";

/**
 * Interactive Photography Gallery supporting category filtering, regional filtering,
 * and full-screen lightbox inspection backed by centrally managed media records.
 */
export default function Photogrid({
  selectedCategory = "all",
  onCategoryChange,
}) {
  const { gallery } = useMedia();
  const [selectedRegion, setSelectedRegion] = useState("all");
  const [activePhotoIndex, setActivePhotoIndex] = useState(null);

  const filteredPhotos = gallery.filter((photo) => {
    const matchesCategory =
      selectedCategory === "all" ||
      (selectedCategory === "other"
        ? ["engagement", "naming", "anniversary", "housewarming", "family-events"].includes(
            photo.category
          )
        : photo.category === selectedCategory);
    const matchesRegion =
      selectedRegion === "all" || photo.region === selectedRegion;
    return matchesCategory && matchesRegion;
  });

  const activePhoto =
    activePhotoIndex !== null ? filteredPhotos[activePhotoIndex] : null;

  const showPrevPhoto = (e) => {
    e.stopPropagation();
    if (filteredPhotos.length === 0) return;
    setActivePhotoIndex((prev) =>
      prev === 0 ? filteredPhotos.length - 1 : prev - 1
    );
  };

  const showNextPhoto = (e) => {
    e.stopPropagation();
    if (filteredPhotos.length === 0) return;
    setActivePhotoIndex((prev) =>
      prev === filteredPhotos.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section className="section-container photo-grid-container" id="gallery">
      <div className="section-header">
        <p className="section-label">Interactive Photography Gallery</p>
        <h2>Curated Collections by Occasion &amp; Region</h2>
        <p className="section-intro">
          Filter by celebration type or Indian region, and select any photograph
          to view it in full screen.
        </p>
      </div>

      <div className="gallery-filters">
        <div className="filter-group" role="group" aria-label="Filter by category">
          {GALLERY_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              className={`filter-btn ${
                selectedCategory === category.id ? "active" : ""
              }`}
              onClick={() => {
                onCategoryChange?.(category.id);
                setActivePhotoIndex(null);
              }}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="filter-group" role="group" aria-label="Filter by Indian region">
          {REGIONS.map((region) => (
            <button
              key={region.id}
              type="button"
              className={`filter-btn region-btn ${
                selectedRegion === region.id ? "active" : ""
              }`}
              onClick={() => {
                setSelectedRegion(region.id);
                setActivePhotoIndex(null);
              }}
            >
              {region.label}
            </button>
          ))}
        </div>
      </div>

      {filteredPhotos.length === 0 ? (
        <p className="gallery-empty">
          No photographs match this combination yet. Try another category or region.
        </p>
      ) : (
        <div className="photo-grid">
          {filteredPhotos.map((photo, index) => (
            <button
              type="button"
              className="photo-item"
              key={photo.id}
              onClick={() => setActivePhotoIndex(index)}
            >
              <img
                src={photo.src || photo.fallbackSrc}
                alt={photo.title}
                onError={(e) => {
                  if (photo.fallbackSrc && e.currentTarget.src !== photo.fallbackSrc) {
                    e.currentTarget.src = photo.fallbackSrc;
                  }
                }}
              />
              <div className="photo-overlay">
                <span className="photo-meta">{photo.state}</span>
                <strong className="photo-title">{photo.title}</strong>
              </div>
            </button>
          ))}
        </div>
      )}

      {activePhoto && (
        <div
          className="lightbox-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setActivePhotoIndex(null)}
        >
          <div
            className="lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="lightbox-close"
              onClick={() => setActivePhotoIndex(null)}
              aria-label="Close full-screen view"
            >
              ✕
            </button>
            <img
              src={activePhoto.src || activePhoto.fallbackSrc}
              alt={activePhoto.title}
            />
            <div className="lightbox-caption">
              <h3>{activePhoto.title}</h3>
              <p>
                {activePhoto.state}
                {activePhoto.description ? ` — ${activePhoto.description}` : ""}
              </p>
            </div>
            {filteredPhotos.length > 1 && (
              <div className="lightbox-nav">
                <button type="button" onClick={showPrevPhoto}>
                  Previous
                </button>
                <button type="button" onClick={showNextPhoto}>
                  Next
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
