"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { practice } from "@/lib/content/landing";
import { useDisclosure } from "@/hooks/useDisclosure";
import { useScrollFrame } from "@/hooks/useScrollFrame";
import { getLenisInstance } from "@/lib/motion/lenisStore";

/** Narrow or short screens read the four steps as a column (app/landing.css). */
const STACKED = "(max-width: 599px), (max-height: 599px)";

/**
 * 03–06 · The practice. The section pins while its four steps play. Scroll
 * picks the step and never scrubs: the screens cross-dissolve on their own
 * clock.
 */
export default function Practice() {
  const ref = useDisclosure<HTMLElement>();
  const anchors = useRef<(HTMLSpanElement | null)[]>([]);
  const [step, setStep] = useState(0);

  useScrollFrame(() => {
    const [first, second] = anchors.current;
    if (!first || !second || window.matchMedia(STACKED).matches) return;
    const length = second.offsetTop - first.offsetTop;
    // 2 px of slack: a hash or a click lands exactly on a boundary.
    const reached = Math.floor((2 - first.getBoundingClientRect().top) / length);
    setStep(Math.min(practice.steps.length - 1, Math.max(0, reached)));
  });

  const show = (index: number) => {
    const anchor = anchors.current[index];
    if (!anchor || window.matchMedia(STACKED).matches) return;
    const lenis = getLenisInstance();
    if (lenis) lenis.scrollTo(anchor, { immediate: true, force: true });
    else anchor.scrollIntoView();
  };

  return (
    <section
      ref={ref}
      id="practice"
      className="lp-practice"
      aria-labelledby="practice-title"
    >
      {practice.steps.map(({ id }, index) => (
        <span
          key={id}
          id={id}
          ref={(node) => {
            anchors.current[index] = node;
          }}
          className="lp-practice-anchor"
          style={{ "--index": index } as React.CSSProperties}
        />
      ))}

      <div className="lp-practice-stage lp-wash lp-grain">
        <h2 id="practice-title" className="lp-label lp-quiet lp-disclose">
          {practice.label}
        </h2>
        <ol>
          {practice.steps.map(({ id, time, name, line, alt }, index) => (
            <li key={id} data-current={index === step}>
              <h3 className="lp-step-name lp-disclose lp-group-2">
                <button
                  type="button"
                  aria-current={index === step ? "step" : undefined}
                  onClick={() => show(index)}
                  onFocus={() => show(index)}
                >
                  <span className="lp-step-time lp-label">{time}</span>{" "}
                  <span>{name}</span>
                </button>
              </h3>
              <p className="lp-step-line lp-body lp-quiet lp-disclose lp-group-2">
                {line}
              </p>
              <div className="lp-step-screens lp-disclose lp-group-3">
                <Image
                  className="lp-screen-mac"
                  src={`/landing/screens/mac-${id}.webp`}
                  alt={alt}
                  width={300}
                  height={364}
                  quality={82}
                />
                <Image
                  className="lp-screen-phone"
                  src={`/landing/screens/iphone-${id}.webp`}
                  alt={alt}
                  width={298}
                  height={648}
                  quality={82}
                />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
