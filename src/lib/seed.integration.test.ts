import assert from "node:assert/strict";
import { after, test } from "node:test";
import { DEMO_ACCOUNTS } from "./demo-accounts";
import { verifyPassword } from "./password";
import { prisma } from "./prisma";
import { JOB_ROLES, MARKETS } from "./constants";
import { parseStringList } from "./catalog";

after(async () => {
  await prisma.$disconnect();
});

test("seeded accounts and modules are in the database", async () => {
  const learner = await prisma.user.findUnique({ where: { email: DEMO_ACCOUNTS.learner.email } });
  const admin = await prisma.user.findUnique({ where: { email: DEMO_ACCOUNTS.admin.email } });
  assert.ok(learner);
  assert.equal(learner.isAdmin, false);
  assert.equal(await verifyPassword(DEMO_ACCOUNTS.learner.password, learner.passwordHash), true);
  assert.ok(admin);
  assert.equal(admin.isAdmin, true);
  assert.equal(await verifyPassword(DEMO_ACCOUNTS.admin.password, admin.passwordHash), true);

  const modules = await prisma.module.findMany();
  assert.ok(modules.length >= 30);
  assert.ok(modules.every((mod) => mod.isSample));

  for (const market of MARKETS) {
    for (const role of JOB_ROLES) {
      const count = modules.filter(
        (mod) => parseStringList(mod.markets).includes(market) && parseStringList(mod.roles).includes(role),
      ).length;
      assert.ok(count >= 4 && count <= 6, `${market} ${role} has ${count}`);
    }
  }
});
