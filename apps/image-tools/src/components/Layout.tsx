import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { SITE_NAME, TOOL_ROUTES } from '../data/routes';

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <Link to="/" className="flex items-center gap-2 text-lg font-extrabold tracking-tight">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-sm font-bold text-white">
              P
            </span>
            <span>{SITE_NAME}</span>
          </Link>

          <nav aria-label="Primary tools" className="hidden items-center gap-1 md:flex">
            {TOOL_ROUTES.map((tool) => (
              <NavLink
                key={tool.path}
                to={tool.path}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                    isActive
                      ? 'bg-indigo-50 text-indigo-700'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`
                }
              >
                {tool.shortName}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="mt-16 border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-bold text-slate-900">{SITE_NAME}</p>
              <p className="mt-1 text-xs text-slate-500">
                Local browser-based image processing. Your files stay on your device.
              </p>
            </div>
            <div className="flex flex-wrap gap-5 text-sm text-slate-600">
              <Link to="/about" className="hover:text-indigo-600">
                About
              </Link>
              <Link to="/contact" className="hover:text-indigo-600">
                Contact
              </Link>
              <Link to="/privacy-policy" className="hover:text-indigo-600">
                Privacy Policy
              </Link>
              <Link to="/terms" className="hover:text-indigo-600">
                Terms
              </Link>
            </div>
          </div>
          <p className="mt-6 border-t border-slate-100 pt-6 text-xs text-slate-400">
            © {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
