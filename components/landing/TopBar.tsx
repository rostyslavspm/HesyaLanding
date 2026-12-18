"use client";

import Image from "next/image";
import { useState, useSyncExternalStore } from "react";
import { topBar } from "@/lib/content/landing";
import DownloadPanel from "./DownloadPanel";
import { useScrollFrame } from "@/hooks/useScrollFrame";
import { RECEDE_AT } from "./recede";

const SECTIONS = ["practice", "questions"] as const;
type SectionId = (typeof SECTIONS)[number];

/** "Wednesday · 17:33", the visitor's own clock. */
function readClock() {
  const now = new Date();
  const day = now.toLocaleDateString("en-US", { weekday: "long" });
  const time = now.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  });
  return `${day} · ${time}`;
}

function subscribeClock(onChange: () => void) {
  let timer: number;
  const tick = () => {
    onChange();
    // Wake on the next minute boundary.
    timer = window.setTimeout(tick, 60_000 - (Date.now() % 60_000));
  };
  tick();
  return () => window.clearTimeout(timer);
}

/**
 * Pinned and transparent. It never hides or fades while scrolling; page
 * content passes under it and only its tone changes with what is behind.
 */
export default function TopBar({ variant = "landing" }: { variant?: "landing" | "page" }) {
  const onPage = variant === "page";
  const clock = useSyncExternalStore(subscribeClock, readClock, () => "");
  const [tone, setTone] = useState<"photo" | "dimmed" | "ground">("photo");
  const [atArrival, setAtArrival] = useState(true);
  const [current, setCurrent] = useState<SectionId | null>(null);

  useScrollFrame(() => {
    const probe =
      parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue(
          "--bar-height"
        )
      ) / 2;
    const covers = (element: Element | null, y: number) => {
      if (!element) return false;
      const { top, bottom } = element.getBoundingClientRect();
      return top <= y && bottom > y;
    };

    const behind = Array.from(document.querySelectorAll("[data-bar]")).find(
      (element) => covers(element, probe)
    );
    setTone((behind?.getAttribute("data-bar") as typeof tone) ?? "ground");
    if (onPage) return;
    setAtArrival(window.scrollY <= window.innerHeight * RECEDE_AT);
    setCurrent(
      SECTIONS.find((id) =>
        covers(document.getElementById(id), window.innerHeight / 2)
      ) ?? null
    );
  });

  return (
    <header
      className="lp-bar"
      data-tone={tone}
      data-arrival={onPage ? false : atArrival}
      data-variant={variant}
    >
      <nav aria-label="Primary">
        <a
          className={onPage ? "lp-wordmark" : "lp-wordmark lp-arrive lp-arrive-bar"}
          href={onPage ? "/" : "#main"}
          aria-label={onPage ? topBar.homePage : topBar.home}
        >
          <Image src="/landing/wordmark.svg" alt="" width={92} height={61} />
        </a>
        <p className={onPage ? "lp-clock lp-label" : "lp-clock lp-label lp-arrive lp-arrive-bar-late"}>
          <time>{clock}</time>
        </p>
        <div className={onPage ? "lp-links" : "lp-links lp-arrive lp-arrive-bar-late"}>
          <ul>
            {SECTIONS.map((id) => (
              <li key={id}>
                <a
                  className="lp-link lp-label"
                  href={onPage ? `/#${id}` : `#${id}`}
                  aria-current={current === id ? "location" : undefined}
                >
                  {topBar[id]}
                </a>
              </li>
            ))}
          </ul>
          <DownloadPanel />
        </div>
      </nav>
    </header>
  );
}
