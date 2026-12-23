import React from 'react';
import { STATIC_ROUTES } from '../data/routes';
import { usePageSeo } from '../hooks/usePageSeo';

function LegalShell({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
        <h1 className="text-3xl font-extrabold text-slate-900">{title}</h1>
        <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-600">{children}</div>
      </div>
    </article>
  );
}

export function AboutPage() {
  usePageSeo(STATIC_ROUTES.find((r) => r.path === '/about')!);
  return (
    <LegalShell title="About PixLocal">
      <p>
        PixLocal builds fast, free, browser-based image utilities designed for creators,
        developers, students, and everyday web users.
      </p>
      <p>
        Unlike traditional online converters that upload your photos to remote servers, PixLocal
        processes images locally in your web browser using the HTML5 Canvas API. This keeps
        processing fast and avoids unnecessary file transfers.
      </p>
    </LegalShell>
  );
}

export function ContactPage() {
  usePageSeo(STATIC_ROUTES.find((r) => r.path === '/contact')!);
  return (
    <LegalShell title="Contact Us">
      <p>
        Have feedback, a feature request, or a bug report? We would love to hear from you.
      </p>
      <p>
        Email us at{' '}
        <a href="mailto:support@pixlocal.example" className="font-semibold text-indigo-600 underline">
          support@pixlocal.example
        </a>{' '}
        (update this placeholder address with your real support email before AdSense review).
      </p>
    </LegalShell>
  );
}

export function PrivacyPolicyPage() {
  usePageSeo(STATIC_ROUTES.find((r) => r.path === '/privacy-policy')!);
  return (
    <LegalShell title="Privacy Policy">
      <p>
        <strong>Local File Processing:</strong> When you select an image in any PixLocal tool,
        the file is read and processed locally inside your browser. We do not upload your images to
        an application server, and we do not collect filenames or image contents.
      </p>
      <p>
        <strong>Analytics &amp; Advertising:</strong> While image files stay on your device, third-party
        services such as Google AdSense or web analytics may make standard network requests, use
        cookies, or collect pseudonymous usage data in accordance with their respective privacy
        policies.
      </p>
      <p>
        <strong>Object URLs:</strong> Temporary browser preview URLs are revoked automatically when
        you reset a tool or close the page.
      </p>
    </LegalShell>
  );
}

export function TermsPage() {
  usePageSeo(STATIC_ROUTES.find((r) => r.path === '/terms')!);
  return (
    <LegalShell title="Terms of Service">
      <p>
        PixLocal tools are provided free of charge on an &ldquo;as is&rdquo; basis without warranties
        of any kind. You retain full ownership and responsibility for any images you process.
      </p>
      <p>
        You agree not to abuse, scrape, or interfere with the normal operation of the website.
      </p>
    </LegalShell>
  );
}
