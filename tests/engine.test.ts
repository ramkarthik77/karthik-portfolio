import { test } from "node:test";
import assert from "node:assert/strict";
import { engineFrame } from "../src/world/engine.ts";
import { step, createState, idleControls } from "../src/world/physics.ts";
test("rev pitch climbs, falls on shifts and increases on boost", () => {
  const rev = (k: number) => engineFrame(k / 3.6, 1, false).rate;
  for (const k of [28, 48, 66, 84, 100]) {
    assert.ok(rev(k - 1) > rev(k - 6));
    assert.ok(rev(k - 1) > rev(k));
  }
  assert.ok(engineFrame(12, 1, true).rate > engineFrame(12, 1, false).rate);
  assert.ok(
    engineFrame(12, 1, false).volume > engineFrame(12, 0, false).volume,
  );
});
test("launch, sustained boost and lift flames die out at idle", () => {
  const s = createState(),
    input = idleControls(),
    tick = () => step(s, input, "car", 1 / 60);
  input.throttle = 1;
  tick();
  assert.ok(s.flame > 0);
  for (let i = 0; i < 40; i++) tick();
  assert.equal(s.flame, 0);
  input.boost = true;
  tick();
  assert.ok(s.flame > 1);
  input.boost = false;
  input.throttle = 0;
  s.vx = 10;
  tick();
  assert.ok(s.flame > 0 && s.flame < 1);
  for (let i = 0; i < 60; i++) tick();
  assert.equal(s.flame, 0);
});
