// Tests des modules partagés des hooks (node --test).
const test = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");

const roles = require(path.join(__dirname, "../pb_hooks/lib/roles.js"));
const purge = require(path.join(__dirname, "../pb_hooks/lib/purge.js"));

test("parseIdList ignore les espaces et les entrées vides", () => {
  assert.deepEqual(roles.parseIdList(" 1, 2,,3 "), ["1", "2", "3"]);
  assert.deepEqual(roles.parseIdList(undefined), []);
  assert.deepEqual(roles.parseIdList(""), []);
});

test("computeRole : orga > scribe > pax", () => {
  const config = { orga: ["o1"], scribe: ["s1", "s2"] };
  assert.equal(roles.computeRole(["x", "o1", "s1"], config), "orga");
  assert.equal(roles.computeRole(["s2"], config), "scribe");
  assert.equal(roles.computeRole(["x"], config), "pax");
  assert.equal(roles.computeRole([], config), "pax");
  assert.equal(roles.computeRole(undefined, { orga: [], scribe: [] }), "pax");
});

test("displayName : surnom > nom global > nom d'utilisateur·ice", () => {
  assert.equal(roles.displayName({ nick: "Nuage", user: { global_name: "G", username: "u" } }), "Nuage");
  assert.equal(roles.displayName({ nick: null, user: { global_name: "G", username: "u" } }), "G");
  assert.equal(roles.displayName({ user: { username: "u" } }), "u");
  assert.equal(roles.displayName(null), "");
});

test("purgeDate : 10/01/2027 04:00 Paris par défaut", () => {
  assert.equal(purge.purgeDate(undefined).toISOString(), "2027-01-10T03:00:00.000Z");
  assert.equal(purge.purgeDate("  ").toISOString(), "2027-01-10T03:00:00.000Z");
  assert.equal(purge.purgeDate("2026-12-01T00:00:00Z").toISOString(), "2026-12-01T00:00:00.000Z");
  assert.throws(() => purge.purgeDate("pas une date"));
});

test("shouldPurge : seulement à partir de la date", () => {
  const at = purge.purgeDate();
  assert.equal(purge.shouldPurge(new Date("2027-01-03T23:00:00Z"), at), false);
  assert.equal(purge.shouldPurge(new Date("2027-01-10T03:00:00Z"), at), true);
  assert.equal(purge.shouldPurge(new Date("2027-02-01T00:00:00Z"), at), true);
});

test("la liste des collections effacées contient users", () => {
  assert.ok(purge.PERSONAL_COLLECTIONS.includes("users"));
});
