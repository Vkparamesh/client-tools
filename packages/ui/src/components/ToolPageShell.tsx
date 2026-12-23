import React from 'react';
import type { FaqItem } from '@client-tools/seo';
import { AdSlot } from './AdSlot';
import { FaqSection } from './FaqSection';

export interface RelatedToolLink {
  title: string;
  description: string;
  href: string;
}

interface ToolPageShellProps {
  h1: string;
  subtitle: string;
  children: React.ReactNode;
  instructions: string[];
  supportedFormats: string;
  limitations: string[];
  faqs: FaqItem[];
  relatedTools: RelatedToolLink[];
  renderLink?: (href: string, children: React.ReactNode, className?: string) => React.ReactNode;
}

export function ToolPageShell({
  h1,
  subtitle,
  children,
  instructions,
  supportedFormats,
  limitations,
  faqs,
  relatedTools,
  renderLink,
}: ToolPageShellProps) {
  return (
    <article className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <header className="text-center">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          {h1}
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-base text-slate-600">{subtitle}</p>
      </header>

      <AdSlot slotLabel="Top Leaderboard" />

      <section
        aria-label="Tool workspace"
        className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8"
      >
        {children}
      </section>

      <AdSlot slotLabel="Below Tool" />

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-bold text-slate-900">How to Use This Tool</h2>
          <ol className="mt-3 list-inside list-decimal space-y-2 text-sm text-slate-600">
            {instructions.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-bold text-slate-900">Supported Formats &amp; Limits</h2>
          <p className="mt-3 text-sm text-slate-600">
            <strong className="text-slate-800">Formats:</strong> {supportedFormats}
          </p>
          <ul className="mt-3 list-inside list-disc space-y-1.5 text-sm text-slate-600">
            {limitations.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </div>

      <FaqSection faqs={faqs} />

      {relatedTools.length > 0 && (
        <section className="mt-10 border-t border-slate-200 pt-8">
          <h2 className="text-xl font-bold text-slate-900">Related Image Tools</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {relatedTools.map((tool) => {
              const content = (
                <>
                  <h3 className="font-semibold text-slate-900">{tool.title}</h3>
                  <p className="mt-1 text-xs text-slate-600">{tool.description}</p>
                </>
              );
              const cls =
                'block rounded-xl border border-slate-200 bg-white p-4 transition hover:border-indigo-300 hover:shadow-sm';
              return renderLink ? (
                <React.Fragment key={tool.href}>{renderLink(tool.href, content, cls)}</React.Fragment>
              ) : (
                <a key={tool.href} href={tool.href} className={cls}>
                  {content}
                </a>
              );
            })}
          </div>
        </section>
      )}
    </article>
  );
}
