"use client";

import { useEffect, useEffectEvent } from "react";

/**
 * Runs `read` once on mount, then at most once per frame while the page
 * scrolls or resizes. Lenis scrolls the window itself, so native scroll
 * events are enough.
 */
export function useScrollFrame(read: () => void) {
  const onFrame = useEffectEvent(read);

  useEffect(() => {
    let frame = 0;
    const run = () => {
      frame = 0;
      onFrame();
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(run);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);
}
