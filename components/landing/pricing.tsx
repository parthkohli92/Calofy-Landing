type Plan = {
  name: string;
  price: string;
  period: string;
  badge?: string;
  description: string;
  features: string[];
  cta: string;
  href: string;
  highlighted: boolean;
  note?: string;
};

const PLANS: Plan[] = [
  {
    name: "Calofy Pro — Yearly",
    price: "$59.99",
    period: "/year",
    badge: "Most Popular",
    description: "Best value for long-term results",
    features: [
      "3-day free trial included",
      "Unlimited meal logs",
      "Voice, text, and photo input",
      "Full macro + micro breakdown",
      "Personalized daily budget",
      "Hydration tracking",
      "Apple Health sync (steps & activity)",
      "Weekly trends & AI insights",
    ],
    cta: "Start Free Trial",
    href: "https://apps.apple.com/app/calofy-ai/id6744071357",
    highlighted: true,
    note: "That's less than $5/month",
  },
  {
    name: "Monthly",
    price: "$9.99",
    period: "/month",
    description: "Try it month to month",
    features: [
      "3-day free trial included",
      "Everything in Yearly plan",
      "Cancel anytime",
    ],
    cta: "Start Free Trial",
    href: "https://apps.apple.com/app/calofy-ai/id6744071357",
    highlighted: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-brand-500">Pricing</p>
          <h2 className="font-display text-3xl text-neutral-900 sm:text-4xl md:text-5xl">
            Start with a <span className="text-neutral-400">3-day free trial</span>
          </h2>
          <p className="mt-4 text-lg text-neutral-500">
            Try everything free for 3 days. Cancel anytime — no charge if you cancel before the trial ends.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl border p-8 shadow-sm ${
                plan.highlighted
                  ? "border-brand-200 bg-white ring-1 ring-brand-500/20"
                  : "border-neutral-200 bg-white"
              }`}
            >
              {plan.badge && (
                <span className="absolute -top-3 right-6 rounded-full bg-brand-500 px-3 py-1 text-xs font-semibold text-white">
                  {plan.badge}
                </span>
              )}

              <h3 className="font-display text-xl text-neutral-900">{plan.name}</h3>
              <p className="mt-1 text-sm text-neutral-500">{plan.description}</p>

              <div className="mt-6 flex items-baseline gap-1">
                <span className="text-4xl font-bold tracking-tight text-neutral-900">{plan.price}</span>
                <span className="text-neutral-400">{plan.period}</span>
              </div>

              {plan.note && (
                <p className="mt-1 text-sm text-neutral-400">{plan.note}</p>
              )}

              <ul className="mt-8 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-neutral-600">
                    <svg
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        plan.highlighted ? "text-brand-500" : "text-neutral-400"
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href={plan.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-8 block rounded-full py-3.5 text-center text-sm font-semibold transition-all hover:scale-[1.01] active:scale-[0.99] ${
                  plan.highlighted
                    ? "bg-neutral-900 text-white shadow-md shadow-neutral-900/10"
                    : "border border-neutral-200 text-neutral-700 hover:border-neutral-300 hover:bg-neutral-50"
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-neutral-400">
          Also available weekly at $3.99/wk. All plans auto-renew. Cancel anytime in App Store settings.
        </p>
      </div>
    </section>
  );
}
