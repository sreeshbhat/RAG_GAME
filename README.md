# RAG Detective Game

Production-ready web app for RAG mystery investigations. Players sign up with a 1-to-1 linked email and phone number (preventing multi-account spam), supply their Groq or OpenRouter API key, play sequentially unlocked levels, report hallucinations, and compete on the live leaderboard.

## Stack

- Next.js 15 App Router
- TypeScript
- Tailwind CSS
- Framer Motion
- Drizzle ORM + PostgreSQL (`pg` — works with Render PostgreSQL, Neon, or local Postgres)
- Groq & OpenRouter API support

## Signup & Anti-Spam Rules

- No pre-registered student roster login is required.
- Players sign up at `/signup` using **Full Name**, **Email**, **Phone Number**, **Model Provider** (`Groq` or `OpenRouter`), and **API Key**.
- **One email can only be linked to a single phone number**, and **one phone number can only be linked to a single email** (enforced in both application logic and PostgreSQL unique indexes).
- Returning players can enter their exact linked email + phone pair to resume their level progress.

## Admin Portal & Leaderboard

- Public / player leaderboard is at `/scoreboard` (emails are masked and phone numbers are hidden).
- Admin portal is at `/admin` (default password: `Admin@2026`, configurable via `ADMIN_PASSWORD`).
- Admins can view signed-up players with full email & phone numbers, overall and per-level leaderboards, hallucination reports, chat logs, CSV exports, and trigger **Sync / Seed Cases**.

## Configure `.env`

Copy `.env.example` to `.env` and set:

```bash
DATABASE_URL=
GROQ_API_KEY=
GROQ_MODEL=llama-3.3-70b-versatile
OPENROUTER_MODEL=meta-llama/llama-3.3-70b-instruct
ADMIN_PASSWORD=Admin@2026
EMBEDDING_PROVIDER=fallback
SESSION_SECRET=
NEXT_PUBLIC_APP_NAME=RAG Detective Game
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Run Locally

```bash
npm install
npm run db:migrate
npm run seed
npm run dev
```

Open `http://localhost:3000`.

## Deploy on Render

This repository includes `render.yaml` and automatic database migration + case seeding on startup (`lib/db-init.ts`), so it works even on Render's free tier without shell access.

1. Push this repository to GitHub.
2. In Render, either:
   - Use **New > Blueprint** to deploy directly from `render.yaml` (creates both the Node web service and Render PostgreSQL database), OR
   - Connect your existing Render Web Service (`Build Command: npm install && npm run build`, `Start Command: npm run start`, `Health Check Path: /api/health`) and set `DATABASE_URL` (and optionally `ADMIN_PASSWORD=Admin@2026` and `SESSION_SECRET`).
3. Visit `/signup` to play, `/scoreboard` for the leaderboard, and `/admin` (password `Admin@2026`) for the admin dashboard.
