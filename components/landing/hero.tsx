export function Hero() {
  return (
    <section className="relative pt-28 pb-8 md:pt-40 md:pb-12">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-1.5 text-sm text-neutral-500 shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
            Now on the App Store
          </div>

          <h1 className="font-display text-5xl leading-[1.08] text-neutral-900 sm:text-6xl md:text-7xl lg:text-[5.2rem]">
            Tell it what you ate.
            <br />
            <span className="text-brand-500">It does the rest.</span>
          </h1>

          <p className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-neutral-500 md:text-xl">
            Describe your meal by voice, type a quick note, or snap a photo.
            Calofy AI returns your calories, protein, carbs, and fat — instantly.
          </p>

          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href="https://apps.apple.com/app/calofy-ai/id6744071357"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-13 items-center gap-3 rounded-full bg-neutral-900 px-8 text-base font-semibold text-white shadow-md shadow-neutral-900/10 transition-all hover:bg-neutral-800 active:scale-[0.98]"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
              </svg>
              Download for iPhone
            </a>
          </div>

          <p className="mt-5 text-sm text-neutral-400">
            3-day free trial · No credit card required
          </p>
        </div>

        {/* Floating app UI mockups */}
        <div className="mx-auto mt-16 grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-3">
          {/* Voice input card */}
          <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-50">
                <svg className="h-4 w-4 text-brand-500" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z" />
                </svg>
              </div>
              <span className="text-xs font-medium text-neutral-400">Voice Input</span>
            </div>
            <p className="text-[15px] font-medium leading-snug text-neutral-900">
              &ldquo;Two rotis with dal and a glass of buttermilk&rdquo;
            </p>
            <div className="mt-4 flex items-center gap-1">
              {[3, 5, 8, 12, 7, 10, 14, 6, 9, 11, 4, 8, 13, 7, 5, 9, 12, 6, 10, 3].map((h, i) => (
                <div key={i} className="w-1 rounded-full bg-brand-400/60" style={{ height: `${h}px` }} />
              ))}
            </div>
          </div>

          {/* Calorie counter card */}
          <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
            <div className="flex flex-col items-center text-center">
              <div className="relative flex h-28 w-28 items-center justify-center">
                <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="42" fill="none" stroke="#f5f5f5" strokeWidth="8" />
                  <circle cx="50" cy="50" r="42" fill="none" stroke="#f97316" strokeWidth="8" strokeLinecap="round" strokeDasharray="264" strokeDashoffset="92" />
                </svg>
                <div>
                  <p className="text-2xl font-bold text-neutral-900">520</p>
                  <p className="text-[10px] font-medium text-neutral-400">kcal</p>
                </div>
              </div>
              <p className="mt-3 text-xs text-neutral-400">of 1,800 daily budget</p>
              <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-green-50 px-2 py-0.5 text-[10px] font-medium text-green-600">
                <svg className="h-2.5 w-2.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
                On track
              </div>
            </div>
          </div>

          {/* Macro breakdown card */}
          <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
            <p className="mb-4 text-xs font-medium text-neutral-400">Macro Split</p>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-neutral-700">Protein</span>
                  <span className="text-neutral-400">32g / 120g</span>
                </div>
                <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-neutral-100">
                  <div className="h-full w-[27%] rounded-full bg-brand-500" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-neutral-700">Carbs</span>
                  <span className="text-neutral-400">58g / 200g</span>
                </div>
                <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-neutral-100">
                  <div className="h-full w-[29%] rounded-full bg-brand-400" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-neutral-700">Fat</span>
                  <span className="text-neutral-400">14g / 60g</span>
                </div>
                <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-neutral-100">
                  <div className="h-full w-[23%] rounded-full bg-brand-300" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Pill tabs like Fitme */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {["Voice Logging", "Photo Input", "Macro Tracking", "Apple Health"].map((tab) => (
            <span key={tab} className="rounded-full border border-neutral-200 bg-white px-4 py-2 text-xs font-medium text-neutral-600">
              {tab}
            </span>
          ))}
        </div>
      </div>

      {/* GEO: Citable definition */}
      <div className="mx-auto mt-20 max-w-2xl px-5 lg:px-8">
        <p className="text-center text-sm leading-relaxed text-neutral-400">
          Calofy AI is an AI-powered calorie and macro tracking app for iPhone. It uses machine learning to analyze meals from voice descriptions, text notes, or photos and returns a full nutritional breakdown — including calories, protein, carbohydrates, fat, fiber, and sodium — in seconds. Unlike traditional calorie counters that require manual food database searches, Calofy supports home-cooked meals and regional cuisines including Indian, Chinese, Japanese, Mexican, and Thai food.
        </p>
      </div>
    </section>
  );
}
