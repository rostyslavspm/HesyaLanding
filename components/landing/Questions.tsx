"use client";

import { questions } from "@/lib/content/landing";
import { useDisclosure } from "@/hooks/useDisclosure";

/** 10 · Questions. Every answer is open. */
export default function Questions() {
  const ref = useDisclosure<HTMLElement>();

  return (
    <section
      ref={ref}
      id="questions"
      className="lp-questions lp-wash lp-grain"
      aria-labelledby="questions-title"
    >
      <p className="lp-label lp-quiet lp-disclose">{questions.label}</p>
      <h2 id="questions-title" className="lp-statement lp-disclose lp-group-2">
        {questions.statement}
      </h2>

      <div className="lp-answers">
        {questions.items.map(({ question, answer }, index) => (
          <div
            key={question}
            className="lp-disclose lp-group-3"
            style={{ "--item": index } as React.CSSProperties}
          >
            <h3 className="lp-body">{question}</h3>
            <p className="lp-meta lp-quiet">{answer}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
