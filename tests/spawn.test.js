import test from "node:test";
import assert from "node:assert/strict";

import { pickSide, spawnPosition } from "../src/logic/spawn.js";
import { ENEMY_RADIUS, PLAY_AREA_HEIGHT, PLAY_AREA_WIDTH } from "../src/config.js";

test("pickSide returns each side for 0, 0.5 and 0.99", () => {
  assert.equal(pickSide(() => 0), "left");
  assert.equal(pickSide(() => 0.5), "right");
  assert.equal(pickSide(() => 0.99), "top");
});

test("pickSide only ever returns left, right or top", () => {
  for (let i = 0; i < 100; i += 1) {
    const side = pickSide(() => i / 100);
    assert.ok(["left", "right", "top"].includes(side));
  }
});

test("spawnPosition is outside on its side and inside on the other axis", () => {
  const left = spawnPosition("left", () => 0.5);
  assert.equal(left.x, -ENEMY_RADIUS);
  assert.ok(left.y > 0 && left.y < PLAY_AREA_HEIGHT);

  const right = spawnPosition("right", () => 0.5);
  assert.equal(right.x, PLAY_AREA_WIDTH + ENEMY_RADIUS);
  assert.ok(right.y > 0 && right.y < PLAY_AREA_HEIGHT);

  const top = spawnPosition("top", () => 0.5);
  assert.equal(top.y, -ENEMY_RADIUS);
  assert.ok(top.x > 0 && top.x < PLAY_AREA_WIDTH);
});
