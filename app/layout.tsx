import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter } from "next/font/google";
import { Instrument_Serif } from "next/font/google";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Calofy AI — AI Calorie & Macro Tracker for iPhone | Voice, Text, Photo",
    template: "%s | Calofy AI",
  },
  description:
    "Calofy AI is an iPhone app that tracks calories and macros instantly from a voice note, text description, or photo. Supports Indian, Asian, and global cuisines. Get protein, carbs, fat, fiber, hydration, and Apple Health activity tracking. 3-day free trial.",
  keywords: [
    "calorie tracker app", "AI calorie tracker", "macro tracker iPhone",
    "calorie counter app", "nutrition tracker", "food calorie tracker",
    "AI food tracker", "photo calorie tracker", "voice calorie tracker",
    "Indian food calorie tracker", "calorie tracker for Indian food",
    "macro tracker app", "protein tracker", "MyFitnessPal alternative",
    "Cal AI alternative", "calorie tracker with Apple Health",
  ],
  metadataBase: new URL("https://calofy.ai"),
  alternates: { canonical: "https://calofy.ai" },
  openGraph: {
    title: "Calofy AI — AI Calorie & Macro Tracker for iPhone",
    description: "Track calories and macros instantly from a voice note, text, or photo. Supports Indian, Asian, and global cuisines. 3-day free trial.",
    url: "https://calofy.ai",
    siteName: "Calofy AI",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Calofy AI — AI Calorie & Macro Tracker",
    description: "Describe your meal by voice, type a note, or snap a photo. Get calories, protein, carbs, and fat instantly. 3-day free trial.",
    creator: "@calofyai",
  },
  robots: {
    index: true, follow: true,
    googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 },
  },
  applicationName: "Calofy AI",
  category: "Health & Fitness",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${instrumentSerif.variable}`}>
      <body className="bg-neutral-50 text-neutral-700 font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
