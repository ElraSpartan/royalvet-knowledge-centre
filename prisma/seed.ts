import { DEMO_ACCOUNTS } from "../src/lib/demo-accounts";
import { isHostedDeploy, productionConfigError } from "../src/lib/env";
import { hashPassword } from "../src/lib/password";
import { prisma } from "../src/lib/prisma";
import { sampleModules } from "./sample-modules";

async function ensureUser(input: { email: string; password: string; name: string; isAdmin: boolean }) {
  const email = input.email.trim().toLowerCase();
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    if (input.isAdmin && !existing.isAdmin) {
      await prisma.user.update({ where: { id: existing.id }, data: { isAdmin: true } });
      console.log(`Granted admin to existing account ${email}`);
    } else {
      console.log(`Kept existing account ${email}`);
    }
    return;
  }
  await prisma.user.create({
    data: {
      email,
      name: input.name,
      passwordHash: await hashPassword(input.password),
      isAdmin: input.isAdmin,
      locale: "en",
    },
  });
  console.log(`Created ${email}`);
}

async function seedAccounts() {
  if (isHostedDeploy()) {
    const problem = productionConfigError();
    if (problem) {
      throw new Error(problem);
    }
    await ensureUser({
      email: process.env.ADMIN_EMAIL ?? "",
      password: process.env.ADMIN_PASSWORD ?? "",
      name: "Administrator",
      isAdmin: true,
    });
    if (process.env.LEARNER_EMAIL && process.env.LEARNER_PASSWORD) {
      await ensureUser({
        email: process.env.LEARNER_EMAIL,
        password: process.env.LEARNER_PASSWORD,
        name: "Learner",
        isAdmin: false,
      });
    }
    return;
  }

  for (const account of [DEMO_ACCOUNTS.learner, DEMO_ACCOUNTS.admin]) {
    await ensureUser(account);
  }
}

async function seedModules() {
  let created = 0;
  for (const mod of sampleModules) {
    const existing = await prisma.module.findUnique({ where: { slug: mod.slug } });
    if (existing) continue;
    await prisma.module.create({
      data: {
        slug: mod.slug,
        title: mod.title,
        description: mod.description,
        category: mod.category,
        durationMinutes: mod.durationMinutes,
        sections: JSON.stringify(mod.sections),
        videoUrl: mod.videoUrl ?? null,
        pdfUrl: mod.pdfUrl ?? null,
        isSample: true,
        markets: JSON.stringify(mod.markets),
        roles: JSON.stringify(mod.roles),
      },
    });
    created += 1;
  }
  console.log(`Sample modules created: ${created}. Existing modules were left unchanged.`);
}

async function main() {
  await seedAccounts();
  await seedModules();
}

main()
  .catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
