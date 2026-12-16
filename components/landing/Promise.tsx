"use client";

import Image from "next/image";
import { promise } from "@/lib/content/landing";
import { useDisclosure } from "@/hooks/useDisclosure";

/** 09 · The promise. The beam is a still image; its edges fade into the ground. */
export default function ThePromise() {
  const ref = useDisclosure<HTMLElement>();
  const [first, second] = promise.monument;

  return (
    <section ref={ref} className="lp-promise" aria-labelledby="promise-title">
      <div className="lp-beam lp-disclose-place" aria-hidden="true">
        <Image
          src="/landing/beam.webp"
          alt=""
          width={990}
          height={557}
          quality={82}
          sizes="(max-width: 599px) 100vw, 990px"
        />
      </div>

      <p className="lp-label lp-quiet lp-disclose">{promise.label}</p>
      <h2 id="promise-title" className="lp-monument lp-disclose lp-group-2">
        <span>{first}</span> <span>{second}</span>
      </h2>

      <ul className="lp-columns lp-points">
        {promise.points.map(({ title, line }, index) => (
          <li
            key={title}
            className="lp-disclose lp-group-3"
            style={{ "--item": index } as React.CSSProperties}
          >
            <p className="lp-body">{title}</p>
            <p className="lp-meta lp-quiet">{line}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
