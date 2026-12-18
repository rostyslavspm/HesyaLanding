import Image from "next/image";
import Link from "next/link";
import PageShell from "@/components/landing/PageShell";
import { lost } from "@/lib/content/landing";

export default function NotFound() {
  return (
    <PageShell footer={false}>
      <section className="lp-lost" data-bar="photo" aria-labelledby="lost-title">
        <div className="lp-sending-place" aria-hidden="true">
          <div>
            <Image
              src="/landing/spruce.webp"
              alt=""
              fill
              preload
              quality={82}
              sizes="(max-aspect-ratio: 3/2) 180vh, 120vw"
            />
          </div>
        </div>
        <p className="lp-label lp-quiet">{lost.label}</p>
        <h1 id="lost-title" className="lp-monument">
          {lost.title}
        </h1>
        <p className="lp-words">{lost.words}</p>
        <Link className="lp-label lp-arrow" href="/">
          {lost.home} <span aria-hidden="true">→</span>
        </Link>
      </section>
    </PageShell>
  );
}
