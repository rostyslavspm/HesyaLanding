import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/landing/PageShell";
import PageTitle from "@/components/landing/PageTitle";
import { practiceIndex, steps } from "@/lib/content/practiceSteps";
import JsonLd, { createBreadcrumbs } from "../../components/JsonLd";

const TITLE = "The practice, and the research behind it — Hesya";

export const metadata: Metadata = {
  title: TITLE,
  description: practiceIndex.intro,
  alternates: { canonical: "/practice" },
  openGraph: {
    title: TITLE,
    description: practiceIndex.intro,
    url: "https://hesya.app/practice",
    siteName: "Hesya",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: TITLE }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: practiceIndex.intro,
    images: ["/opengraph-image"],
  },
};

const breadcrumbs = createBreadcrumbs([
  { name: "Home", path: "/" },
  { name: "The practice", path: "/practice" },
]);

export default function PracticePage() {
  return (
    <>
      <JsonLd data={[breadcrumbs]} />
      <PageShell
        washes={[
          [520, 96, 1100, 520],
          [620, 558, 1180, 560],
          [-380, 1274, 1180, 560],
          [620, 1990, 1180, 560],
          [-380, 2706, 1180, 560],
        ]}
      >
        <PageTitle
          label={practiceIndex.label}
          title={practiceIndex.title}
          intro={practiceIndex.intro}
        />

        {steps.map((step) => (
          <section key={step.id} id={step.id} className="lp-block" aria-labelledby={`${step.id}-title`}>
            <p className="lp-blockname">
              <span className="lp-label lp-quiet">{step.time}</span>
              <span>{step.name}</span>
            </p>
            <h2 id={`${step.id}-title`} className="lp-statement">
              {step.title}
            </h2>

            <div className="lp-columns">
              {[
                [practiceIndex.columns[0], step.research],
                [practiceIndex.columns[1], step.applies],
                [practiceIndex.columns[2], step.limits],
              ].map(([heading, text]) => (
                <div key={heading}>
                  <h3 className="lp-colhead">{heading}</h3>
                  <p className="lp-meta lp-quiet">{text}</p>
                </div>
              ))}
            </div>

            <p className="lp-meta lp-quiet lp-sources">
              {practiceIndex.sources}{" "}
              {step.sources.map((source, index) => (
                <span key={source.href}>
                  {index > 0 ? "; " : ""}
                  <a className="lp-inline-link" href={source.href} rel="noopener noreferrer" target="_blank">
                    {source.cite}
                  </a>
                </span>
              ))}
            </p>

            <Link className="lp-meta lp-arrow lp-blocklink" href={`/practice/${step.id}`}>
              {step.name} {practiceIndex.linkSuffix} <span aria-hidden="true">→</span>
            </Link>
          </section>
        ))}
      </PageShell>
    </>
  );
}
