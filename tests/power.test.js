import test from "node:test";
import assert from "node:assert/strict";

import { addPower, isBombReady } from "../src/logic/power.js";

test("addPower never goes above the max of 100", () => {
  assert.equal(addPower(0, 10), 10);
  assert.equal(addPower(90, 10), 100);
  assert.equal(addPower(95, 10), 100);
});

test("isBombReady is false at 99 and true at 100", () => {
  assert.equal(isBombReady(99), false);
  assert.equal(isBombReady(100), true);
});
