import assert from "node:assert/strict";
import { test } from "node:test";
import {
  productionConfigError,
  resolveDatabaseUrls,
  shouldShowDemoAccounts,
  signInDemoAccounts,
} from "./env";

const secret = "a".repeat(32);
const hosted = {
  VERCEL: "1",
  AUTH_SECRET: secret,
  ADMIN_EMAIL: "admin@example.com",
  ADMIN_PASSWORD: "a-long-private-password",
  DATABASE_URL: "postgresql://user:pass@ep-cool-pooler.neon.tech/db?sslmode=require",
  DATABASE_URL_UNPOOLED: "postgresql://user:pass@ep-cool.neon.tech/db?sslmode=require",
};

test("resolveDatabaseUrls prefers unpooled for migrations and pooled for runtime", () => {
  const urls = resolveDatabaseUrls({
    POSTGRES_PRISMA_URL: "postgresql://pooled/db",
    POSTGRES_URL: "postgresql://direct/db",
    DATABASE_URL_UNPOOLED: "postgresql://unpooled/db",
  });
  assert.equal(urls.runtime, "postgresql://pooled/db");
  assert.equal(urls.migration, "postgresql://unpooled/db");
});

test("resolveDatabaseUrls accepts DATABASE_URL or POSTGRES_URL alone", () => {
  assert.equal(resolveDatabaseUrls({ DATABASE_URL: "postgres://one/db" }).runtime, "postgres://one/db");
  assert.equal(resolveDatabaseUrls({ POSTGRES_URL: "postgresql://two/db" }).migration, "postgresql://two/db");
  assert.equal(resolveDatabaseUrls({ DATABASE_URL: "file:./dev.db" }).runtime, null);
});

test("production config requires postgres, auth secret, and a private admin password", () => {
  assert.equal(productionConfigError({}), null);
  assert.equal(productionConfigError(hosted), null);
  const missing = productionConfigError({ VERCEL: "1", DATABASE_URL: "file:./dev.db" });
  assert.match(missing ?? "", /AUTH_SECRET/);
  assert.match(missing ?? "", /ADMIN_EMAIL/);
  assert.match(missing ?? "", /ADMIN_PASSWORD/);
  assert.match(missing ?? "", /Neon/);
  const reused = productionConfigError({ ...hosted, ADMIN_PASSWORD: "Learn-RoyalVet-2026" });
  assert.match(reused ?? "", /public demo passwords/);
});

test("demo credentials stay off hosted sign-in unless SHOW_DEMO_ACCOUNTS=true", () => {
  assert.equal(shouldShowDemoAccounts({}), true);
  assert.equal(shouldShowDemoAccounts({ VERCEL: "1" }), false);
  assert.equal(shouldShowDemoAccounts({ VERCEL: "1", SHOW_DEMO_ACCOUNTS: "true" }), true);
  assert.equal(signInDemoAccounts({ VERCEL: "1" }).length, 0);
  const shown = signInDemoAccounts({
    VERCEL: "1",
    SHOW_DEMO_ACCOUNTS: "true",
    ADMIN_EMAIL: "admin@example.com",
    ADMIN_PASSWORD: "private-password",
  });
  assert.deepEqual(
    shown.map((account) => account.email),
    ["admin@example.com"],
  );
  assert.equal(signInDemoAccounts({}).some((account) => account.password === "Learn-RoyalVet-2026"), true);
});
