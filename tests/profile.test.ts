import { test } from "node:test";
import assert from "node:assert/strict";
import { profile } from "../src/data/profile.ts";
import { destinations } from "../src/world/config.ts";

test("all five case studies tell a complete and distinct story", () => {
  assert.equal(profile.work.length, 5);
  assert.equal(new Set(profile.work.map((entry) => entry.title)).size, 5);
  for (const entry of profile.work) {
    for (const field of [entry.body, entry.decision, entry.outcome]) {
      assert.ok(field.trim().length > 30);
    }
    assert.ok(entry.stack.length > 0);
  }
});
test("prototype maturity and public links are explicit", () => {
  assert.equal(profile.products.length, 7);
  for (const product of profile.products) {
    assert.ok(product.status);
    assert.equal(product.stages.length, 4);
    if (product.url) assert.match(product.url, /^https:\/\//);
  }
  assert.equal(profile.products.find((p) => p.title === "Security Intelligence")?.status, "Test fixtures only");
});
test("track keeps five stable destinations and architecture studio", () => {
  assert.equal(destinations.length, 5);
  assert.deepEqual(destinations.map(d => d.id), ["garage", "career", "lab", "gallery", "contact"]);
  assert.equal(destinations[3].name, "Architecture studio");
  assert.equal(profile.whatIDo.length, 6);
});
