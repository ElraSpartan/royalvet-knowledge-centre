import assert from "node:assert/strict";
import { test } from "node:test";
import { hashPassword, verifyPassword } from "./password";

test("password hash verifies and rejects a mismatch", async () => {
  const stored = await hashPassword("Learn-RoyalVet-2026");
  assert.equal(await verifyPassword("Learn-RoyalVet-2026", stored), true);
  assert.equal(await verifyPassword("wrong-password", stored), false);
  assert.equal(await verifyPassword("Learn-RoyalVet-2026", "not-a-hash"), false);
});
