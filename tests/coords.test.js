import test from "node:test";
import assert from "node:assert/strict";

import { isInRect, toGameCoords } from "../src/logic/coords.js";

test("toGameCoords maps a scaled, offset canvas back to 360 x 640", () => {
  // Canvas drawn at half size, 50 px from the left and 20 px from the top.
  const rect = { left: 50, top: 20, width: 180, height: 320 };
  const point = toGameCoords(140, 180, rect, 360, 640);
  assert.equal(point.x, 180);
  assert.equal(point.y, 320);
});

test("isInRect is true inside and on the corner, false outside", () => {
  const rect = { x: 100, y: 200, width: 60, height: 30 };
  assert.equal(isInRect(120, 210, rect), true);
  assert.equal(isInRect(100, 200, rect), true);
  assert.equal(isInRect(160, 230, rect), true);
  assert.equal(isInRect(99, 210, rect), false);
  assert.equal(isInRect(120, 231, rect), false);
});
