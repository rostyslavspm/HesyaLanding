"use client";

import Image from "next/image";
import { everywhere } from "@/lib/content/landing";
import { useDisclosure } from "@/hooks/useDisclosure";

/** 08 · Everywhere. */
export default function Everywhere() {
  const ref = useDisclosure<HTMLElement>();

  return (
    <section ref={ref} className="lp-everywhere lp-wash lp-grain" aria-labelledby="everywhere-title">
      <p className="lp-label lp-quiet lp-disclose">{everywhere.label}</p>
      <h2 id="everywhere-title" className="lp-statement lp-disclose lp-group-2">
        {everywhere.statement}
      </h2>
      <p className="lp-body lp-quiet lp-disclose lp-group-3">
        {everywhere.benefit}
      </p>

      <ul className="lp-columns lp-panels">
        {everywhere.panels.map(({ image, title, line, alt }, index) => (
          <li
            key={image}
            className="lp-disclose lp-group-4"
            style={{ "--item": index } as React.CSSProperties}
          >
            <Image
              src={`/landing/screens/${image}.webp`}
              alt={alt}
              width={408}
              height={336}
              quality={82}
              sizes="(max-width: 899px) 90vw, 408px"
            />
            <p className="lp-body">{title}</p>
            <p className="lp-meta lp-quiet">{line}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
