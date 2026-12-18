import type { Metadata } from "next";
import PageShell from "@/components/landing/PageShell";
import PageTitle from "@/components/landing/PageTitle";
import Silence from "@/components/landing/Silence";
import { manifesto } from "@/lib/content/manifesto";
import JsonLd, { createArticleJsonLd, createBreadcrumbs } from "../../components/JsonLd";

export const metadata: Metadata = {
  title: "Manifesto: On Attention, Agency, and Presence — Hesya",
  description:
    "Why Hesya exists and what it refuses to become. An essay on presence, digital agency, and restoring intention without guilt or control.",
  alternates: {
    canonical: "/manifesto",
  },
  openGraph: {
    title: "Manifesto: On Attention, Agency, and Presence — Hesya",
    description:
      "Why Hesya exists and what it refuses to become. An essay on presence, digital agency, and restoring intention.",
    url: "https://hesya.app/manifesto",
    siteName: "Hesya",
    type: "article",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Manifesto: Hesya",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Manifesto: On Attention, Agency, and Presence — Hesya",
    description:
      "Why Hesya exists and what it refuses to become. An essay on presence, digital agency, and restoring intention.",
    images: ["/opengraph-image"],
  },
};

const manifestoArticleJsonLd = createArticleJsonLd({
  headline: "Manifesto: On Attention, Agency, and Presence",
  description:
    "Why Hesya exists and what it refuses to become. An essay on presence, digital agency, and restoring intention without guilt or control.",
  url: "https://hesya.app/manifesto",
  datePublished: "2026-06-16",
  dateModified: "2026-06-16",
});

const manifestoBreadcrumbs = createBreadcrumbs([
  { name: "Home", path: "/" },
  { name: "Manifesto", path: "/manifesto" },
]);

export default function ManifestoPage() {
  return (
    <>
      <JsonLd data={[manifestoArticleJsonLd, manifestoBreadcrumbs]} />
      <PageShell washes={[[520, 96, 1100, 520], [-420, 1500, 1200, 700]]}>
        <article>
          <PageTitle label={manifesto.label} title={manifesto.title} intro={manifesto.intro} />
          <div className="lp-essay">
            {manifesto.essay.map((block, index) => {
              if (block.kind === "pull") {
                return (
                  <p key={index} className="lp-pull">
                    {block.text}
                  </p>
                );
              }
              if (block.kind === "label") {
                return (
                  <h2 key={index} className="lp-label lp-quiet">
                    {block.text}
                  </h2>
                );
              }
              const classes = [block.strong ? "lp-strong" : "", block.lines ? "lp-lines" : "", block.apart ? "lp-apart" : ""]
                .filter(Boolean)
                .join(" ");
              return (
                <p key={index} className={classes || undefined}>
                  {block.text}
                </p>
              );
            })}
          </div>
          <div className="lp-essay-last">
            <p className="lp-statement lp-closing">{manifesto.closing}</p>
            <p className="lp-meta lp-quiet">{manifesto.signature}</p>
          </div>
          <Silence />
        </article>
      </PageShell>
    </>
  );
}
