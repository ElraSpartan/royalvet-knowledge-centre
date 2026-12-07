# Royal Vet Training Knowledge Centre

Internal training library for Royal Vet, a veterinary company based in Montreal with clinics in the United States. Staff sign in, choose a market (Canada or the United States) and a role, then study only the modules assigned to that track.

Seeded modules are **sample content**. They are marked `isSample` in the database and show a Sample badge. They are placeholders, not official Royal Vet policy or accredited continuing education.

## Stack

- Next.js (App Router) and React
- Prisma with SQLite for local development and the Docker image
- Email and password sessions stored in the database (the cookie holds a random token; only its hash is saved)
- English and French interface strings in `src/i18n`

## Run locally

Requirements: Node.js 22.

```bash
cp .env.example .env
npm install
npm run setup
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

`npm run setup` generates the Prisma client, creates the SQLite file, and seeds demo accounts plus sample modules. Seeding is safe to run again: existing accounts and modules are left as they are, so edits in the admin area are not overwritten.

### Demo accounts

Shown on the sign-in page as well:

| Account | Email | Password |
| --- | --- | --- |
| Learner | learner@royalvet.example | Learn-RoyalVet-2026 |
| Administrator | admin@royalvet.example | Admin-RoyalVet-2026 |

The administrator can add, edit, and delete modules and assign each one to one or more markets and roles.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run setup` | Generate client, create the database, seed |
| `npm run db:seed` | Seed only |
| `npm test` | Unit tests and a database check (run `setup` first) |
| `npm run lint` | ESLint |
| `npm run build` | Production build |

## How the app is organized

1. Sign in or create an account.
2. Choose Canada or the United States. The choice is saved on the user.
3. Choose Veterinary Technician, Receptionist, or Assistant Technician.
4. The library lists modules for that market and role. Search, filter by category, open a module, and mark it complete. Progress is stored per user.
5. Market and role can be changed from the header. EN / FR switches the interface language and is remembered on the account.

Module text in the sample set is English. French covers the surrounding interface. Add another language by creating a dictionary of type `Messages` (see `src/i18n/en.ts`) and registering it in `src/i18n/index.ts`. To translate module bodies later, add localized fields or a translation table; the UI already reads title, description, and sections from the database.

## Deploy

### Docker (SQLite)

This is the simplest single-server deploy. The database file lives on a volume so it survives restarts. The entrypoint creates the schema and seeds any missing sample modules without replacing modules you have edited.

```bash
docker compose up --build
```

The site listens on port 3000.

### Node host

```bash
npm ci
npm run setup
npm run build
npm start
```

Set `DATABASE_URL` in the environment. For SQLite, use a path on persistent disk, for example `file:/data/royalvet.db`.

Local development uses SQLite. Do not commit `.env`. Copy `.env.example` to `.env`.

### Vercel

The hosted site uses Postgres. Vercel serverless functions cannot keep a SQLite file. The build switches Prisma to Postgres, runs `prisma db push`, and seeds sample modules. That happens on every deploy and only inserts rows that are not already there.

Framework settings (also in `vercel.json`):

| Setting | Value |
| --- | --- |
| Framework | Next.js |
| Node.js | 22.x |
| Install command | `npm install` |
| Build command | `npm run build` |

In the Vercel project:

1. Import this GitHub repository.
2. Add the **Neon Postgres** integration from the Vercel Marketplace and attach it to the project. Neon injects the database URLs. The app accepts `DATABASE_URL`, `POSTGRES_URL`, `POSTGRES_PRISMA_URL`, `DATABASE_URL_UNPOOLED`, and `POSTGRES_URL_NON_POOLING`. Schema sync uses the unpooled URL when one of those is present.
3. Set these environment variables for Production and Preview:

| Variable | Required | Purpose |
| --- | --- | --- |
| `DATABASE_URL` or `POSTGRES_URL` | Yes, from Neon | Postgres connection string. `POSTGRES_PRISMA_URL` is preferred at runtime when Neon sets it. |
| `AUTH_SECRET` | Yes | Random string, at least 32 characters. `openssl rand -base64 32`. `SESSION_SECRET` is an alias. Session cookies are HMAC'd with this value. |
| `ADMIN_EMAIL` | Yes | Administrator sign-in email. Created on deploy if it does not exist. |
| `ADMIN_PASSWORD` | Yes | At least 12 characters. Must not be `Learn-RoyalVet-2026` or `Admin-RoyalVet-2026`. Not overwritten if that admin already exists. |
| `DATABASE_URL_UNPOOLED` | No | Direct Neon URL used for `prisma db push`. `POSTGRES_URL_NON_POOLING` is also accepted. |
| `LEARNER_EMAIL` | No | Optional learner account. Set together with `LEARNER_PASSWORD`. |
| `LEARNER_PASSWORD` | No | At least 12 characters. Must not be an old public demo password. |
| `SHOW_DEMO_ACCOUNTS` | No | Set to `true` only if the sign-in page should show the production admin and learner passwords. Leave unset on a public site. |

The old public demo accounts are not created on Vercel. Staff can still use **Create an account** on the sign-in page. Those accounts are learners and cannot become administrators.

If a required variable is missing, the Vercel build stops and prints which one.

After the site is online, module edits in **Admin** are saved in Postgres immediately. Code changes are committed and pushed to `main`, and Vercel redeploys. The database is left in place.

## Sample content

The seed lives in `prisma/sample-modules.ts`. Canada modules refer to Canadian and Quebec context (including the CDSA, WHMIS/SIMDUT, and Law 25). United States modules refer to US context (including OSHA and DEA record-keeping). Replace them in the admin area when official training is ready, and turn off **Mark as sample content** so the Sample badge disappears.
