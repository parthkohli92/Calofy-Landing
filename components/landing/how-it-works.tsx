const STEPS = [
  {
    step: "01",
    title: "Speak, type, or snap",
    description:
      "Tell Calofy what you had — like you're telling a friend. Record a voice note, type a quick description, or take a photo.",
  },
  {
    step: "02",
    title: "AI breaks it down",
    description:
      "Calofy's AI analyzes your meal and returns a full nutritional breakdown — calories, protein, carbs, fat, fiber — in seconds.",
  },
  {
    step: "03",
    title: "Stay on track",
    description:
      "See your calories vs. your personalized daily budget. Track macros, hydration, and steps — all in one place.",
  },
] as const;

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <div className="grid items-start gap-16 md:grid-cols-2">
          {/* Left: Text content */}
          <div>
            <p className="mb-3 text-sm font-medium uppercase tracking-widest text-brand-500">How It Works</p>
            <h2 className="font-display text-3xl text-neutral-900 sm:text-4xl md:text-5xl">
              Log any meal <span className="text-neutral-400">in seconds</span>
            </h2>
            <p className="mt-4 text-lg text-neutral-500">
              No food databases to search. No portions to guess.
            </p>

            <div className="mt-10 space-y-8">
              {STEPS.map((step) => (
                <div key={step.step} className="flex gap-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-sm font-bold text-brand-500">
                    {step.step}
                  </div>
                  <div>
                    <h3 className="font-display text-xl text-neutral-900">{step.title}</h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-neutral-500">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <a
              href="https://apps.apple.com/app/calofy-ai/id6744071357"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-flex h-11 items-center rounded-full bg-neutral-900 px-6 text-sm font-semibold text-white transition-all hover:bg-neutral-800 active:scale-[0.98]"
            >
              Download App
            </a>
          </div>

          {/* Right: Phone mockup */}
          <div className="flex justify-center">
            <div className="relative w-[280px]">
              {/* Phone frame */}
              <div className="overflow-hidden rounded-[2.5rem] border-[8px] border-neutral-900 bg-white shadow-2xl shadow-neutral-900/10">
                {/* Status bar */}
                <div className="flex items-center justify-between bg-neutral-900 px-6 py-2">
                  <span className="text-[10px] font-medium text-white">9:41</span>
                  <div className="mx-auto h-5 w-20 rounded-full bg-neutral-800" />
                  <div className="flex gap-1">
                    <div className="h-2 w-2 rounded-full bg-white/60" />
                    <div className="h-2 w-2 rounded-full bg-white/60" />
                  </div>
                </div>

                {/* App screen content */}
                <div className="p-5">
                  <p className="text-xs text-neutral-400">Good morning</p>
                  <p className="mt-0.5 text-base font-semibold text-neutral-900">Today&apos;s Summary</p>

                  {/* Calorie ring */}
                  <div className="my-5 flex justify-center">
                    <div className="relative flex h-24 w-24 items-center justify-center">
                      <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="40" fill="none" stroke="#f5f5f5" strokeWidth="7" />
                        <circle cx="50" cy="50" r="40" fill="none" stroke="#f97316" strokeWidth="7" strokeLinecap="round" strokeDasharray="251" strokeDashoffset="88" />
                      </svg>
                      <div className="text-center">
                        <p className="text-lg font-bold text-neutral-900">1,280</p>
                        <p className="text-[8px] text-neutral-400">of 1,800</p>
                      </div>
                    </div>
                  </div>

                  {/* Macro bars */}
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-3">
                      <span className="w-10 text-[10px] text-neutral-500">Protein</span>
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-neutral-100">
                        <div className="h-full w-[65%] rounded-full bg-brand-500" />
                      </div>
                      <span className="w-10 text-right text-[10px] font-medium text-neutral-700">78g</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="w-10 text-[10px] text-neutral-500">Carbs</span>
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-neutral-100">
                        <div className="h-full w-[52%] rounded-full bg-brand-400" />
                      </div>
                      <span className="w-10 text-right text-[10px] font-medium text-neutral-700">104g</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="w-10 text-[10px] text-neutral-500">Fat</span>
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-neutral-100">
                        <div className="h-full w-[40%] rounded-full bg-brand-300" />
                      </div>
                      <span className="w-10 text-right text-[10px] font-medium text-neutral-700">24g</span>
                    </div>
                  </div>

                  {/* Recent meals */}
                  <p className="mt-5 text-[10px] font-semibold text-neutral-400">RECENT MEALS</p>
                  <div className="mt-2 space-y-2">
                    <div className="flex items-center justify-between rounded-xl bg-neutral-50 p-2.5">
                      <div>
                        <p className="text-[11px] font-medium text-neutral-900">Chicken Biryani</p>
                        <p className="text-[9px] text-neutral-400">Lunch · Voice</p>
                      </div>
                      <p className="text-[11px] font-semibold text-brand-500">520 kcal</p>
                    </div>
                    <div className="flex items-center justify-between rounded-xl bg-neutral-50 p-2.5">
                      <div>
                        <p className="text-[11px] font-medium text-neutral-900">Oats with banana</p>
                        <p className="text-[9px] text-neutral-400">Breakfast · Text</p>
                      </div>
                      <p className="text-[11px] font-semibold text-brand-500">340 kcal</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
