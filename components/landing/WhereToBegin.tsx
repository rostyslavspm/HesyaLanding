"use client";

import { whereToBegin } from "@/lib/content/landing";
import { useDisclosure } from "@/hooks/useDisclosure";

/** 02 · Where to begin. */
export default function WhereToBegin() {
  const ref = useDisclosure<HTMLElement>();
  const [first, second] = whereToBegin.statement;

  return (
    <section ref={ref} className="lp-where lp-wash lp-grain" aria-labelledby="where-title">
      <p className="lp-label lp-quiet lp-disclose">{whereToBegin.label}</p>
      <h2 id="where-title" className="lp-statement lp-disclose lp-group-2">
        <span>{first}</span> <span>{second}</span>
      </h2>
      <p className="lp-body lp-quiet lp-disclose lp-group-3">
        {whereToBegin.benefit}
      </p>
    </section>
  );
}
