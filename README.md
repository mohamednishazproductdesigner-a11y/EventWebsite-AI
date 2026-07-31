# TechNova 2026 — AI-Powered Event Booking (Prototype)

A concept website for a fictional tech **conference & exhibition** where the entire
ticket-booking journey is handled by **NOVA**, an AI concierge. Instead of decoding
pricing tables, an attendee just *talks* — and NOVA recommends the right pass, builds
a personalized 3-day agenda, and takes them through checkout end-to-end.

> Built as a portfolio / LinkedIn showcase piece. Payments and tickets are simulated.

## ✨ What makes it interesting

- **Conversational, end-to-end booking** — one chat goes from "what are you into?" to a
  confirmed digital badge with a booking reference.
- **Live booking panel** — as NOVA talks, a cart, agenda and total update in real time.
- **AI Agenda Builder** — sessions are hand-picked from the real program to match interests.
- **Graceful AI fallback** — works with **zero setup** using a built-in demo intelligence;
  drop in an AI Gateway key to switch to a live LLM. No error screens either way.
- **Premium, dark, animated UI** — aurora glow, glass panels, marquee, faux-QR badge.

## 🧠 Extra AI ideas showcased (on the page)

Conversational booking · AI Agenda Builder · Networking Matchmaker · Ask-anything event
copilot · Smart group/upgrade nudges · One-tap calendar + post-event AI recap.

## 🚀 Run it locally

```bash
npm install
npm run dev      # http://localhost:3000
```

That's it — NOVA responds immediately using the built-in demo engine.

## 🤖 (Optional) Turn on a real LLM

The AI runs through the **Vercel AI Gateway** using a plain `provider/model` string.

```bash
cp .env.example .env.local
# set AI_GATEWAY_API_KEY=...   (and optionally ASSISTANT_MODEL)
```

Without a key it uses a deterministic mock so the demo never breaks. With a key, every
turn returns structured output validated by Zod (`src/lib/assistant.ts`).

## ☁️ Deploy + share on LinkedIn

```bash
npm i -g vercel
vercel        # preview URL
vercel --prod # public production URL to paste into your post
```

Add `AI_GATEWAY_API_KEY` in the Vercel project settings to make NOVA fully live in prod.

## 🧱 Tech

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 ·
AI SDK (`generateObject`) · Vercel AI Gateway · Zod.

```
src/
  app/
    page.tsx                 # composes the landing page
    api/assistant/route.ts   # AI endpoint (real model + mock fallback)
  lib/
    event-data.ts            # all event content (tickets, sessions, speakers)
    assistant.ts             # schema, system prompt, fallback engine
  components/
    booking/                 # BookingProvider (chat + cart + checkout + badge)
    site/                    # Hero, Tracks, Speakers, Schedule, Tickets, Footer
```
