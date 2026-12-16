"use client";

import Image from "next/image";
import { useDisclosure } from "@/hooks/useDisclosure";

/** 06b · Silence. No words: the place fades in from the ground and into it. */
export default function Silence() {
  const ref = useDisclosure<HTMLDivElement>();

  return (
    <div ref={ref} className="lp-silence" data-bar="photo" aria-hidden="true">
      <div className="lp-silence-photo lp-disclose-place">
        <Image
          src="/landing/ferns.webp"
          alt=""
          fill
          quality={82}
          sizes="(max-aspect-ratio: 3/2) 150vh, 100vw"
        />
      </div>
    </div>
  );
}
