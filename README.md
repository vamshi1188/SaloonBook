# SaloonBook

> A lightweight salon booking web app (client + Express API + Drizzle ORM). This repository contains a Vite React client in `client/` and an Express + TypeScript server in `server/` that serves the client and exposes an API for booking, authentication (OTP), and payments.

---

## Quick overview

- Client: `client/` — Vite + React + TypeScript UI
- Server: `server/` — Express, Drizzle ORM (Neon), session-based auth
- DB: uses Drizzle / Neon (via `DATABASE_URL`)

This README shows the most common commands to develop, build and run the app locally.

## Prerequisites

- Node.js 18+ (recommend latest LTS)
- npm (or yarn / pnpm)
- A Postgres-compatible database (Neon, Supabase, local Postgres, etc.)

Optional (for SMS / payments): Twilio credentials, Stripe keys.

## Environment variables

Create a `.env` file at the project root (or set environment variables in your shell). Minimal variables the app expects:

```
DATABASE_URL=postgres://user:pass@host:5432/dbname
SESSION_SECRET=your-session-secret
PORT=5000
NODE_ENV=development
# Optional (if you add payments or SMS later):
# STRIPE_SECRET_KEY=sk_live_...
# STRIPE_PUBLISHABLE_KEY=pk_live_...
# TWILIO_ACCOUNT_SID=...
# TWILIO_AUTH_TOKEN=...
```

Keep secrets out of source control. Use a vault or CI secrets for production.

## Install dependencies

Use your preferred package manager. Examples below use npm.

Install (one-time):

```bash
npm install
```

If you prefer pnpm or yarn:

```bash
# pnpm
pnpm install

# yarn
yarn install
```

## Development

The repository is configured so the server runs in development and uses Vite middleware to serve the client automatically. You can either run the Express server directly or use the bundled workflow that also boots a local Postgres database via Docker Compose.

### Option A: everything (Postgres + server) in one command

Requires Docker Engine and docker-compose.

```bash
# Starts Postgres (docker) and then boots the dev server (tsx + Vite middleware)
DATABASE_URL=postgres://postgres:postgres@localhost:5432/saloonbook_dev \
SESSION_SECRET=dev-secret \
npm run dev:all
```

Useful companion commands:

```bash
# Start only the DB container
npm run dev:db

# Stop Docker containers when you're done
npm run stop:db
```

When you run `npm run dev:db`, the script checks whether Docker is installed and the daemon is running. If it isn't, you'll see a friendly message with instructions instead of a cryptic error.

> **Docker not running?** On Linux start the daemon with `sudo systemctl start docker` (or enable it on boot with `sudo systemctl enable docker`). On Docker Desktop, open the app once so the engine starts. Re-run `npm run dev:db` after Docker shows as running (`docker info` should succeed).

The `dev` script now applies sensible defaults if you haven't set env vars yet:

```bash
# Defaults applied when missing
DATABASE_URL=postgres://postgres:postgres@localhost:5432/saloonbook_dev
SESSION_SECRET=dev-secret
NODE_ENV=development
```

Override them by exporting variables before running the command.

### Option B: just the dev server

```bash
DATABASE_URL=postgres://user:pass@host:5432/dbname SESSION_SECRET=dev-secret npm run dev
```

What this does:
- boots the Express server (`server/index.ts`) with `tsx` in development mode
- Vite is mounted as middleware for the React client (HMR works out of the box)

Open http://localhost:5000 (or the port set in `PORT`) in your browser.

If you want to run the Vite dev server by itself (for a custom backend setup), you can run Vite directly from project root:

```bash
npx vite
```

## Build / Production

Build both client and server for production:

```bash
npm run build
```

This runs `vite build` to produce the client assets and then uses `esbuild` to bundle the server into `dist/`.

Start the production bundle (after build):

```bash
npm run start
```

Note: `start` expects assets under `dist/public` (the server will serve static files from `public` inside the dist output). If you customize the output, ensure the server's `serveStatic` can find them.

## Database: migrations & seed

This project uses Drizzle + `drizzle-kit` for migrations.

- Push current schema/migrations to the database:

```bash
npm run db:push
```

- Seed the database with example services and styles (development):

```bash
# Use tsx to run the TypeScript seed script
npx tsx server/seed.ts
```

If you built the project and prefer to run the compiled seed script, run the bundled seed file from `dist`.

## Helpful scripts (from package.json)

- `npm run dev` — start server in development (tsx) with Vite middleware
- `npm run build` — build client (vite) and bundle server (esbuild)
- `npm run start` — run the production bundle
- `npm run check` — run TypeScript check (tsc)
- `npm run db:push` — run `drizzle-kit push` to apply migrations

## Running seed & quick checks

1. Ensure `DATABASE_URL` is set and reachable.
2. Run migrations: `npm run db:push`.
3. Seed: `npx tsx server/seed.ts`.
4. Start dev: `npm run dev`.

## Troubleshooting

- Error: `DATABASE_URL must be set` — create `.env` with correct `DATABASE_URL` or export it to your shell.
- Error: `Could not find the build directory` when running in production — run `npm run build` first.
- If the server can't connect to the DB in CI, check your connection string and network (e.g., allowlist IPs).

## Next steps / suggestions

- Add a small `npm` script to run client+server concurrently for alternative workflows.
- Add an example `.env.example` file (non-secret) to the repo.
- Add CI steps to run `npm run check`, `npm run db:push` (dry-run) and `npm run build` on PRs.

---

If you'd like, I can also add an `.env.example` file and a `dev:all` script that uses `concurrently` so you can boot client+server in a single command without the Vite middleware switch. Tell me which you'd prefer.

---

© SaloonBook
