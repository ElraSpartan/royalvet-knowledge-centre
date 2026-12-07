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

### Postgres

SQLite is the default so the app runs with no extra services. For a hosted platform, point Prisma at Postgres:

1. In `prisma/schema.prisma`, set `provider = "postgresql"`.
2. Set `DATABASE_URL` to the Postgres connection string.
3. Run `npx prisma db push` and `npm run db:seed`.

Do not commit real passwords or production connection strings. `.env` is gitignored. Copy `.env.example` to `.env` locally. The only setting the app reads is `DATABASE_URL`.

### Vercel

Vercel can host the Next.js app. Do not use the SQLite file there. Vercel serverless functions do not share a persistent disk, so a `file:` database is wiped and is not visible to every instance. Production needs a hosted Postgres database, such as [Neon](https://neon.tech), [Supabase](https://supabase.com), or Vercel Postgres.

1. Create a Postgres database and copy its connection string.
2. In the copy of the project you deploy, change `provider` in `prisma/schema.prisma` from `sqlite` to `postgresql`. Keep SQLite in local development if you prefer; production must use Postgres.
3. Import the GitHub repository in the [Vercel dashboard](https://vercel.com/new). Framework preset: Next.js.
4. Set this environment variable for Production (and Preview, if you want preview deployments to use a database):

   | Name | Value |
   | --- | --- |
   | `DATABASE_URL` | The Postgres connection string, including username and password. Use the pooled connection string when the host provides one. |

   No API keys or session secrets are required. Sign-in sessions are random tokens stored hashed in the database.

5. Build settings:

   - Install command: `npm install`
   - Build command: `npx prisma generate && npx prisma db push && npm run db:seed && npm run build`

   `db:seed` only creates missing demo accounts and sample modules. It does not overwrite modules you have edited.

6. Deploy. Open the Vercel URL, then sign in with a demo account from the sign-in page.

After the site is online, module edits in **Admin** are saved in Postgres immediately. Code and design changes go through git: commit, push to `main`, and Vercel redeploys. The database is left in place across deploys.

## Sample content

The seed lives in `prisma/sample-modules.ts`. Canada modules refer to Canadian and Quebec context (including the CDSA, WHMIS/SIMDUT, and Law 25). United States modules refer to US context (including OSHA and DEA record-keeping). Replace them in the admin area when official training is ready, and turn off **Mark as sample content** so the Sample badge disappears.
