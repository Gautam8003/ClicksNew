import React, { useEffect, useRef, useState } from "react";
import "./home.css";
import HeroSection from "../components/HeroSection.jsx";
import CategoriesSection from "../components/CategoriesSection.jsx";
import Photogrid from "../components/photogrid.jsx";
import CulturalSection from "../components/CulturalSection.jsx";
import StorytellingSection from "../components/StorytellingSection.jsx";
import WhyChooseUsSection from "../components/WhyChooseUsSection.jsx";
import ContactSection from "../components/ContactSection.jsx";
import { useRevealOnScroll } from "../utils/useRevealOnScroll.js";

/**
 * Main ClicksNew luxury portfolio homepage with smooth native scrolling
 * and lightweight IntersectionObserver section reveals.
 */
export default function Home({ onContactClick }) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const containerRef = useRef(null);

  useEffect(() => {
    document.title =
      "ClicksNew — Luxury Indian Celebration & Wedding Photography";
  }, []);

  useRevealOnScroll(containerRef, selectedCategory);

  const scrollToSection = (sectionId) => {
    const target = document.getElementById(sectionId);
    target?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSelectCategory = (categoryId) => {
    setSelectedCategory(categoryId);
    scrollToSection("gallery");
  };

  return (
    <main className="home-container" ref={containerRef}>
      <HeroSection
        onExploreClick={() => scrollToSection("gallery")}
        onContactClick={onContactClick}
      />

      <CategoriesSection onSelectCategory={handleSelectCategory} />

      <Photogrid
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      <CulturalSection />

      <StorytellingSection />

      <WhyChooseUsSection />

      <ContactSection onContactClick={onContactClick} />
    </main>
  );
}
