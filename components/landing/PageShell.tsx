import type { ReactNode } from "react";
import LandingFooter from "./LandingFooter";
import TopBar from "./TopBar";
import { geist, spectral } from "./fonts";

/** A light wash: [x, y, width, height] in px on the 1440-wide frame. */
export type Wash = readonly [number, number, number, number];

/**
 * The ground every page shares: static grain, the pinned top bar and the
 * footer. Washes are radial lights placed where the frames put them.
 */
export default function PageShell({
  children,
  washes = [],
  footer = true,
}: {
  children: ReactNode;
  washes?: readonly Wash[];
  footer?: boolean;
}) {
  return (
    <div className={`landing lp-page lp-grain ${spectral.variable} ${geist.variable}`}>
      <TopBar variant="page" />
      {washes.map(([x, y, w, h]) => (
        <span
          key={`${x}-${y}`}
          className="lp-wash-at"
          aria-hidden="true"
          style={{ "--x": `${x}px`, "--y": `${y}px`, "--w": `${w}px`, "--h": `${h}px` } as React.CSSProperties}
        />
      ))}
      <main id="main">{children}</main>
      {footer ? <LandingFooter /> : null}
    </div>
  );
}
