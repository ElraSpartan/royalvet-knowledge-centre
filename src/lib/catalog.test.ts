import assert from "node:assert/strict";
import { test } from "node:test";
import { sampleModules } from "../../prisma/sample-modules";
import { JOB_ROLES, MARKETS } from "./constants";
import { filterModules, safeNextPath, slugify } from "./catalog";

test("slugify strips accents and punctuation", () => {
  assert.equal(slugify("Québec Practice Standards!"), "quebec-practice-standards");
  assert.equal(slugify("   "), "module");
});

test("safeNextPath keeps internal paths only", () => {
  assert.equal(safeNextPath("/modules?q=dea"), "/modules?q=dea");
  assert.equal(safeNextPath("https://evil.example"), "/");
  assert.equal(safeNextPath("//evil.example"), "/");
  assert.equal(safeNextPath("/%2f%2fevil"), "/");
});

test("each market and role has four to six sample modules", () => {
  const slugs = new Set<string>();
  for (const mod of sampleModules) {
    assert.equal(mod.isSample, true);
    assert.match(mod.description, /^Sample training\./);
    assert.ok(mod.sections.length >= 1);
    assert.ok(!slugs.has(mod.slug));
    slugs.add(mod.slug);
  }

  for (const market of MARKETS) {
    for (const role of JOB_ROLES) {
      const count = sampleModules.filter(
        (mod) => mod.markets.includes(market) && mod.roles.includes(role),
      ).length;
      assert.ok(count >= 4 && count <= 6, `${market} ${role} has ${count}`);
    }
  }
});

test("sample modules are market-aware and filter to one track", () => {
  const textOf = (mod: (typeof sampleModules)[number]) =>
    [mod.title, mod.description, ...mod.sections.flatMap((section) => [section.heading, section.body])].join("\n");

  for (const mod of sampleModules.filter((item) => item.markets.includes("CA"))) {
    assert.match(textOf(mod), /Canada|Canadian|Quebec|Québec|Montreal|Montréal|WHMIS|SIMDUT|CDSA|OMVQ|PIPEDA|Law 25/i);
  }
  for (const mod of sampleModules.filter((item) => item.markets.includes("US"))) {
    assert.match(textOf(mod), /United States|OSHA|DEA|CareCredit/i);
  }

  const canadianTechs = filterModules(sampleModules, { market: "CA", role: "VET_TECH", q: "CDSA" });
  assert.ok(canadianTechs.length >= 1);
  assert.ok(canadianTechs.every((mod) => mod.markets.includes("CA") && mod.roles.includes("VET_TECH")));

  const usDesk = filterModules(sampleModules, { market: "US", role: "RECEPTIONIST" });
  assert.ok(usDesk.every((mod) => !mod.markets.includes("CA")));
});
