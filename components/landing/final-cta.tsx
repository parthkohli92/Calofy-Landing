export function FinalCta() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-5 text-center lg:px-8">
        <h2 className="font-display text-3xl text-neutral-900 sm:text-4xl md:text-5xl lg:text-6xl">
          Stop guessing what you ate.
          <br />
          <span className="text-brand-500">Start knowing.</span>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg text-neutral-500">
          Try Calofy free for 3 days. No credit card needed.
          No account required. Just download and go.
        </p>

        <div className="mt-10">
          <a
            href="https://apps.apple.com/app/calofy-ai/id6744071357"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-14 items-center gap-3 rounded-full bg-neutral-900 px-8 text-base font-semibold text-white shadow-md shadow-neutral-900/10 transition-all hover:bg-neutral-800 active:scale-[0.98]"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
            </svg>
            Download for iPhone — Free Trial
          </a>
        </div>
      </div>
    </section>
  );
}
