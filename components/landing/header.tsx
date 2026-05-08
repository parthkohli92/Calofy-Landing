"use client";

import { useState } from "react";

const NAV_LINKS = [
  { label: "How It Works", href: "#how-it-works" },
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 w-full border-b border-neutral-200/60 bg-white/80 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 lg:px-8" aria-label="Main navigation">
        <a href="/" className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-neutral-900">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-500 text-xs font-bold text-white">C</span>
          Calofy AI
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="text-sm text-neutral-500 transition-colors hover:text-neutral-900">{link.label}</a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <a
            href="https://apps.apple.com/app/calofy-ai/id6744071357"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center rounded-full bg-neutral-900 px-5 text-sm font-medium text-white transition-opacity hover:opacity-90"
          >
            Download
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="flex h-10 w-10 items-center justify-center rounded-lg md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <svg className="h-5 w-5 text-neutral-600" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 9h16.5m-16.5 6.75h16.5" />
            )}
          </svg>
        </button>
      </nav>

      {open && (
        <div className="border-t border-neutral-100 bg-white md:hidden">
          <ul className="flex flex-col gap-1 px-5 py-4">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2.5 text-sm text-neutral-600 hover:bg-neutral-50">{link.label}</a>
              </li>
            ))}
            <li className="mt-2">
              <a href="https://apps.apple.com/app/calofy-ai/id6744071357" target="_blank" rel="noopener noreferrer" className="block rounded-full bg-neutral-900 py-3 text-center text-sm font-medium text-white">Download</a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
