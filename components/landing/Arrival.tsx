import AppStoreBadge from "./AppStoreBadge";
import { arrival } from "@/lib/content/landing";

/**
 * 01 · Arrival. The sequence is plain CSS with delays, so it runs without
 * waiting for script or for the photograph.
 */
export default function Arrival() {
  const [first, second] = arrival.monument;

  return (
    <section className="lp-arrival" data-bar="photo" aria-labelledby="arrival-title">
      <h1 id="arrival-title" className="lp-monument">
        <span className="lp-arrive lp-arrive-1">{first}</span>{" "}
        <span className="lp-arrive lp-arrive-2">{second}</span>
      </h1>
      <p className="lp-body lp-arrival-benefit lp-arrive lp-arrive-3">
        {arrival.benefit}
      </p>
      <div className="lp-arrival-actions lp-arrive lp-arrive-3">
        <AppStoreBadge />
        <AppStoreBadge store="mac" />
        <p className="lp-label lp-quiet">{arrival.note}</p>
      </div>
    </section>
  );
}
