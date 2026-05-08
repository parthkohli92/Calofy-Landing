const ROWS = [
  { feature: "Log a meal", calofy: "Seconds", others: "3–5 minutes" },
  { feature: "Input methods", calofy: "Voice, text, photo", others: "Search or barcode" },
  { feature: "Home-cooked meals", calofy: "AI recognizes them", others: "Manual guesswork" },
  { feature: "Regional cuisines", calofy: "Full support", others: "Limited or missing" },
  { feature: "Macro + micro breakdown", calofy: "Automatic", others: "Manual lookup" },
  { feature: "Hydration + activity", calofy: "Built in", others: "Separate apps" },
  { feature: "Account required", calofy: "No", others: "Yes" },
] as const;

export function Comparison() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-brand-500">Compare</p>
          <h2 className="font-display text-3xl text-neutral-900 sm:text-4xl md:text-5xl">
            Why people switch <span className="text-neutral-400">to Calofy</span>
          </h2>
          <p className="mt-4 text-lg text-neutral-500">
            Traditional calorie trackers make you do the work. Calofy does it for you.
          </p>
        </div>

        <div className="mt-12 overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-neutral-100 bg-neutral-50">
                <th className="px-5 py-4 font-medium text-neutral-500">Feature</th>
                <th className="px-5 py-4 font-semibold text-brand-500">Calofy AI</th>
                <th className="px-5 py-4 font-medium text-neutral-400">Traditional Trackers</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row, i) => (
                <tr
                  key={row.feature}
                  className={i < ROWS.length - 1 ? "border-b border-neutral-100" : ""}
                >
                  <td className="px-5 py-4 text-neutral-600">{row.feature}</td>
                  <td className="px-5 py-4 font-medium text-neutral-900">{row.calofy}</td>
                  <td className="px-5 py-4 text-neutral-400">{row.others}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
