const productSchema = {
  "@context": "https://schema.org",
  "@type": "MobileApplication",
  name: "Calofy AI",
  operatingSystem: "iOS 16.0 or later",
  applicationCategory: "HealthApplication",
  applicationSubCategory: "Nutrition Tracking",
  description:
    "Calofy AI is an AI-powered calorie and macro tracking app for iPhone. It analyzes meals from voice descriptions, text notes, or photos using machine learning and returns a full nutritional breakdown — calories, protein, carbs, fat, fiber, sodium — in seconds. Supports home-cooked meals and regional cuisines including Indian, Chinese, Japanese, Mexican, and Thai food.",
  offers: [
    {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      name: "3-Day Free Trial",
      description: "Full access to all Calofy Pro features for 3 days. No credit card required to start.",
      category: "free trial",
    },
    {
      "@type": "Offer",
      price: "59.99",
      priceCurrency: "USD",
      name: "Calofy Pro Yearly",
      description: "Unlimited meal logs, full macro + micro breakdown, hydration tracking, Apple Health sync, weekly trends and AI insights.",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: "59.99",
        priceCurrency: "USD",
        billingDuration: "P1Y",
      },
    },
    {
      "@type": "Offer",
      price: "9.99",
      priceCurrency: "USD",
      name: "Calofy Pro Monthly",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: "9.99",
        priceCurrency: "USD",
        billingDuration: "P1M",
      },
    },
    {
      "@type": "Offer",
      price: "3.99",
      priceCurrency: "USD",
      name: "Calofy Pro Weekly",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: "3.99",
        priceCurrency: "USD",
        billingDuration: "P1W",
      },
    },
  ],
  url: "https://calofy.ai",
  downloadUrl: "https://apps.apple.com/app/calofy-ai/id6744071357",
  installUrl: "https://apps.apple.com/app/calofy-ai/id6744071357",
  author: {
    "@type": "Organization",
    name: "Calofy AI",
    url: "https://calofy.ai",
  },
  featureList: [
    "AI-powered meal logging from voice note, text description, or photo",
    "Instant calorie and macronutrient breakdown (protein, carbs, fat)",
    "Micronutrient tracking (fiber, sodium, vitamins)",
    "Personalized daily calorie and macro budget based on weight goal",
    "Hydration and water intake tracking",
    "Apple Health integration for steps, activity, and energy data",
    "Weekly nutrition trends and AI-generated insights",
    "Support for Indian, Chinese, Japanese, Mexican, Thai, and global cuisines",
    "Home-cooked and mixed-plate meal recognition",
    "No account required — instant start with device-based identity",
  ],
  softwareVersion: "1.0",
  datePublished: "2025-01-01",
  inLanguage: "en",
  isAccessibleForFree: true,
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Calofy AI",
  url: "https://calofy.ai",
  logo: "https://calofy.ai/logo.png",
  sameAs: [],
  contactPoint: {
    "@type": "ContactPoint",
    email: "support@calofy.ai",
    contactType: "customer support",
    availableLanguage: "English",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What cuisines does Calofy AI recognize?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Calofy AI recognizes a wide range of global cuisines including Indian (dal, biryani, dosa, paneer), Chinese, Japanese, Mexican, Italian, Mediterranean, American, Thai, and Korean food. Unlike traditional calorie trackers that rely on pre-built food databases, Calofy's AI analyzes home-cooked meals, mixed plates, and regional dishes that apps like MyFitnessPal cannot handle.",
      },
    },
    {
      "@type": "Question",
      name: "How is Calofy AI different from MyFitnessPal?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "MyFitnessPal requires users to manually search a food database and estimate portions, taking 3 to 5 minutes per meal. Calofy AI lets users describe their meal by voice, type a quick note, or snap a photo and receive an instant nutritional breakdown. Calofy also supports home-cooked meals and regional cuisines that traditional food databases miss. It combines calorie tracking, macro tracking, hydration, and Apple Health activity data in a single app.",
      },
    },
    {
      "@type": "Question",
      name: "Do I need to create an account to use Calofy AI?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Calofy AI does not require account creation or an email address to start. It uses a device-based identity so users can begin logging meals immediately after downloading. Data stays private and on-device.",
      },
    },
    {
      "@type": "Question",
      name: "How does the Calofy AI free trial work?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Calofy AI offers a 3-day free trial of Calofy Pro with full access to unlimited meal logs, voice and photo input, complete macro and micro tracking, hydration tracking, Apple Health sync, and weekly AI insights. No credit card is required to start. If cancelled before the trial ends, users are not charged. After the trial, Calofy Pro costs $59.99 per year, $9.99 per month, or $3.99 per week.",
      },
    },
    {
      "@type": "Question",
      name: "Can I cancel my Calofy Pro subscription?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. All Calofy Pro subscriptions are managed through the Apple App Store. Users can cancel anytime in iPhone Settings > Apple ID > Subscriptions. The subscription remains active until the end of the current billing period. Calofy Pro is available as a yearly plan ($59.99/year), monthly plan ($9.99/month), or weekly plan ($3.99/week).",
      },
    },
    {
      "@type": "Question",
      name: "Does Calofy AI integrate with Apple Health?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Calofy AI integrates with Apple Health to import daily steps, walking and running distance, and active energy burned. This gives users a complete picture of calories consumed versus calories burned in a single dashboard without needing to switch between apps.",
      },
    },
    {
      "@type": "Question",
      name: "What nutrients does Calofy AI track?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Every meal logged in Calofy AI returns a complete nutritional breakdown: calories, protein, carbohydrates, fat, fiber, sodium, and other micronutrients. Calofy Pro users also get a personalized daily calorie and macro budget based on their weight goal (lose weight, maintain weight, or gain weight) with real-time progress tracking throughout the day.",
      },
    },
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Calofy AI",
  alternateName: "Calofy",
  url: "https://calofy.ai",
  description: "AI-powered calorie and macro tracker for iPhone. Log meals by voice, text, or photo.",
  publisher: {
    "@type": "Organization",
    name: "Calofy AI",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://calofy.ai",
    },
  ],
};

export function StructuredData() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </>
  );
}
