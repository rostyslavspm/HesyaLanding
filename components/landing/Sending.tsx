"use client";

import Image from "next/image";
import AppStoreBadge from "./AppStoreBadge";
import { sending } from "@/lib/content/landing";
import { useDisclosure } from "@/hooks/useDisclosure";

/** 12 · Sending. */
export default function Sending() {
  const ref = useDisclosure<HTMLElement>();
  const [first, second] = sending.monument;

  return (
    <section
      ref={ref}
      className="lp-sending"
      data-bar="photo"
      aria-labelledby="sending-title"
    >
      <div className="lp-sending-place lp-disclose-place" aria-hidden="true">
        <div>
          <Image
            src="/landing/spruce.webp"
            alt=""
            fill
            quality={82}
            sizes="(max-aspect-ratio: 3/2) 180vh, 120vw"
          />
        </div>
      </div>

      <h2 id="sending-title" className="lp-monument lp-disclose">
        <span>{first}</span> <span>{second}</span>
      </h2>
      <p className="lp-words lp-write lp-group-2">{sending.words}</p>
      <p className="lp-meta lp-quiet lp-disclose lp-group-3">{sending.note}</p>
      <div className="lp-sending-actions lp-disclose lp-group-3">
        <AppStoreBadge />
        <p className="lp-label lp-quiet">{sending.mac}</p>
      </div>
    </section>
  );
}
