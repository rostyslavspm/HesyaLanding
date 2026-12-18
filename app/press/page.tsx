import type { Metadata } from "next";
import AppStoreBadge from "@/components/landing/AppStoreBadge";
import PageShell from "@/components/landing/PageShell";
import PageTitle from "@/components/landing/PageTitle";
import { press } from "@/lib/content/press";

const TITLE = "Press — Hesya";

/** Not in the footer and not in the sitemap: it is for people who were sent here. */
export const metadata: Metadata = {
  title: TITLE,
  description: press.intro,
  alternates: { canonical: "/press" },
  robots: { index: false, follow: false },
};

export default function PressPage() {
  return (
    <PageShell
      washes={[
        [520, 96, 1100, 520],
        [-380, 558, 1180, 520],
      ]}
    >
      <PageTitle label={press.label} title={press.title} intro={press.intro} />

      <section className="lp-press-section" aria-labelledby="assets-title">
        <h2 id="assets-title" className="lp-label lp-quiet">
          {press.assets.label}
        </h2>
        <ul className="lp-assets">
          {press.assets.items.map(({ name, detail, file }) => (
            <li key={file}>
              <span className="lp-assets-name">{name}</span>
              <span className="lp-meta lp-quiet">{detail}</span>
              <a
                className="lp-meta lp-arrow"
                href={`/press/${file}`}
                download
                aria-label={`${press.assets.download}: ${name}, ${detail}`}
              >
                {press.assets.download} <span aria-hidden="true">→</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="lp-press-section" aria-labelledby="find-title">
        <h2 id="find-title" className="lp-label lp-quiet">
          {press.find.label}
        </h2>
        <div className="lp-press-badges">
          <AppStoreBadge />
          <AppStoreBadge store="mac" />
        </div>
      </section>

      <section className="lp-press-section" aria-labelledby="contact-title">
        <h2 id="contact-title" className="lp-label lp-quiet">
          {press.contact.label}
        </h2>
        <a className="lp-assets-name lp-inline-link" href={`mailto:${press.contact.email}`}>
          {press.contact.email}
        </a>
        <p className="lp-meta lp-quiet">{press.contact.text}</p>
      </section>
    </PageShell>
  );
}
