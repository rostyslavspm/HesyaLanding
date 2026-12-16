"use client";

import EMark from "./EMark";
import { mark } from "@/lib/content/landing";
import { useDisclosure } from "@/hooks/useDisclosure";

/** 01b · Mark. The ē draws itself, then the address is disclosed. */
export default function Mark() {
  const ref = useDisclosure<HTMLElement>();

  return (
    <section ref={ref} className="lp-mark" data-bar="dimmed" aria-labelledby="mark-title">
      <EMark label={mark.label} />
      <h2 id="mark-title" className="lp-address lp-disclose">
        {mark.address}
      </h2>
    </section>
  );
}
