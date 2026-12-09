"use client";

import { useEffect } from "react";

/**
 * Fades `.scroll-reveal` elements up as they scroll into view. Only elements entirely below the
 * fold when the page hydrates are hidden first; anything already on screen (and every element
 * without JS) is never faded, so nothing visible sits at partial opacity.
 * Elements inside a `[data-reveal-together]` container reveal as one, as soon as any of them
 * comes into view (e.g. a project row's stacked image and text on phones).
 */
export function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const pending = [...document.querySelectorAll<HTMLElement>(".scroll-reveal")].filter(
      (element) => element.getBoundingClientRect().top > window.innerHeight,
    );
    if (!pending.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const group = entry.target.closest("[data-reveal-together]");
          const targets = group ? group.querySelectorAll(".reveal-pending") : [entry.target];
          for (const target of targets) {
            target.classList.add("is-revealed");
            observer.unobserve(target);
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );

    for (const element of pending) {
      element.classList.add("reveal-pending");
      observer.observe(element);
    }
    return () => observer.disconnect();
  }, []);

  return null;
}
