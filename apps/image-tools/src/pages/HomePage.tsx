import React from 'react';
import { Link } from 'react-router-dom';
import { AdSlot } from '@client-tools/ui';
import { STATIC_ROUTES, TOOL_ROUTES } from '../data/routes';
import { usePageSeo } from '../hooks/usePageSeo';

const homeMeta = STATIC_ROUTES.find((r) => r.path === '/')!;

export function HomePage() {
  usePageSeo(homeMeta);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <section className="mx-auto max-w-3xl text-center">
        <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
          100% Local Browser Processing
        </span>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          Fast, Free &amp; Private Image Tools
        </h1>
        <p className="mt-4 text-lg text-slate-600">
          Compress, resize, convert, and crop JPG, PNG, and WebP images right inside your browser.
          Your image files are never uploaded to our servers.
        </p>
      </section>

      <AdSlot slotLabel="Homepage Banner" className="mx-auto max-w-4xl" />

      <section aria-label="Available tools" className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {TOOL_ROUTES.map((tool) => (
          <Link
            key={tool.path}
            to={tool.path}
            className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-indigo-300 hover:shadow-md"
          >
            <div>
              <h2 className="text-lg font-bold text-slate-900 group-hover:text-indigo-700">
                {tool.shortName}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{tool.summary}</p>
            </div>
            <span className="mt-5 inline-flex items-center text-sm font-semibold text-indigo-600">
              Open tool →
            </span>
          </Link>
        ))}
      </section>

      <section className="mt-16 rounded-2xl border border-slate-200 bg-white p-8">
        <h2 className="text-2xl font-bold text-slate-900">Why Use Local Browser Image Tools?</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <div>
            <h3 className="font-semibold text-slate-900">No File Uploads</h3>
            <p className="mt-1 text-sm text-slate-600">
              Images stay on your device and are processed using standard browser APIs.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-slate-900">Instant Processing</h3>
            <p className="mt-1 text-sm text-slate-600">
              Skip upload queues and server wait times—compress or convert in milliseconds.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-slate-900">Free Forever</h3>
            <p className="mt-1 text-sm text-slate-600">
              No accounts, no watermarks, and no daily file-count paywalls.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
