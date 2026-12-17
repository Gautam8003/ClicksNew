import React, { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./home.css";
import HeroSection from "../components/HeroSection.jsx";
import CategoriesSection from "../components/CategoriesSection.jsx";
import Photogrid from "../components/photogrid.jsx";
import CulturalSection from "../components/CulturalSection.jsx";
import StorytellingSection from "../components/StorytellingSection.jsx";
import WhyChooseUsSection from "../components/WhyChooseUsSection.jsx";
import ContactSection from "../components/ContactSection.jsx";

gsap.registerPlugin(ScrollTrigger);

/**
 * Main portfolio homepage with GSAP ScrollTrigger pinned + scrubbed crossfade transitions
 * between full-screen sections.
 */
export default function Home({ onContactClick }) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const containerRef = useRef(null);

  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    ScrollTrigger.config({ ignoreMobileResize: true });

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const sections = gsap.utils.toArray(".scroll-page-section", container);

      sections.forEach((section, index) => {
        const isFirst = index === 0;
        const isLast = index === sections.length - 1;
        const inner = section.querySelector(".scroll-page-inner");

        section.style.zIndex = String(index + 1);

        // Incoming fade & subtle rise on inner wrapper (no property conflict with outgoing pin)
        if (!isFirst && inner) {
          gsap.fromTo(
            inner,
            { opacity: 0, y: 28 },
            {
              opacity: 1,
              y: 0,
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top bottom",
                end: "top 18%",
                scrub: 0.65,
                invalidateOnRefresh: true,
              },
            }
          );
        }

        // Outgoing section pins at its bottom and dissolves 1 -> 0 while next section covers it
        if (!isLast) {
          gsap.fromTo(
            section,
            { opacity: 1, scale: 1 },
            {
              opacity: 0,
              scale: 0.985,
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "bottom bottom",
                end: () => `+=${window.innerHeight}`,
                pin: true,
                pinSpacing: false,
                anticipatePin: 1,
                scrub: 0.65,
                invalidateOnRefresh: true,
                onUpdate: (self) => {
                  section.style.pointerEvents =
                    self.progress > 0.85 ? "none" : "auto";
                },
              },
            }
          );
        }
      });

      let refreshRaf = null;
      const resizeObserver = new ResizeObserver(() => {
        if (refreshRaf !== null) return;
        refreshRaf = window.requestAnimationFrame(() => {
          refreshRaf = null;
          ScrollTrigger.refresh();
        });
      });
      resizeObserver.observe(container);

      return () => {
        if (refreshRaf !== null) {
          window.cancelAnimationFrame(refreshRaf);
        }
        resizeObserver.disconnect();
      };
    });

    return () => {
      mm.revert();
    };
  }, []);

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
    <main className="home-container" ref={containerRef}>
      {/* 2. Hero Section */}
      <div className="scroll-page-section scroll-page-hero">
        <div className="scroll-page-inner">
          <HeroSection
            onExploreClick={() => scrollToSection("gallery")}
            onContactClick={onContactClick}
          />
        </div>
      </div>

      {/* 3. Featured Photography Categories */}
      <div className="scroll-page-section">
        <div className="scroll-page-inner">
          <CategoriesSection onSelectCategory={handleSelectCategory} />
        </div>
      </div>

      {/* 4. Interactive Photography Gallery */}
      <div className="scroll-page-section">
        <div className="scroll-page-inner">
          <Photogrid
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />
        </div>
      </div>

      {/* 5. Indian Cultural Photography */}
      <div className="scroll-page-section">
        <div className="scroll-page-inner">
          <CulturalSection />
        </div>
      </div>

      {/* 6. Emotional Storytelling */}
      <div className="scroll-page-section">
        <div className="scroll-page-inner">
          <StorytellingSection />
        </div>
      </div>

      {/* 7. About the Photographer / Why Choose Us */}
      <div className="scroll-page-section">
        <div className="scroll-page-inner">
          <WhyChooseUsSection />
        </div>
      </div>

      {/* 8. Contact Section */}
      <div className="scroll-page-section">
        <div className="scroll-page-inner">
          <ContactSection />
        </div>
      </div>
    </main>
  );
}
