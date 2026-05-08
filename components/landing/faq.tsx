"use client";

import { useState } from "react";

const FAQS = [
  {
    question: "What cuisines does Calofy AI recognize?",
    answer:
      "Calofy AI recognizes a wide range of cuisines including Indian, Chinese, Japanese, Mexican, Italian, Mediterranean, American, Thai, Korean, and many more. Unlike traditional trackers that rely on pre-built food databases, our AI can analyze home-cooked meals, mixed plates, and regional dishes that other apps simply can't handle.",
  },
  {
    question: "How is Calofy AI different from MyFitnessPal?",
    answer:
      "MyFitnessPal and similar trackers require you to search a food database, select the right match, and estimate portions manually — a process that takes 3–5 minutes per meal and leads most users to quit within days. Calofy AI lets you describe your meal by voice, type a quick note, or snap a photo and get instant results. No searching, no guessing, no manual entry.",
  },
  {
    question: "Do I need to create an account?",
    answer:
      "No. You can start logging meals immediately without creating an account or providing an email. Calofy works with a device-based identity so you can try it completely frictionlessly. Your data stays private on-device.",
  },
  {
    question: "How does the free trial work?",
    answer:
      "Download Calofy AI and you'll get a 3-day free trial of Calofy Pro with full access to unlimited meal logs, voice and photo input, macro tracking, hydration, Apple Health sync, and weekly insights. If you cancel before the trial ends, you won't be charged.",
  },
  {
    question: "Can I cancel my subscription?",
    answer:
      "Yes. All Calofy Pro subscriptions are managed through the Apple App Store. You can cancel at any time in your iPhone's Settings > Apple ID > Subscriptions. Your subscription will remain active until the end of the current billing period.",
  },
  {
    question: "Does Calofy AI work with Apple Health?",
    answer:
      "Yes. Calofy integrates with Apple Health to import your daily steps, walking distance, and active energy data. This gives you a complete picture of calories consumed vs. calories burned in a single dashboard — no switching between apps.",
  },
  {
    question: "What macros and nutrients does Calofy track?",
    answer:
      "Every meal log returns a full nutritional breakdown: calories, protein, carbohydrates, fat, fiber, sodium, and other micronutrients. Calofy Pro users also get a personalized daily budget based on their weight goal (lose, maintain, or gain) so they can see exactly where they stand throughout the day.",
  },
] as const;

function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-neutral-100 last:border-0">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between py-5 text-left"
        aria-expanded={open}
      >
        <span className="pr-8 text-base font-medium text-neutral-900">{question}</span>
        <svg
          className={`h-5 w-5 shrink-0 text-neutral-400 transition-transform ${open ? "rotate-180" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
        </svg>
      </button>
      {open && (
        <p className="pb-5 text-[15px] leading-relaxed text-neutral-500">{answer}</p>
      )}
    </div>
  );
}

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-brand-500">FAQ</p>
          <h2 className="font-display text-3xl text-neutral-900 sm:text-4xl md:text-5xl">
            Frequently asked <span className="text-neutral-400">questions</span>
          </h2>
        </div>

        <div className="mt-12 rounded-2xl border border-neutral-200 bg-white px-6 shadow-sm">
          {FAQS.map((faq) => (
            <FaqItem key={faq.question} {...faq} />
          ))}
        </div>
      </div>
    </section>
  );
}
