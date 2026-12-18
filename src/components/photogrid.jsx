import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import "./photogrid.css";
import {
  GALLERY_CATEGORIES,
  PORTFOLIO_PHOTOS,
  REGIONS,
} from "../data/portfolioData";

/**
 * Hybrid Editorial Masonry + Sequential Event Stream Gallery.
 * Selecting a specific event renders its photos in strict chronological stream order (01, 02, 03...)
 * and preserves that exact sequence inside the full-screen lightbox viewer.
 */
export default function Photogrid({
  selectedCategory = "all",
  onCategoryChange,
}) {
  const [selectedRegion, setSelectedRegion] = useState("all");
  const [activePhotoIndex, setActivePhotoIndex] = useState(null);
  const closeBtnRef = useRef(null);
  const lastTriggerRef = useRef(null);
  const touchStartXRef = useRef(null);

  const isEventStream = selectedCategory !== "all";
  const activeCategoryLabel =
    GALLERY_CATEGORIES.find((c) => c.id === selectedCategory)?.label ||
    selectedCategory;

  const filteredPhotos = useMemo(() => {
    const matches = PORTFOLIO_PHOTOS.filter((photo) => {
      const matchesCategory =
        selectedCategory === "all" ||
        photo.category === selectedCategory ||
        photo.secondaryCategories?.includes(selectedCategory);

      const matchesRegion =
        selectedRegion === "all" || photo.region === selectedRegion;

      return matchesCategory && matchesRegion;
    });

    if (!isEventStream) return matches;

    // Maintain exact stream order: primary photos of this event first (1 -> 2 -> 3...),
    // followed by related secondary photos in order.
    return [...matches].sort((a, b) => {
      const aPrimary = a.category === selectedCategory ? 0 : 1;
      const bPrimary = b.category === selectedCategory ? 0 : 1;
      if (aPrimary !== bPrimary) return aPrimary - bPrimary;
      return (a.eventOrder ?? 99) - (b.eventOrder ?? 99);
    });
  }, [selectedCategory, selectedRegion, isEventStream]);

  const activePhoto =
    activePhotoIndex !== null ? filteredPhotos[activePhotoIndex] ?? null : null;

  const closeLightbox = useCallback(() => {
    setActivePhotoIndex(null);
    window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  }, []);

  const showPrevPhoto = useCallback(() => {
    if (filteredPhotos.length <= 1) return;
    setActivePhotoIndex((prev) =>
      prev === null ? 0 : prev === 0 ? filteredPhotos.length - 1 : prev - 1
    );
  }, [filteredPhotos.length]);

  const showNextPhoto = useCallback(() => {
    if (filteredPhotos.length <= 1) return;
    setActivePhotoIndex((prev) =>
      prev === null ? 0 : prev === filteredPhotos.length - 1 ? 0 : prev + 1
    );
  }, [filteredPhotos.length]);

  useEffect(() => {
    if (!activePhoto) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        showPrevPhoto();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        showNextPhoto();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activePhoto, closeLightbox, showPrevPhoto, showNextPhoto]);

  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches?.[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches?.[0]?.clientX;
    if (typeof endX !== "number") return;
    const delta = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(delta) < 42) return;
    if (delta > 0) showPrevPhoto();
    else showNextPhoto();
  };

  const handleOpenPhoto = (index, event) => {
    lastTriggerRef.current = event.currentTarget;
    setActivePhotoIndex(index);
  };

  const handleSelectCategory = (categoryId) => {
    onCategoryChange?.(categoryId);
    setSelectedRegion("all");
    setActivePhotoIndex(null);
  };

  return (
    <section className="section-surface-ivory" id="gallery">
      <div className="section-container photo-grid-container">
        <div className="section-header reveal-item">
          <p className="section-label">Editorial Gallery</p>
          <h2>Curated Stories by Celebration &amp; Region</h2>
          <p className="section-intro">
            Browse the editorial masonry across all celebrations, or select an
            event below to experience its full chronological photo stream.
          </p>
        </div>

        <div className="gallery-filters">
          <div
            className="filter-group"
            role="group"
            aria-label="Filter gallery by celebration event"
          >
            {GALLERY_CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                aria-pressed={selectedCategory === category.id}
                className={`filter-btn ${
                  selectedCategory === category.id ? "active" : ""
                }`}
                onClick={() => handleSelectCategory(category.id)}
              >
                {category.label}
              </button>
            ))}
          </div>

          <div
            className="filter-group region-filter-group"
            role="group"
            aria-label="Filter gallery by Indian region"
          >
            {REGIONS.map((region) => (
              <button
                key={region.id}
                type="button"
                aria-pressed={selectedRegion === region.id}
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

        {isEventStream && filteredPhotos.length > 0 && (
          <div className="event-stream-bar">
            <div className="event-stream-heading">
              <span className="event-stream-kicker">Event Stream</span>
              <h3>
                {activeCategoryLabel} &middot;{" "}
                <span>
                  {filteredPhotos.length}{" "}
                  {filteredPhotos.length === 1 ? "Moment" : "Moments"} in
                  Sequence
                </span>
              </h3>
            </div>
            <button
              type="button"
              className="event-stream-reset"
              onClick={() => handleSelectCategory("all")}
            >
              View All Celebrations
            </button>
          </div>
        )}

        {filteredPhotos.length === 0 ? (
          <div className="gallery-empty">
            <p>
              No photographs match this combination yet. Try viewing all regions
              for this celebration.
            </p>
            <button
              type="button"
              className="filter-btn active"
              onClick={() => {
                onCategoryChange?.("all");
                setSelectedRegion("all");
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div
            className={
              isEventStream ? "event-stream-grid" : "masonry-editorial-grid"
            }
          >
            {filteredPhotos.map((photo, index) => (
              <button
                type="button"
                className={
                  isEventStream
                    ? "masonry-card stream-card"
                    : `masonry-card masonry-${photo.layout || "portrait"}`
                }
                style={{ "--stagger-index": index }}
                key={`${photo.id}-${selectedCategory}-${selectedRegion}`}
                onClick={(e) => handleOpenPhoto(index, e)}
                aria-label={`View ${photo.title} in full screen`}
              >
                {isEventStream && (
                  <span className="stream-index-badge">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                )}
                <img
                  src={photo.src}
                  alt={photo.alt || photo.title}
                  width={photo.width}
                  height={photo.height}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: photo.focalPoint || "center" }}
                />
                <div className="masonry-overlay">
                  <span className="masonry-meta">
                    {photo.state} &middot;{" "}
                    {photo.eventLabel ||
                      GALLERY_CATEGORIES.find((c) => c.id === photo.category)
                        ?.label ||
                      photo.category}
                  </span>
                  <strong className="masonry-title">{photo.title}</strong>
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
            aria-label={`${activePhoto.title} full-screen viewer`}
            onClick={closeLightbox}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="lightbox-shell"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="lightbox-topbar">
                <span className="lightbox-counter">
                  {activePhoto.eventLabel || activeCategoryLabel} &middot;{" "}
                  {activePhotoIndex + 1} / {filteredPhotos.length}
                </span>
                <button
                  ref={closeBtnRef}
                  type="button"
                  className="lightbox-close"
                  onClick={closeLightbox}
                  aria-label="Close full-screen viewer"
                >
                  <span aria-hidden="true">✕</span>
                </button>
              </div>

              <div className="lightbox-stage">
                {filteredPhotos.length > 1 && (
                  <button
                    type="button"
                    className="lightbox-arrow lightbox-arrow-prev"
                    onClick={showPrevPhoto}
                    aria-label="Previous photograph"
                  >
                    <span aria-hidden="true">&#8592;</span>
                  </button>
                )}

                <figure className="lightbox-figure">
                  <img
                    src={activePhoto.src}
                    alt={activePhoto.alt || activePhoto.title}
                  />
                </figure>

                {filteredPhotos.length > 1 && (
                  <button
                    type="button"
                    className="lightbox-arrow lightbox-arrow-next"
                    onClick={showNextPhoto}
                    aria-label="Next photograph"
                  >
                    <span aria-hidden="true">&#8594;</span>
                  </button>
                )}
              </div>

              <div className="lightbox-caption">
                <div className="lightbox-caption-text">
                  <span className="lightbox-state">
                    {activePhoto.eventLabel || activeCategoryLabel} &middot;{" "}
                    {activePhoto.state}
                  </span>
                  <h3>{activePhoto.title}</h3>
                  <p>{activePhoto.caption}</p>
                </div>

                {filteredPhotos.length > 1 && (
                  <div className="lightbox-mobile-nav">
                    <button
                      type="button"
                      onClick={showPrevPhoto}
                      aria-label="Previous photograph"
                    >
                      &#8592; Previous
                    </button>
                    <button
                      type="button"
                      onClick={showNextPhoto}
                      aria-label="Next photograph"
                    >
                      Next &#8594;
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
