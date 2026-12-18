import React from "react";
import "./WhyChooseUsSection.css";
import { Link } from "react-router-dom";

const STUDIO_PILLARS = [
  {
    id: "detail",
    title: "Attention to Detail",
    description:
      "Every glance, hand gesture, floral adornment, and quiet preparation is framed with deliberate care.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="12" cy="12" r="3.5" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    id: "storytelling",
    title: "Personal Storytelling",
    description:
      "Focused on genuine human expressions and family relationships rather than repetitive, staged poses.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M4 6.5h16v11H4z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M4 15l4.5-4.5 3.5 3.5 3-3 5 4"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: "cultural",
    title: "Cultural Understanding",
    description:
      "Respectful familiarity with the rhythm of regional Indian ceremonies so sacred rituals remain uninterrupted.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 3l2.6 5.4 5.9.8-4.2 4.1 1 5.9L12 16.4l-5.3 2.8 1-5.9L3.5 9.2l5.9-.8L12 3z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: "presentation",
    title: "Creative Presentation",
    description:
      "Cohesive visual sequencing and cinema-inspired tonal balance that honour the mood of your celebration.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect
          x="3"
          y="5"
          width="18"
          height="14"
          rx="2"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M9 5v14M15 5v14"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
    ),
  },
];

/**
 * Refined studio philosophy and approach section displaying only factual principles.
 */
export default function WhyChooseUsSection() {
  return (
    <section className="section-surface-dark" id="why-choose-us">
      <div className="section-container why-section">
        <div className="why-header-row reveal-item">
          <div className="section-header">
            <p className="section-label">The ClicksNew Approach</p>
            <h2>Crafted Around Presence, Culture &amp; Trust</h2>
            <p className="section-intro">
              ClicksNew approaches Indian celebrations with quiet observation,
              respect for every ritual, and patience for genuine emotion.
            </p>
          </div>

          <Link to="/about" className="why-about-link">
            Read About ClicksNew <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>

        <div className="why-pillars-grid">
          {STUDIO_PILLARS.map((pillar) => (
            <article className="why-pillar-card reveal-item" key={pillar.id}>
              <div className="why-pillar-icon">{pillar.icon}</div>
              <h3>{pillar.title}</h3>
              <p>{pillar.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
