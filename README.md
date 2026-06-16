# Hibiscus Homemaker Swap 🌺

A one-page landing site for a community swap event at Timbarra Estate Community
Hall, Dunbogan. Bring 5 homemade items, take home 5 new things.

Built with **Next.js** (App Router) and deployed on **Vercel**. No backend — the
"register" step is a friendly on-screen confirmation only (no email collected).

## States

1. **Landing** — event name, details (where / when), a "what to bring" list, a
   "how it works" blurb, and a name field with a _Count me in!_ button.
2. **Confirmation** — a personalised _"See you Sunday, [Name]! 🌺"_ message with
   the full event details repeated below.

## Design

- Muted **sage** canvas with a warm **paper-white** card and **peach** accent.
- **Playfair Display** headings + **Nunito** body (self-hosted via `next/font`).
- Hand-drawn hibiscus & leaf SVGs, lightly scattered and gently animated.
- Fully responsive, with `prefers-reduced-motion` respected.

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
```

## Build

```bash
npm run build
npm run start
```

## Deploy

Pushed to GitHub and deployed via Vercel (`vercel --prod`).
