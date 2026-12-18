import { useEffect } from "react";

/**
 * Lightweight IntersectionObserver hook that reveals `.reveal-item` elements
 * inside `containerRef` using GPU-friendly opacity & transform transitions.
 */
export function useRevealOnScroll(containerRef, triggerKey = "") {
  useEffect(() => {
    const root = containerRef?.current;
    if (!root) return;

    const items = Array.from(root.querySelectorAll(".reveal-item"));
    if (items.length === 0) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.06,
        rootMargin: "0px 0px -24px 0px",
      }
    );

    items.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        el.classList.add("is-visible");
      } else {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, [containerRef, triggerKey]);
}
