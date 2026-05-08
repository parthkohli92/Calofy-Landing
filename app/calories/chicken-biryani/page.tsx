import type { Metadata } from "next";
import { Header } from "@/components/landing/header";
import { Footer } from "@/components/landing/footer";
import { GradientBackground } from "@/components/landing/ascii-background";

export const metadata: Metadata = {
  title: "Chicken Biryani Calories & Nutrition — Macros per Serving",
  description:
    "How many calories are in chicken biryani? A typical serving (350g) contains approximately 490–550 calories, 32g protein, 58g carbs, and 14g fat. Full macro and micronutrient breakdown inside.",
  alternates: {
    canonical: "https://calofy.ai/calories/chicken-biryani",
  },
  openGraph: {
    title: "Chicken Biryani Calories & Nutrition Facts",
    description: "A typical serving of chicken biryani (350g) has ~520 calories. See the full protein, carbs, fat, and micronutrient breakdown.",
    url: "https://calofy.ai/calories/chicken-biryani",
  },
};

const MACROS = [
  { nutrient: "Calories", amount: "490–550 kcal", note: "Varies by oil/ghee quantity and rice portion" },
  { nutrient: "Protein", amount: "30–35g", note: "Primarily from chicken" },
  { nutrient: "Carbohydrates", amount: "55–62g", note: "From basmati rice" },
  { nutrient: "Fat", amount: "12–18g", note: "From cooking oil, ghee, and chicken skin" },
  { nutrient: "Fiber", amount: "2–4g", note: "From whole spices and onions" },
  { nutrient: "Sodium", amount: "600–900mg", note: "Varies significantly by recipe" },
];

const VARIATIONS = [
  { name: "Restaurant chicken biryani (1 plate)", calories: "550–700 kcal", notes: "More oil/ghee, larger portion" },
  { name: "Homemade chicken biryani (1 serving)", calories: "420–520 kcal", notes: "Controllable oil, moderate portion" },
  { name: "Hyderabadi dum biryani (1 serving)", calories: "550–650 kcal", notes: "Slow-cooked, more ghee" },
  { name: "Lucknowi/Awadhi biryani (1 serving)", calories: "480–560 kcal", notes: "Less spicy, moderate fat" },
  { name: "Biryani with raita (combo)", calories: "570–680 kcal", notes: "Add ~80 kcal for raita" },
];

function NutritionStructuredData() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "NutritionInformation",
    name: "Chicken Biryani Nutrition Facts",
    servingSize: "1 serving (approximately 350g)",
    calories: "520 calories",
    proteinContent: "32g",
    carbohydrateContent: "58g",
    fatContent: "14g",
    fiberContent: "3g",
    sodiumContent: "750mg",
  };

  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Chicken Biryani Calories and Nutrition Facts",
    description: "Complete calorie and macronutrient breakdown for chicken biryani, including variations by cooking style and portion size.",
    author: { "@type": "Organization", name: "Calofy AI" },
    publisher: { "@type": "Organization", name: "Calofy AI", url: "https://calofy.ai" },
    datePublished: "2025-05-01",
    dateModified: "2025-05-08",
    mainEntityOfPage: "https://calofy.ai/calories/chicken-biryani",
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://calofy.ai" },
      { "@type": "ListItem", position: 2, name: "Calories", item: "https://calofy.ai/calories" },
      { "@type": "ListItem", position: 3, name: "Chicken Biryani", item: "https://calofy.ai/calories/chicken-biryani" },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
    </>
  );
}

