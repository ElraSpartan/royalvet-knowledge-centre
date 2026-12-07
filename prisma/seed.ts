import { DEMO_ACCOUNTS } from "../src/lib/demo-accounts";
import { hashPassword } from "../src/lib/password";
import { prisma } from "../src/lib/prisma";
import { sampleModules } from "./sample-modules";

async function main() {
  for (const account of [DEMO_ACCOUNTS.learner, DEMO_ACCOUNTS.admin]) {
    const existing = await prisma.user.findUnique({ where: { email: account.email } });
    if (existing) {
      console.log(`Kept existing account ${account.email}`);
      continue;
    }
    await prisma.user.create({
      data: {
        email: account.email,
        name: account.name,
        passwordHash: await hashPassword(account.password),
        isAdmin: account.isAdmin,
        locale: "en",
      },
    });
    console.log(`Created ${account.email}`);
  }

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

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
