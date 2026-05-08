# Calofy AI — Product Marketing Context

> **This file is the single source of truth for all product, brand, and marketing context. Reference it for every landing page, copy, design, or content task.**

---

## Product Overview

**One-liner:** Calofy AI — snap a photo of any meal and get instant calorie + macro tracking, powered by AI.

**What it does:** Lets users log meals via photo, voice, or text. AI (LLaMA-3.3 via Groq) analyzes the meal and returns calories, full macros (protein/carbs/fat) and micros. Also tracks hydration, daily steps/activity, and progress trends against a personalized daily budget.

**Product category:** AI-powered nutrition & calorie tracking app

**Product type:** iOS mobile app (React Native / Expo; Android package configured but iOS-first per app.json supportsTablet: false, App Store rejection commits, Apple Health integration)

---

## Business Model & Pricing

Freemium with auto-renewing subscription (Calofy Pro), sold via RevenueCat / StoreKit.

| Plan     | Price        | Note                                    |
| -------- | ------------ | --------------------------------------- |
| Yearly   | $59.99/yr    | Marketed as "Save 50%", most popular    |
| Monthly  | $9.99/mo     |                                         |
| Weekly   | $3.99/wk     |                                         |

Free trial offered when StoreKit returns an intro offer.

**Free tier:**
- 4 meal logs/day
- Drops to 1/day after 8 lifetime logs

**Pro:**
- Unlimited logs + full insights

---

## Target Audience

**Users:** Consumer end-users — people actively trying to lose, maintain, or gain weight who want effortless calorie/macro tracking.

**Primary focus:** Suggests Indian users (IST-based system), though pricing is in USD.

**Decision-maker:** End user

---

## Primary Use Case

Log what you ate in seconds (photo > voice > text) and see whether you're on track toward your daily calorie + macro budget.

---

## Jobs To Be Done

- "Tell me what I just ate without manually searching a database."
- "Keep me accountable to a daily calorie/macro target tied to my goal (lose / maintain / gain)."
- "Show me whether my week is trending the right direction."

---

## Use Cases

- Daily meal logging
- Hydration tracking
- Step/activity tracking via Apple Health/Motion
- Weekly progress review
- AI-generated insights

---

## Problems & Pain Points

**Core problem:** Traditional calorie trackers (MyFitnessPal-style) require tedious manual food search and portion entry — most users abandon them within days.

**Why alternatives fall short:**
- Manual entry is slow
- Barcode scanners don't help with home-cooked or restaurant meals
- Existing apps under-serve regional cuisines (e.g. Indian dishes)

**What it costs users:** Abandoned tracking → no feedback loop → goals slip

**Emotional tension:** Not documented

---

## Competitive Landscape

**Direct (inferred):**
- Cal AI
- MacroFactor
- Lose It! Snap
- Bite AI
- Foodvisor

**Secondary:**
- MyFitnessPal
- Lose It!
- Cronometer

**Indirect:**
- Apple Health
- Fitbit
- Paper journals
- Dietitians

---

## Differentiation

**Key differentiators:**
- Three input modes: photo, voice, text (most competitors are photo-only)
- Shadow accounts — usable instantly without signup (device-ID based)
- Hydration + activity + nutrition in one app
- Apple Health integration

**How we do it differently:** AI-first logging (LLaMA-3.3 via Groq) rather than database search

**Why that's better:** Onboarding-screen claim — "2.2X more informed" vs not using Calofy (internal testing)

**Why customers choose us:** Not documented

---

## Objections & Responses

| Objection | Response |
| --------- | -------- |
| "How accurate is AI calorie estimation?" | None yet |
| "Why pay $59.99/yr when MyFitnessPal is free?" | Photo, note or voice logging speed; full macros + micros; insights with a UI that understands you |
| "Will it recognize my [regional] food?" | Yes |
| "What if I cancel?" | Auto-renews until cancelled, manageable in App Store settings |

---

## Anti-Persona

Power-users who want gram-precise manual entry / lab-grade macro accuracy (e.g. competitive bodybuilders)

---

## Switching Dynamics

### Push (away from current apps)

1. **Logging fatigue**
   - Searching foods every single time
   - Guessing portions manually
   - Repeating the same entries daily
   - After ~3–5 days: "This is too much effort for something I don't enjoy."

2. **Poor support for real-world food**
   - Indian meals
   - Home-cooked dishes
   - Mixed plates
   - Apps like MyFitnessPal struggle here
   - "This app doesn't understand what I actually eat."

3. **Time cost vs perceived value**
   - Takes 3–5 minutes per meal
   - Returns basic calorie numbers
   - "Why am I spending this much time for this little insight?"

4. **Emotional friction**
   - Feels like "work"
   - Feels like "discipline"
   - Feels slightly guilt-inducing

### Pull (toward Calofy)

1. **"Snap → done"** — "You don't have to log. Just show."

2. **AI intelligence perception**
   - "This understands my food"
   - "This is smart"
   - "This feels modern"

3. **Multiple input modes**
   - Photo, Voice, Text
   - Flexible usage: restaurant → photo, home → voice, quick → text

4. **All-in-one tracking**
   - Calories, macros, hydration, steps, trends

### Habit (why they don't switch)

1. **Existing data lock-in** — weeks/months of logs, weight history, streaks. "I lose my history."
2. **Learned behavior** — searching foods, estimating portions
3. **"Good enough" mindset** — "Yeah it's annoying… but it works."
4. **Skepticism toward AI** — "Is this accurate?" / "Can I trust it?" / "Is this just a gimmick?"

### Anxiety (what holds them back)

1. **Accuracy fear** — "If this is wrong, my entire diet plan is useless."
2. **Loss of control** — Manual = precise, AI = black-box
3. **Subscription hesitation** — "Why pay when I already have a free app?"
4. **Effort to try something new**

---

## Customer Language

**How they describe problem / product:** Not available yet

**Words to use:**
- "Snap a photo, done"
- "Trends that actually help"
- "Calories in vs. out"
- "Reach your goals faster"
- "2.2X more informed"
- "Smarter food choices"
- "Talk to it like you're telling a friend what you ate"

**Words to avoid:** Not defined

---

## Glossary

- **Macros** — protein/carbs/fat
- **Micros** — fibre, sodium, vitamins
- **Daily budget** — personalized calorie/macro target
- **Streak** — consecutive days of logging
- **Hydration** — water intake tracking
- **Pro** — premium subscription tier

---

## Brand Voice

**Tone:** Confident, energetic, encouraging

**Style:**
- Punchy
- Short lines
- Numerical proof points ("2.2X")
- Benefit-led microcopy ("Snap a photo, done")

**Personality:** Friendly coach — accountability without guilt

---

## Proof Points

**Metrics:**
- "2.2X more informed" (internal testing)

**Testimonials:** None (currently generic "Loved by early users")

---

## Value Themes

- **Speed** — photo → done
- **Completeness** — macros + micros + hydration + activity
- **Personalization** — goal-based daily budget
- **Accountability** — trends/insights

---

## Goals

**Conversion flow:** Download → onboarding → free trial → subscribe (Calofy Pro yearly default)

**Current metrics tracked via PostHog + custom events:**
- `onboarding_paywall_shown`
- `paywall_cta_tapped`
- `purchase_success`

Actual numbers not available.
