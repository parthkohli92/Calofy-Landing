# Calofy AI Cinematic Landing Page

A scroll-driven Three.js landing experience for `Calofy AI`, with a Supabase-backed waitlist form.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- React Three Fiber / Drei
- Framer Motion
- GSAP ScrollTrigger
- Lenis
- Supabase

## Local setup

1. Install dependencies:

```bash
npm install
```

2. Copy environment variables:

```bash
cp .env.example .env.local
```

3. Start the dev server:

```bash
npm run dev
```

## Supabase

Create a table named `waitlist_signups` with:

- `email` text primary key or unique
- `source` text
- `created_at` timestamptz

Example SQL:

```sql
create table if not exists public.waitlist_signups (
  email text primary key,
  source text,
  created_at timestamptz default now()
);
```

Set:

- `NEXT_PUBLIC_SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`

## Structure

- `app/page.tsx` main cinematic shell entry
- `components/3d` WebGL scene pieces
- `components/ui` overlay UI, dashboard, waitlist
- `lib/three` shader strings, particle generation, scene helpers
- `lib/supabase` backend waitlist logic
# Calofy-Landing
