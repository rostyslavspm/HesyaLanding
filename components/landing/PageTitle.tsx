import type { ReactNode } from "react";

/** The head of a page: label, the one h1, and a quiet line under it. */
export default function PageTitle({
  label,
  title,
  intro,
  children,
}: {
  label: string;
  title: string;
  intro?: string;
  children?: ReactNode;
}) {
  return (
    <header className="lp-pagehead">
      <p className="lp-label lp-quiet">{label}</p>
      <h1 className="lp-statement">{title}</h1>
      {intro ? <p className="lp-words-quiet">{intro}</p> : null}
      {children}
    </header>
  );
}
