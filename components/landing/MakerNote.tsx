"use client";

import Link from "next/link";
import { maker } from "@/lib/content/landing";
import { useDisclosure } from "@/hooks/useDisclosure";

/** 11 · The maker's note, the one view that steps in from the margin. */
export default function MakerNote() {
  const ref = useDisclosure<HTMLElement>();

  return (
    <section ref={ref} className="lp-maker lp-wash lp-grain" aria-labelledby="maker-title">
      <h2 id="maker-title" className="lp-label lp-quiet lp-disclose">
        {maker.label}
      </h2>
      <p className="lp-body lp-quiet lp-disclose lp-group-2">{maker.note}</p>
      <p className="lp-meta lp-quiet lp-disclose lp-group-3">
        {maker.signature}
      </p>
      <p className="lp-meta lp-disclose lp-group-3">
        <Link className="lp-manifesto" href="/manifesto">
          {maker.link} <span aria-hidden="true">→</span>
        </Link>
      </p>
    </section>
  );
}
