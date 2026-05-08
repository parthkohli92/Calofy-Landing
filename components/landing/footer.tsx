export function Footer() {
  return (
    <footer className="relative z-10 border-t border-neutral-200 py-12">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5 text-sm font-semibold text-neutral-900">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-500 text-xs font-bold text-white">
                C
              </span>
              Calofy AI
            </div>
            <p className="mt-3 text-sm leading-relaxed text-neutral-400">
              AI-powered calorie and macro tracker for iPhone.
            </p>
          </div>

          <nav aria-label="Product links">
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-widest text-neutral-400">Product</h3>
            <ul className="space-y-2 text-sm text-neutral-500">
              <li><a href="/#how-it-works" className="transition-colors hover:text-neutral-900">How It Works</a></li>
              <li><a href="/#features" className="transition-colors hover:text-neutral-900">Features</a></li>
              <li><a href="/#pricing" className="transition-colors hover:text-neutral-900">Pricing</a></li>
              <li><a href="/#faq" className="transition-colors hover:text-neutral-900">FAQ</a></li>
            </ul>
          </nav>

          <nav aria-label="Compare links">
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-widest text-neutral-400">Compare</h3>
            <ul className="space-y-2 text-sm text-neutral-500">
              <li><a href="/compare/myfitnesspal" className="transition-colors hover:text-neutral-900">Calofy vs MyFitnessPal</a></li>
              <li><a href="/compare/cal-ai" className="transition-colors hover:text-neutral-900">Calofy vs Cal AI</a></li>
            </ul>
          </nav>

          <nav aria-label="Resources links">
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-widest text-neutral-400">Resources</h3>
            <ul className="space-y-2 text-sm text-neutral-500">
              <li><a href="/calories/chicken-biryani" className="transition-colors hover:text-neutral-900">Chicken Biryani Calories</a></li>
              <li><a href="/privacy" className="transition-colors hover:text-neutral-900">Privacy Policy</a></li>
              <li><a href="/terms" className="transition-colors hover:text-neutral-900">Terms of Service</a></li>
              <li><a href="mailto:support@calofy.ai" className="transition-colors hover:text-neutral-900">Contact</a></li>
            </ul>
          </nav>
        </div>

        <p className="mt-10 text-center text-xs text-neutral-400">
          &copy; {new Date().getFullYear()} Calofy AI. All rights reserved. iPhone and Apple Health are trademarks of Apple Inc.
        </p>
      </div>
    </footer>
  );
}
