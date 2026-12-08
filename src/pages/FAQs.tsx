import { useState } from "react";
import { Eyebrow } from "../components/Eyebrow";
import { faqs } from "../data";

export function FAQs() {
  const [faq, setFaq] = useState<number | null>(0);
  return (
    <div className="mx-auto max-w-3xl">
      <h2 className="mb-7 font-serif text-4xl">A little clarity goes a long way.</h2>
      {faqs.map(([q, a], i) => (
        <div key={q} className="border-b border-[#cdd5c4]">
          <button
            onClick={() => setFaq(faq === i ? null : i)}
            aria-expanded={faq === i}
            className="flex min-h-16 w-full items-center justify-between gap-5 py-4 text-left text-lg"
          >
            {q}
            <svg
              className="h-5 w-5"
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {faq === i ? <path d="m6 6 12 12M6 18 18 6" /> : <path d="M12 5v14M5 12h14" />}
            </svg>
          </button>
          {faq === i && <p className="pb-6 text-base leading-7 text-[#5a6659]">{a}</p>}
        </div>
      ))}
    </div>
  );
}
