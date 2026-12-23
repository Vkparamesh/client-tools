import React from 'react';
import type { FaqItem } from '@client-tools/seo';

export function FaqSection({ faqs }: { faqs: FaqItem[] }) {
  if (faqs.length === 0) return null;

  return (
    <section className="mt-10 border-t border-slate-200 pt-8">
      <h2 className="text-xl font-bold text-slate-900">Frequently Asked Questions</h2>
      <div className="mt-4 space-y-4">
        {faqs.map((faq) => (
          <details
            key={faq.question}
            className="group rounded-xl border border-slate-200 bg-white p-4 open:shadow-sm"
          >
            <summary className="cursor-pointer list-none font-semibold text-slate-800 group-open:text-indigo-700">
              {faq.question}
            </summary>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
