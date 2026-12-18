"use client";

import { journal } from "@/lib/content/landing";
import { useDisclosure } from "@/hooks/useDisclosure";

/** 07 · Journal. */
export default function Journal() {
  const ref = useDisclosure<HTMLElement>();
  const { today, ahead } = journal;

  return (
    <section ref={ref} className="lp-journal lp-wash lp-grain" aria-labelledby="journal-title">
      <p className="lp-label lp-quiet lp-disclose">{journal.label}</p>
      <h2 id="journal-title" className="lp-statement lp-disclose lp-group-2">
        {journal.statement}
      </h2>
      <p className="lp-body lp-quiet lp-disclose lp-group-3">
        {journal.benefit}
      </p>

      <ul className="lp-week">
        {journal.week.map(({ day, date, state }, index) => (
          <li
            key={date}
            className="lp-day lp-disclose lp-group-4"
            data-state={state}
            style={{ "--item": index } as React.CSSProperties}
          >
            <span className="lp-day-name">{day}</span>{" "}
            <span className="lp-day-date">{date}</span>
          </li>
        ))}
      </ul>

      <div className="lp-entries">
        <div>
          <p className="lp-label lp-quiet lp-disclose lp-group-4">
            {today.label}
          </p>
          <p className="lp-entry-meta lp-quiet lp-disclose lp-group-4">
            {today.meta}
          </p>
          <p className="lp-entry-words lp-write lp-group-4">{today.words}</p>
          <p className="lp-entry-words lp-quiet lp-write lp-group-5">
            {today.note}
          </p>
        </div>
        <div>
          <p className="lp-label lp-quiet lp-disclose lp-group-4">
            {ahead.label}
          </p>
          <p className="lp-entry-meta lp-quiet lp-disclose lp-group-4">
            {ahead.meta}
          </p>
          <p className="lp-entry-words lp-quiet lp-write lp-group-4">
            {ahead.words}
          </p>
        </div>
      </div>
    </section>
  );
}
