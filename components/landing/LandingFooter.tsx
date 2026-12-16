import Image from "next/image";
import Link from "next/link";
import { footer } from "@/lib/content/landing";

/** 13 · Footer. */
export default function LandingFooter() {
  return (
    <footer className="lp-footer">
      <Image
        src="/landing/wordmark.svg"
        alt={footer.wordmark}
        width={92}
        height={61}
      />
      <nav aria-label="Footer">
        <ul>
          {footer.links.map(({ label, href }) => (
            <li key={href}>
              <Link className="lp-meta lp-quiet" href={href}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <p className="lp-meta lp-quiet">
        {footer.care[0]}
        <br />
        {footer.care[1]}
      </p>
    </footer>
  );
}
