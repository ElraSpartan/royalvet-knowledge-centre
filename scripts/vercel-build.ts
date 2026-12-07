import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { applyDatabaseEnv, isHostedDeploy, migrationDatabaseUrl, productionConfigError } from "../src/lib/env";

const schemaPath = path.join(process.cwd(), "prisma", "schema.prisma");

function run(command: string, args: string[], extraEnv: Record<string, string> = {}) {
  const result = spawnSync(command, args, {
    stdio: "inherit",
    env: { ...process.env, ...extraEnv },
    shell: process.platform === "win32",
  });
  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}

function postgresSchema(sqliteSchema: string) {
  return sqliteSchema.replace(
    /datasource db \{[\s\S]*?\n\}/,
    `datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}`,
  );
}

applyDatabaseEnv();

const hosted = isHostedDeploy();
const originalSchema = fs.readFileSync(schemaPath, "utf8");

try {
  if (hosted) {
    const problem = productionConfigError();
    if (problem) {
      console.error(`\n${problem}\n`);
      process.exit(1);
    }
    const migrationUrl = migrationDatabaseUrl();
    if (!migrationUrl) {
      console.error("\nNo Postgres URL available for prisma db push.\n");
      process.exit(1);
    }
    fs.writeFileSync(schemaPath, postgresSchema(originalSchema));
    console.log("Generating the Postgres Prisma client and syncing the database.");
    run("npx", ["prisma", "generate"]);
    run("npx", ["prisma", "db", "push", "--skip-generate"], { DATABASE_URL: migrationUrl });
    run("npx", ["tsx", "prisma/seed.ts"], { DATABASE_URL: migrationUrl });
  } else {
    run("npx", ["prisma", "generate"]);
  }
  run("npx", ["next", "build"]);
} finally {
  if (hosted && fs.readFileSync(schemaPath, "utf8") !== originalSchema) {
    fs.writeFileSync(schemaPath, originalSchema);
  }
}
