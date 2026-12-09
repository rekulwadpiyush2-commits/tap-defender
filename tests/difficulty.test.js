import test from "node:test";
import assert from "node:assert/strict";

import { speedAt, spawnIntervalAt, shouldSpawnTough } from "../src/logic/difficulty.js";

test("speed grows by 5 for every full 10 seconds", () => {
  assert.equal(speedAt(0), 60);
  assert.equal(speedAt(10), 65);
  assert.equal(speedAt(25), 70);
});

test("speed never goes above the max", () => {
  assert.equal(speedAt(100000), 200);
});

test("spawn interval shrinks by 0.08 for every full 10 seconds, down to the min", () => {
  assert.equal(spawnIntervalAt(0), 1.2);
  assert.equal(spawnIntervalAt(20), 1.04);
  assert.equal(spawnIntervalAt(100), 0.4);
  assert.equal(spawnIntervalAt(100000), 0.4);
});

test("tough enemies only spawn after 30 s and under the 0.2 chance", () => {
  assert.equal(shouldSpawnTough(29.9, () => 0.19), false);
  assert.equal(shouldSpawnTough(30, () => 0.19), true);
  assert.equal(shouldSpawnTough(30, () => 0.2), false);
});
