import { DEMO_ACCOUNTS } from "./demo-accounts";

type Env = Record<string, string | undefined>;

const PUBLIC_DEMO_PASSWORDS = new Set<string>([
  DEMO_ACCOUNTS.learner.password,
  DEMO_ACCOUNTS.admin.password,
]);

export function isPostgresUrl(value: string | undefined): value is string {
  if (!value) return false;
  return value.startsWith("postgres://") || value.startsWith("postgresql://");
}

export function isHostedDeploy(env: Env = process.env) {
  return env.VERCEL === "1";
}

/**
 * Neon on Vercel may inject any of these. Runtime prefers a pooled Prisma URL.
 * Migrations prefer an unpooled URL.
 */
export function resolveDatabaseUrls(env: Env = process.env) {
  const runtime =
    pickPostgres(env.POSTGRES_PRISMA_URL) ||
    pickPostgres(env.DATABASE_URL) ||
    pickPostgres(env.POSTGRES_URL) ||
    pickPostgres(env.DATABASE_URL_UNPOOLED) ||
    pickPostgres(env.POSTGRES_URL_NON_POOLING);
  const migration =
    pickPostgres(env.DATABASE_URL_UNPOOLED) ||
    pickPostgres(env.POSTGRES_URL_NON_POOLING) ||
    pickPostgres(env.POSTGRES_URL) ||
    runtime;
  return { runtime, migration };
}

function pickPostgres(value: string | undefined) {
  return isPostgresUrl(value) ? value : null;
}

export function withConnectionLimit(url: string) {
  if (url.includes("connection_limit=")) return url;
  return `${url}${url.includes("?") ? "&" : "?"}connection_limit=1`;
}

export function applyDatabaseEnv(env: Env = process.env) {
  const { runtime } = resolveDatabaseUrls(env);
  if (!runtime) {
    if (!env.DATABASE_URL) env.DATABASE_URL = "file:./dev.db";
    return;
  }
  const current = env.DATABASE_URL;
  if (!current || current.startsWith("file:")) {
    env.DATABASE_URL = withConnectionLimit(runtime);
    return;
  }
  if (isPostgresUrl(current) && !current.includes("connection_limit=")) {
    env.DATABASE_URL = withConnectionLimit(current);
  }
}

export function migrationDatabaseUrl(env: Env = process.env) {
  return resolveDatabaseUrls(env).migration;
}

export function shouldShowDemoAccounts(env: Env = process.env) {
  if (env.SHOW_DEMO_ACCOUNTS === "true") return true;
  if (env.SHOW_DEMO_ACCOUNTS === "false") return false;
  return !isHostedDeploy(env);
}

export type SignInDemoAccount = {
  id: string;
  email: string;
  password: string;
  admin: boolean;
};

export function signInDemoAccounts(env: Env = process.env): SignInDemoAccount[] {
  if (!shouldShowDemoAccounts(env)) return [];
  if (isHostedDeploy(env)) {
    const accounts: SignInDemoAccount[] = [];
    if (env.LEARNER_EMAIL && env.LEARNER_PASSWORD) {
      accounts.push({
        id: "learner",
        email: env.LEARNER_EMAIL,
        password: env.LEARNER_PASSWORD,
        admin: false,
      });
    }
    if (env.ADMIN_EMAIL && env.ADMIN_PASSWORD) {
      accounts.push({
        id: "admin",
        email: env.ADMIN_EMAIL,
        password: env.ADMIN_PASSWORD,
        admin: true,
      });
    }
    return accounts;
  }
  return [
    {
      id: "learner",
      email: DEMO_ACCOUNTS.learner.email,
      password: DEMO_ACCOUNTS.learner.password,
      admin: false,
    },
    {
      id: "admin",
      email: DEMO_ACCOUNTS.admin.email,
      password: DEMO_ACCOUNTS.admin.password,
      admin: true,
    },
  ];
}

export function authSecretValue(env: Env = process.env) {
  return env.AUTH_SECRET || env.SESSION_SECRET || "";
}

export function productionConfigError(env: Env = process.env) {
  if (!isHostedDeploy(env)) return null;
  const problems: string[] = [];
  const { runtime } = resolveDatabaseUrls(env);
  if (!runtime) {
    problems.push(
      "No Postgres URL found. In the Vercel project, add the Neon Postgres integration so it injects DATABASE_URL or POSTGRES_URL.",
    );
  }
  const secret = authSecretValue(env);
  if (secret.length < 32) {
    problems.push(
      "AUTH_SECRET must be a random string of at least 32 characters. SESSION_SECRET is accepted as an alias. Generate one with: openssl rand -base64 32",
    );
  }
  const adminEmail = env.ADMIN_EMAIL?.trim() ?? "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(adminEmail)) {
    problems.push("ADMIN_EMAIL must be a real email address for the production administrator.");
  }
  const adminPassword = env.ADMIN_PASSWORD ?? "";
  if (adminPassword.length < 12) {
    problems.push("ADMIN_PASSWORD must be at least 12 characters.");
  } else if (PUBLIC_DEMO_PASSWORDS.has(adminPassword)) {
    problems.push(
      "ADMIN_PASSWORD must not be one of the old public demo passwords (Learn-RoyalVet-2026 or Admin-RoyalVet-2026).",
    );
  }
  const learnerEmail = env.LEARNER_EMAIL?.trim() ?? "";
  const learnerPassword = env.LEARNER_PASSWORD ?? "";
  if ((learnerEmail && !learnerPassword) || (!learnerEmail && learnerPassword)) {
    problems.push("Set both LEARNER_EMAIL and LEARNER_PASSWORD, or leave both unset.");
  }
  if (learnerPassword && PUBLIC_DEMO_PASSWORDS.has(learnerPassword)) {
    problems.push("LEARNER_PASSWORD must not be one of the old public demo passwords.");
  }
  if (learnerPassword && learnerPassword.length < 12) {
    problems.push("LEARNER_PASSWORD must be at least 12 characters when it is set.");
  }
  if (problems.length === 0) return null;
  return `This Vercel deployment is missing required production settings:\n- ${problems.join("\n- ")}`;
}

export function getAuthSecret() {
  const secret = authSecretValue();
  if (secret) return secret;
  if (isHostedDeploy()) {
    throw new Error(
      "AUTH_SECRET is not set. Add a random string of at least 32 characters to the Vercel project environment.",
    );
  }
  return "local-dev-only-not-for-production";
}
