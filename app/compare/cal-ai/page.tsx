import type { Metadata } from "next";
import { Header } from "@/components/landing/header";
import { Footer } from "@/components/landing/footer";
import { GradientBackground } from "@/components/landing/ascii-background";

export const metadata: Metadata = {
  title: "Calofy AI vs Cal AI — Which AI Calorie Tracker Is Better in 2025?",
  description:
    "Compare Calofy AI and Cal AI side by side. Both use AI for calorie tracking, but Calofy adds voice input, text logging, hydration tracking, and Apple Health integration.",
  alternates: {
    canonical: "https://calofy.ai/compare/cal-ai",
  },
  openGraph: {
    title: "Calofy AI vs Cal AI — AI Calorie Tracker Comparison",
    description: "Both use AI to track calories from photos, but Calofy also supports voice and text input, hydration, and Apple Health.",
    url: "https://calofy.ai/compare/cal-ai",
  },
};

const COMPARISON_ROWS = [
  { feature: "Input methods", calofy: "Voice note, text description, and photo", calai: "Photo only" },
  { feature: "Home-cooked meals", calofy: "Describe by voice or text — AI estimates accurately", calai: "Photo-based — requires a clear image of the dish" },
  { feature: "Indian & regional cuisines", calofy: "Full support with voice and text fallback for complex dishes", calai: "Photo recognition — accuracy varies with regional food" },
  { feature: "Macros tracked", calofy: "Calories, protein, carbs, fat, fiber, sodium, micronutrients", calai: "Calories, protein, carbs, fat" },
  { feature: "Hydration tracking", calofy: "Built in", calai: "Not available" },
  { feature: "Apple Health integration", calofy: "Steps, distance, active energy synced automatically", calai: "Limited or not available" },
  { feature: "Weekly insights", calofy: "AI-generated trend analysis and recommendations", calai: "Basic daily summaries" },
  { feature: "Account required", calofy: "No — start instantly with device-based identity", calai: "Yes" },
  { feature: "Free trial", calofy: "3-day free trial, no credit card", calai: "Varies by plan" },
  { feature: "Pricing", calofy: "$59.99/year, $9.99/month, or $3.99/week", calai: "~$69.99/year" },
];

function ComparisonStructuredData() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Calofy AI vs Cal AI: Which AI Calorie Tracker Is Better?",
    description: "A detailed comparison of Calofy AI and Cal AI, two AI-powered calorie tracking apps for iPhone.",
    author: { "@type": "Organization", name: "Calofy AI" },
    publisher: { "@type": "Organization", name: "Calofy AI", url: "https://calofy.ai" },
    datePublished: "2025-05-01",
    dateModified: "2025-05-08",
    mainEntityOfPage: "https://calofy.ai/compare/cal-ai",
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://calofy.ai" },
      { "@type": "ListItem", position: 2, name: "Compare", item: "https://calofy.ai/compare" },
      { "@type": "ListItem", position: 3, name: "Calofy AI vs Cal AI", item: "https://calofy.ai/compare/cal-ai" },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
    </>
  );
}

export default function CompareCalAI() {
  return (
    <>
      <ComparisonStructuredData />
      <GradientBackground />
      <Header />
      <main className="relative z-10">
        <article className="mx-auto max-w-4xl px-5 pt-28 pb-20 md:pt-36 lg:px-8">
          <header className="mb-12">
            <p className="mb-3 text-sm font-medium uppercase tracking-widest text-brand-500">
              Comparison
            </p>
            <h1 className="font-display text-4xl leading-tight text-neutral-900 md:text-5xl lg:text-6xl">
              Calofy AI vs Cal AI
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-neutral-500">
              Both Calofy AI and Cal AI use artificial intelligence to track calories from food photos. But Calofy goes further with voice input, text logging, hydration tracking, and Apple Health integration. Here's the full breakdown.
            </p>
          </header>

          <section className="mb-16">
            <h2 className="font-display text-2xl text-neutral-900 md:text-3xl">The key difference: input flexibility</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-neutral-500">
              Cal AI is primarily a photo-based calorie tracker. Users take a photo of their meal and the AI estimates the nutritional content. This works well for clearly visible dishes at restaurants, but struggles with home-cooked meals, mixed plates, and situations where taking a photo isn't practical.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-neutral-500">
              Calofy AI supports three input methods: voice notes, text descriptions, and photos. Users can say "I had 2 rotis with dal and a glass of buttermilk" or type "chicken biryani with raita" and get a complete nutritional breakdown. This voice-and-text flexibility makes Calofy significantly more practical for everyday use — especially for home-cooked meals and Indian, Asian, and other regional cuisines.
            </p>
          </section>

          <section className="mb-16">
            <h2 className="font-display mb-8 text-2xl text-neutral-900 md:text-3xl">Side-by-side comparison</h2>
            <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-neutral-100 bg-neutral-50">
                    <th className="px-5 py-4 font-medium text-neutral-500">Feature</th>
                    <th className="px-5 py-4 font-semibold text-brand-500">Calofy AI</th>
                    <th className="px-5 py-4 font-medium text-neutral-400">Cal AI</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON_ROWS.map((row, i) => (
                    <tr key={row.feature} className={i < COMPARISON_ROWS.length - 1 ? "border-b border-neutral-100" : ""}>
                      <td className="px-5 py-4 text-neutral-600">{row.feature}</td>
                      <td className="px-5 py-4 font-medium text-neutral-900">{row.calofy}</td>
                      <td className="px-5 py-4 text-neutral-400">{row.calai}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="mb-16">
            <h2 className="font-display text-2xl text-neutral-900 md:text-3xl">Beyond calorie tracking</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-neutral-500">
              Calofy AI is not just a calorie counter. It tracks hydration, syncs with Apple Health for steps and activity data, provides a personalized daily macro budget based on your weight goal, and generates weekly AI insights that highlight patterns in your nutrition. Cal AI focuses primarily on calorie estimation from photos without these additional tracking features.
            </p>
          </section>

          <section className="rounded-2xl border border-neutral-200 bg-white p-8 text-center shadow-sm">
            <h2 className="font-display text-2xl text-neutral-900 md:text-3xl">Try Calofy AI free for 3 days</h2>
            <p className="mx-auto mt-3 max-w-xl text-[15px] text-neutral-500">
              Download Calofy AI and get full access to all Pro features for 3 days. No credit card required.
            </p>
            <a
              href="https://apps.apple.com/app/calofy-ai/id6744071357"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-neutral-900 px-7 text-sm font-semibold text-white shadow-md shadow-neutral-900/10 transition-all hover:bg-neutral-800"
            >
              Download for iPhone
            </a>
          </section>
        </article>
      </main>
      <Footer />
    </>
  );
}
