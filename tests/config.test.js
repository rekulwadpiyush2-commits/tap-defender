import test from "node:test";
import assert from "node:assert/strict";

import {
  LIVES,
  START_SPEED,
  MAX_SPEED,
  START_SPAWN_INTERVAL,
  MIN_SPAWN_INTERVAL,
  PLAY_AREA_WIDTH,
  PLAY_AREA_HEIGHT,
  HERO_EMOJI,
  ENEMY_EMOJI,
  TOUGH_EMOJI,
  EMOJI_FONT_SCALE,
  HURT_ALPHA,
} from "../src/config.js";

test("starts with 3 lives", () => {
  assert.equal(LIVES, 3);
});

test("max speed is greater than start speed", () => {
  assert.ok(MAX_SPEED > START_SPEED);
});

test("min spawn interval is less than start spawn interval", () => {
  assert.ok(MIN_SPAWN_INTERVAL < START_SPAWN_INTERVAL);
});

test("play area is 360 x 640", () => {
  assert.equal(PLAY_AREA_WIDTH, 360);
  assert.equal(PLAY_AREA_HEIGHT, 640);
});

test("the hero and enemy emoji settings are non-empty strings", () => {
  for (const emoji of [HERO_EMOJI, ENEMY_EMOJI, TOUGH_EMOJI]) {
    assert.equal(typeof emoji, "string");
    assert.ok(emoji.length > 0);
  }
});

test("emoji font scale and hurt alpha are numbers in range", () => {
  assert.ok(typeof EMOJI_FONT_SCALE === "number" && EMOJI_FONT_SCALE > 0);
  assert.ok(typeof HURT_ALPHA === "number" && HURT_ALPHA > 0 && HURT_ALPHA <= 1);
});
