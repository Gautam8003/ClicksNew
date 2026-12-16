import React, { useState } from "react";
import "./home.css";
import HeroSection from "../components/HeroSection.jsx";
import CategoriesSection from "../components/CategoriesSection.jsx";
import Photogrid from "../components/photogrid.jsx";
import CulturalSection from "../components/CulturalSection.jsx";
import StorytellingSection from "../components/StorytellingSection.jsx";
import WhyChooseUsSection from "../components/WhyChooseUsSection.jsx";
import ContactSection from "../components/ContactSection.jsx";

/**
 * Main portfolio homepage structured into the core sections between Navbar and Footer.
 */
export default function Home({ onContactClick }) {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const scrollToSection = (sectionId) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSelectCategory = (categoryId) => {
    setSelectedCategory(categoryId);
    scrollToSection("gallery");
  };

  return (
    <main className="home-container">
      {/* 2. Hero Section */}
      <HeroSection
        onExploreClick={() => scrollToSection("gallery")}
        onContactClick={onContactClick}
      />

      {/* 3. Featured Photography Categories */}
      <CategoriesSection onSelectCategory={handleSelectCategory} />

      {/* 4. Interactive Photography Gallery */}
      <Photogrid
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      {/* 5. Indian Cultural Photography */}
      <CulturalSection />

      {/* 6. Emotional Storytelling */}
      <StorytellingSection />

      {/* 7. About the Photographer / Why Choose Us */}
      <WhyChooseUsSection />

      {/* 8. Contact Section */}
      <ContactSection />
    </main>
  );
}
