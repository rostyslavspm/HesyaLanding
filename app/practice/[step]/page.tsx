import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageShell from "@/components/landing/PageShell";
import Sending from "@/components/landing/Sending";
import { practiceIndex, stepById, steps } from "@/lib/content/practiceSteps";
import JsonLd, { createBreadcrumbs } from "../../../components/JsonLd";

type Props = { params: Promise<{ step: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return steps.map(({ id }) => ({ step: id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const step = stepById((await params).step);
  if (!step) return {};
  const title = `${step.name} · ${step.time}, the practice — Hesya`;
  const url = `https://hesya.app/practice/${step.id}`;
  return {
    title,
    description: step.page.intro,
    alternates: { canonical: `/practice/${step.id}` },
    openGraph: {
      title,
      description: step.page.intro,
      url,
      siteName: "Hesya",
      type: "website",
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: step.page.intro,
      images: ["/opengraph-image"],
    },
  };
}

export default async function PracticeStepPage({ params }: Props) {
  const step = stepById((await params).step);
  if (!step) notFound();
  const { page } = step;
  const next = stepById(page.next.id)!;

  const breadcrumbs = createBreadcrumbs([
    { name: "Home", path: "/" },
    { name: practiceIndex.label, path: "/practice" },
    { name: step.name, path: `/practice/${step.id}` },
  ]);

  return (
    <>
      <JsonLd data={[breadcrumbs]} />
      <PageShell
        washes={[
          [-380, 940, 1180, 520],
          [734, 153, 835, 594],
        ]}
      >
        <section className="lp-stephero" aria-labelledby="step-title">
          <div className="lp-stephero-text">
            <p className="lp-label lp-quiet">
              {step.time} · {step.name}
            </p>
            <h1 id="step-title" className="lp-statement">
              {page.title}
            </h1>
            <p className="lp-body lp-quiet">{page.intro}</p>
          </div>
          <div className="lp-stephero-screens">
            <Image
              className="lp-screen-mac"
              src={`/landing/screens/mac-${step.id}.webp`}
              alt=""
              width={300}
              height={364}
              quality={82}
              preload
            />
            <Image
              className="lp-screen-phone"
              src={`/landing/screens/iphone-${step.id}.webp`}
              alt=""
              width={298}
              height={648}
              quality={82}
              preload
            />
          </div>
        </section>

        <section className="lp-stepsection" aria-labelledby="how-title">
          <h2 id="how-title" className="lp-label lp-quiet">
            How it works
          </h2>
          <div className="lp-columns">
            {page.how.map(({ title, text }) => (
              <div key={title}>
                <h3 className="lp-colhead">{title}</h3>
                <p className="lp-meta lp-quiet">{text}</p>
              </div>
            ))}
          </div>
          {page.note ? <p className="lp-meta lp-quiet lp-stepnote">{page.note}</p> : null}
        </section>

        <section className="lp-stepsection" aria-labelledby="why-title">
          <h2 id="why-title" className="lp-label lp-quiet">
            Why it helps
          </h2>
          <blockquote className="lp-body">{page.why}</blockquote>
          <Link className="lp-meta lp-arrow" href={`/practice#${step.id}`}>
            {page.whyLink} <span aria-hidden="true">→</span>
          </Link>
        </section>

        <section className="lp-stepsection" aria-labelledby="next-title">
          <h2 id="next-title" className="lp-label lp-quiet">
            {page.next.label}
          </h2>
          <Link className="lp-address lp-nextlink" href={`/practice/${next.id}`}>
            <span className="lp-label lp-quiet">{page.next.time}</span>
            <span>{page.next.name}</span>
            <span aria-hidden="true">→</span>
          </Link>
        </section>

        <Sending />
      </PageShell>
    </>
  );
}
