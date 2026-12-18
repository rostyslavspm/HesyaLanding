import type { Metadata } from "next";
import PageShell from "@/components/landing/PageShell";
import PageTitle from "@/components/landing/PageTitle";
import { support } from "@/lib/content/support";
import JsonLd, { createFaqJsonLd, createBreadcrumbs } from "../../components/JsonLd";

export const metadata: Metadata = {
  title: "Support & FAQ — Hesya",
  description:
    "Get help with Hesya. Frequently asked questions about focus sessions, Screen Time drift cues, privacy, widgets, and troubleshooting.",
  alternates: {
    canonical: "/support",
  },
  openGraph: {
    title: "Support & FAQ — Hesya",
    description:
      "Get help with Hesya. Frequently asked questions about focus sessions, Screen Time drift cues, privacy, widgets, and troubleshooting.",
    url: "https://hesya.app/support",
    siteName: "Hesya",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Support & FAQ — Hesya",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Support & FAQ — Hesya",
    description:
      "Get help with Hesya. Frequently asked questions about focus sessions, Screen Time drift cues, privacy, widgets, and troubleshooting.",
    images: ["/opengraph-image"],
  },
};

const allFaqs = support.groups.flatMap((group) => group.items);

const faqJsonLd = createFaqJsonLd(allFaqs);
const supportBreadcrumbs = createBreadcrumbs([
  { name: "Home", path: "/" },
  { name: "Support & FAQ", path: "/support" },
]);

export default function SupportPage() {
  return (
    <>
      <JsonLd data={[faqJsonLd, supportBreadcrumbs]} />
      <PageShell
        washes={[
          [620, 642, 1100, 520],
          [-380, 1542, 1100, 520],
          [620, 2442, 1100, 520],
          [620, 3174, 1100, 520],
          [520, 96, 1100, 520],
        ]}
      >
        <PageTitle label={support.label} title={support.title} intro={support.intro} />

        <div className="lp-faq">
          {support.groups.map((group) => (
            <section key={group.label} aria-labelledby={`faq-${group.label}`}>
              <h2 id={`faq-${group.label}`} className="lp-label lp-quiet">
                {group.label}
              </h2>
              <div className="lp-faqcols">
                {group.items.map(({ question, answer }) => (
                  <div key={question} className="lp-faqitem">
                    <h3 className="lp-body">{question}</h3>
                    <p className="lp-meta lp-quiet">{answer}</p>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

        <section className="lp-help" aria-labelledby="help-title">
          <p className="lp-label lp-quiet">{support.help.label}</p>
          <h2 id="help-title" className="lp-statement">
            {support.help.title}
          </h2>
          <p className="lp-words-quiet">{support.help.text}</p>
          <a className="lp-label lp-arrow" href={support.help.mailto}>
            {support.help.link} <span aria-hidden="true">→</span>
          </a>
        </section>
      </PageShell>
    </>
  );
}