export default function ChickenBiryaniCalories() {
  return (
    <>
      <NutritionStructuredData />
      <GradientBackground />
      <Header />
      <main className="relative z-10">
        <article className="mx-auto max-w-4xl px-5 pt-28 pb-20 md:pt-36 lg:px-8">
          <header className="mb-12">
            <p className="mb-3 text-sm font-medium uppercase tracking-widest text-brand-500">
              Nutrition Facts
            </p>
            <h1 className="font-display text-4xl leading-tight text-neutral-900 md:text-5xl lg:text-6xl">
              Chicken Biryani Calories & Nutrition
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-neutral-500">
              A typical serving of chicken biryani (approximately 350g) contains around 490 to 550 calories, with 30–35g of protein, 55–62g of carbohydrates, and 12–18g of fat. The exact values vary based on the recipe, cooking method, and portion size.
            </p>
          </header>

          <section className="mb-16">
            <h2 className="font-display text-2xl text-neutral-900 md:text-3xl">Macronutrient breakdown per serving</h2>
            <p className="mt-2 text-sm text-neutral-400">Based on a typical 350g serving of chicken biryani</p>
            <div className="mt-6 overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-neutral-100 bg-neutral-50">
                    <th className="px-5 py-4 font-medium text-neutral-500">Nutrient</th>
                    <th className="px-5 py-4 font-semibold text-brand-500">Amount</th>
                    <th className="hidden px-5 py-4 font-medium text-neutral-400 md:table-cell">Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {MACROS.map((row, i) => (
                    <tr key={row.nutrient} className={i < MACROS.length - 1 ? "border-b border-neutral-100" : ""}>
                      <td className="px-5 py-4 text-neutral-600">{row.nutrient}</td>
                      <td className="px-5 py-4 font-medium text-neutral-900">{row.amount}</td>
                      <td className="hidden px-5 py-4 text-neutral-400 md:table-cell">{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="mb-16">
            <h2 className="font-display text-2xl text-neutral-900 md:text-3xl">Calories by biryani type</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-neutral-500">
              Chicken biryani calories can vary significantly depending on the style of preparation. Restaurant biryani typically uses more oil and ghee, resulting in higher calorie counts. Homemade biryani gives you more control over ingredients and portions.
            </p>
            <div className="mt-6 overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-neutral-100 bg-neutral-50">
                    <th className="px-5 py-4 font-medium text-neutral-500">Variation</th>
                    <th className="px-5 py-4 font-semibold text-brand-500">Calories</th>
                    <th className="hidden px-5 py-4 font-medium text-neutral-400 md:table-cell">Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {VARIATIONS.map((row, i) => (
                    <tr key={row.name} className={i < VARIATIONS.length - 1 ? "border-b border-neutral-100" : ""}>
                      <td className="px-5 py-4 text-neutral-600">{row.name}</td>
                      <td className="px-5 py-4 font-medium text-neutral-900">{row.calories}</td>
                      <td className="hidden px-5 py-4 text-neutral-400 md:table-cell">{row.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="mb-16">
            <h2 className="font-display text-2xl text-neutral-900 md:text-3xl">How to reduce biryani calories</h2>
            <ul className="mt-4 space-y-3 text-[15px] leading-relaxed text-neutral-500">
              <li className="flex gap-3">
                <span className="mt-1 text-brand-500">•</span>
                <span>Use skinless chicken breast instead of thigh or leg pieces to reduce fat by 5–8g per serving.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1 text-brand-500">•</span>
                <span>Reduce oil and ghee by 50% — the spices still carry the flavor.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1 text-brand-500">•</span>
                <span>Use brown rice or reduce the rice-to-chicken ratio to lower carbohydrates.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1 text-brand-500">•</span>
                <span>Skip or reduce the raita side dish, which adds ~80 calories per serving.</span>
              </li>
            </ul>
          </section>

          <section className="mb-16">
            <h2 className="font-display text-2xl text-neutral-900 md:text-3xl">Track biryani calories instantly with Calofy AI</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-neutral-500">
              Instead of manually looking up biryani calories every time, use Calofy AI. Just say "I had chicken biryani with raita" or snap a photo of your plate. Calofy's AI will analyze the meal and return a complete nutritional breakdown — calories, protein, carbs, fat, fiber, and sodium — in seconds. It works with all styles of biryani, including Hyderabadi, Lucknowi, and homemade versions.
            </p>
          </section>

          <section className="rounded-2xl border border-neutral-200 bg-white p-8 text-center shadow-sm">
            <h2 className="font-display text-2xl text-neutral-900 md:text-3xl">Track your meals in seconds</h2>
            <p className="mx-auto mt-3 max-w-xl text-[15px] text-neutral-500">
              Stop looking up calories manually. Tell Calofy what you ate and get instant results. 3-day free trial, no credit card required.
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
