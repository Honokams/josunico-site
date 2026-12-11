
"use client";

import { useEffect, useRef } from "react";

export default function Reveal({
  children,
  direction = "up",
  delay = 0,
  duration = 900,
  distance = 35,
  once = true,
  className = "",
}) {
  const elementRef = useRef(null);

  useEffect(() => {
    const element = elementRef.current;

    if (!element) return;

    // Active les styles de révélation.
    element.classList.add("josunico-reveal-ready");

    // Respecte les préférences d'accessibilité.
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Affiche directement le contenu si les animations
    // ne sont pas prises en charge ou sont désactivées.
    if (
      !("IntersectionObserver" in window) ||
      reducedMotion
    ) {
      element.classList.add("josunico-reveal-visible");
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add("josunico-reveal-visible");

          if (once) {
            observer.unobserve(element);
          }
        } else if (!once) {
          element.classList.remove("josunico-reveal-visible");
        }
      },
      {
        threshold: 0.12,
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [once]);

  return (
    <div
      ref={elementRef}
      className={`
        josunico-reveal
        ${className}
      `}
      data-direction={direction}
      style={{
        "--reveal-delay": `${delay}ms`,
        "--reveal-duration": `${duration}ms`,
        "--reveal-distance": `${distance}px`,
      }}
    >
      {children}
    </div>
  );
}
