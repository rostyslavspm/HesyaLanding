"use client";

import Image from "next/image";
import { useRef } from "react";
import { useScrollFrame } from "@/hooks/useScrollFrame";
import { RECEDE_AT } from "./recede";

/**
 * The Arrival photograph: one sticky layer behind the Arrival and the Mark.
 * Past 45% of the viewport it dims, on its own clock — scroll only picks the
 * state, it never drives the motion.
 */
export default function Place({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useScrollFrame(() => {
    if (!ref.current) return;
    ref.current.dataset.receded = String(
      window.scrollY > window.innerHeight * RECEDE_AT
    );
  });

  return (
    <div ref={ref} className="lp-place">
      <div className="lp-place-layer" aria-hidden="true">
        <div className="lp-place-photo">
          <Image
            src="/landing/forest.webp"
            alt=""
            fill
            preload
            quality={82}
            sizes="(max-aspect-ratio: 16/9) 178vh, 111vw"
          />
        </div>
        <div className="lp-place-dim" />
        <div className="lp-place-join" />
        <div className="lp-place-exit" />
      </div>
      {children}
    </div>
  );
}
