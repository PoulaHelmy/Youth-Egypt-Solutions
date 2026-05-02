# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

## Sahwa (صحوة) — Brain Rot Recovery SaaS

A bilingual Arabic/English SaaS platform helping Egyptian youth and adults recover from brain rot (excessive passive screen consumption), build healthy digital habits, and regain focus. Affordable subscription model priced for Egypt.

### Features
- **Landing page** — Bilingual marketing page with bold Arabic hero text
- **Dashboard** — Daily summary, streak, completion rate, recent activity
- **Habits tracker** — CRUD habits with categories, streaks, daily check-offs
- **Challenges** — Browse & join multi-day challenges, track progress
- **Articles** — Awareness content with Arabic/English bilingual support
- **Leaderboard** — Community rankings by points/streaks
- **Pricing** — Monthly/yearly plans in EGP (49 EGP/mo, 399 EGP/yr, Free tier)
- **Auth screens** — Login and Signup pages

### Routes
- `/` — Landing/marketing page
- `/dashboard` — Main dashboard
- `/habits` — Habit tracker
- `/challenges` — Challenge browser + active challenges
- `/articles` — Awareness articles (with detail view)
- `/leaderboard` — Community leaderboard
- `/pricing` — Subscription plans
- `/login`, `/signup` — Auth screens

### Database Schema
- `habits` + `habit_completions` — Habit tracking with streaks
- `challenges` + `user_challenges` — Challenge system with progress
- `articles` — Bilingual awareness content
- `leaderboard_users` — Community rankings

### Design
- Electric Indigo primary (#6B3FFF), Fiery Orange secondary
- Fonts: Outfit (English), Cairo (Arabic)
- Dark mode supported
- RTL Arabic text throughout
