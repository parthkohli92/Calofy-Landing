import type { Metadata } from "next";
import { Header } from "@/components/landing/header";
import { Footer } from "@/components/landing/footer";
import { GradientBackground } from "@/components/landing/ascii-background";

export const metadata: Metadata = {
  title: "Calofy AI vs MyFitnessPal — Which Calorie Tracker Is Better in 2025?",
  description:
    "Compare Calofy AI and MyFitnessPal side by side. See how AI-powered voice and photo meal logging compares to manual food database search for calorie and macro tracking.",
  alternates: {
    canonical: "https://calofy.ai/compare/myfitnesspal",
  },
  openGraph: {
    title: "Calofy AI vs MyFitnessPal — Detailed Comparison",
    description:
      "AI meal logging vs manual food search. Compare features, pricing, cuisine support, and tracking capabilities.",
    url: "https://calofy.ai/compare/myfitnesspal",
  },
};

const COMPARISON_ROWS = [
  { feature: "Meal logging method", calofy: "Voice note, text, or photo — AI analyzes the meal automatically", mfp: "Manual search through a food database, select item, estimate portion size" },
  { feature: "Time to log a meal", calofy: "Under 10 seconds", mfp: "3–5 minutes per meal" },
  { feature: "Home-cooked meals", calofy: "AI recognizes and estimates mixed dishes", mfp: "Requires creating custom recipes manually" },
  { feature: "Indian food support", calofy: "Full support — dal, biryani, dosa, paratha, paneer dishes, and more", mfp: "Limited — many regional dishes missing or inaccurate" },
  { feature: "Macros tracked", calofy: "Calories, protein, carbs, fat, fiber, sodium, and micronutrients", mfp: "Calories, protein, carbs, fat (micros require premium)" },
  { feature: "Hydration tracking", calofy: "Built in", mfp: "Built in" },
  { feature: "Activity tracking", calofy: "Apple Health integration (steps, distance, active energy)", mfp: "Apple Health + third-party integrations" },
  { feature: "Account required", calofy: "No — start instantly with device-based identity", mfp: "Yes — email and account creation required" },
  { feature: "Free trial", calofy: "3-day free trial of all Pro features", mfp: "Free tier with ads, premium at $79.99/year" },
  { feature: "Pricing", calofy: "$59.99/year, $9.99/month, or $3.99/week", mfp: "$79.99/year or $19.99/month for Premium" },
  { feature: "AI insights", calofy: "Weekly trend analysis and AI-generated recommendations", mfp: "Basic daily summary (AI insights in Premium only)" },
];

function ComparisonStructuredData() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Calofy AI vs MyFitnessPal: Detailed Comparison for 2025",
    description: "A side-by-side comparison of Calofy AI and MyFitnessPal calorie tracking apps, covering features, pricing, cuisine support, and AI capabilities.",
    author: { "@type": "Organization", name: "Calofy AI" },
    publisher: { "@type": "Organization", name: "Calofy AI", url: "https://calofy.ai" },
    datePublished: "2025-05-01",
    dateModified: "2025-05-08",
    mainEntityOfPage: "https://calofy.ai/compare/myfitnesspal",
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://calofy.ai" },
      { "@type": "ListItem", position: 2, name: "Compare", item: "https://calofy.ai/compare" },
      { "@type": "ListItem", position: 3, name: "Calofy AI vs MyFitnessPal", item: "https://calofy.ai/compare/myfitnesspal" },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
    </>
  );
}

export default function CompareMyFitnessPal() {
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
              Calofy AI vs MyFitnessPal
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-neutral-500">
              MyFitnessPal has been the default calorie tracker for over a decade. But its core workflow — searching a food database and estimating portions manually — hasn't changed. Here's how Calofy AI compares.
            </p>
          </header>

          <section className="mb-16">
            <h2 className="font-display text-2xl text-neutral-900 md:text-3xl">The core difference</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-neutral-500">
              MyFitnessPal requires users to search a food database, find the right match, select a serving size, and confirm — a process that takes 3 to 5 minutes per meal. Most users abandon this workflow within the first week. Calofy AI replaces this entire process with AI-powered meal analysis. Users describe their meal by voice, type a short description, or take a photo, and Calofy returns a complete nutritional breakdown — calories, protein, carbohydrates, fat, fiber, and sodium — in seconds.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-neutral-500">
              For home-cooked meals and regional cuisines — especially Indian food like dal, biryani, dosa, and paneer dishes — Calofy's AI approach is significantly more practical than searching a database that may not contain these items at all.
            </p>
          </section>

          <section className="mb-16">
            <h2 className="font-display mb-8 text-2xl text-neutral-900 md:text-3xl">Feature-by-feature comparison</h2>
            <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-neutral-100 bg-neutral-50">
                    <th className="px-5 py-4 font-medium text-neutral-500">Feature</th>
                    <th className="px-5 py-4 font-semibold text-brand-500">Calofy AI</th>
                    <th className="px-5 py-4 font-medium text-neutral-400">MyFitnessPal</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON_ROWS.map((row, i) => (
                    <tr key={row.feature} className={i < COMPARISON_ROWS.length - 1 ? "border-b border-neutral-100" : ""}>
                      <td className="px-5 py-4 text-neutral-600">{row.feature}</td>
                      <td className="px-5 py-4 font-medium text-neutral-900">{row.calofy}</td>
                      <td className="px-5 py-4 text-neutral-400">{row.mfp}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="mb-16">
            <h2 className="font-display text-2xl text-neutral-900 md:text-3xl">Who should choose Calofy AI?</h2>
            <ul className="mt-4 space-y-3 text-[15px] leading-relaxed text-neutral-500">
              <li className="flex gap-3">
                <span className="mt-1 text-brand-500">•</span>
                <span>People who eat home-cooked meals or regional cuisines that are hard to find in food databases.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1 text-brand-500">•</span>
                <span>Anyone who has tried manual calorie trackers and quit because logging took too long.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1 text-brand-500">•</span>
                <span>Users who want calorie tracking, macro tracking, hydration, and activity data in a single app.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1 text-brand-500">•</span>
                <span>People who prefer to describe meals naturally — by voice or text — rather than searching a database.</span>
              </li>
            </ul>
          </section>

          <section className="mb-16">
            <h2 className="font-display text-2xl text-neutral-900 md:text-3xl">Who should stay with MyFitnessPal?</h2>
            <ul className="mt-4 space-y-3 text-[15px] leading-relaxed text-neutral-500">
              <li className="flex gap-3">
                <span className="mt-1 text-neutral-400">•</span>
                <span>Competitive bodybuilders or athletes who need gram-precise manual entry with verified nutritional data.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1 text-neutral-400">•</span>
                <span>Users heavily invested in MyFitnessPal's social features and community forums.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1 text-neutral-400">•</span>
                <span>Android users (Calofy AI is currently iPhone-only).</span>
              </li>
            </ul>
          </section>

          <section className="rounded-2xl border border-neutral-200 bg-white p-8 text-center shadow-sm">
            <h2 className="font-display text-2xl text-neutral-900 md:text-3xl">Try Calofy AI free for 3 days</h2>
            <p className="mx-auto mt-3 max-w-xl text-[15px] text-neutral-500">
              Download Calofy AI and get full access to all Pro features for 3 days. No credit card required. Cancel anytime.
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
