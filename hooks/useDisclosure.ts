"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion/prefersReducedMotion";

/** How much of a view must be on screen before it discloses. */
const SHARE = 0.35;

/**
 * Discloses a view once per visit. The element gets data-disclose="waiting"
 * and then "shown"; app/landing.css does the rest.
 *
 * Without script, with Reduce Motion, or when the view is already on screen
 * at mount (deep link, restored scroll) it is never hidden.
 */
export function useDisclosure<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || prefersReducedMotion()) return;

    const { top, bottom } = element.getBoundingClientRect();
    if (top < window.innerHeight && bottom > 0) return;

    element.dataset.disclose = "waiting";
    const observer = new IntersectionObserver(
      ([entry]) => {
        // A view taller than the screen could never show 35% of itself.
        const needed =
          SHARE *
          Math.min(entry.boundingClientRect.height, window.innerHeight);
        if (!entry.isIntersecting || entry.intersectionRect.height < needed) {
          return;
        }
        element.dataset.disclose = "shown";
        observer.disconnect();
      },
      { threshold: Array.from({ length: 21 }, (_, step) => step / 20) }
    );
    observer.observe(element);

    return () => {
      observer.disconnect();
      delete element.dataset.disclose;
    };
  }, []);

  return ref;
}
