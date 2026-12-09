import test from "node:test";
import assert from "node:assert/strict";

import { allowedDropTypes, createDrop, rollDrop } from "../src/logic/drops.js";
import { createGame, tapGame, updateGame } from "../src/logic/game.js";
import { HERO_X, HERO_Y, SOUNDS } from "../src/config.js";

const enemyAt = (x, y) => ({ x, y, radius: 20, speed: 60, hp: 1, tough: false });

function sequence(...values) {
  let index = 0;
  return () => values[Math.min(index++, values.length - 1)];
}

test("allowedDropTypes gives shield at full hearts and heal first below that", () => {
  assert.deepEqual(allowedDropTypes(3), ["shield"]);
  assert.deepEqual(allowedDropTypes(2), ["heal", "shield"]);
});

test("rollDrop picks the right type from the second roll", () => {
  assert.equal(rollDrop(sequence(0.02, 0.5), 3), "shield");
  assert.equal(rollDrop(sequence(0.02, 0.0), 2), "heal");
  assert.equal(rollDrop(sequence(0.02, 0.9), 2), "shield");
});

test("tapping a shield drop sets 5 s, removes it, and adds no score", () => {
  const state = {
    ...createGame(),
    drops: [createDrop(100, 100, "shield")],
  };
  const next = tapGame(state, 100, 100);
  assert.equal(next.shield, 5);
  assert.equal(next.drops.length, 0);
  assert.deepEqual(next.events, ["shield"]);
  assert.equal(next.score, 0);

  const again = {
    ...createGame(),
    shield: 2,
    drops: [createDrop(100, 100, "shield")],
  };
  assert.equal(tapGame(again, 100, 100).shield, 5);
});

test("updateGame lowers the shield by dt and never below 0", () => {
  const next = updateGame({ ...createGame(), shield: 3 }, 0.5, () => 0.5);
  assert.ok(Math.abs(next.shield - 2.5) < 1e-9);

  const floored = updateGame({ ...createGame(), shield: 0.2 }, 0.5, () => 0.5);
  assert.equal(floored.shield, 0);
});

test("an enemy reaching the hero while shielded is removed and costs no life", () => {
  const state = {
    ...createGame(),
    shield: 5,
    enemies: [enemyAt(HERO_X + 10, HERO_Y)],
  };
  const next = updateGame(state, 0.016, () => 0.5);
  assert.equal(next.enemies.length, 0);
  assert.equal(next.lives, 3);
  assert.deepEqual(next.events, ["block"]);
  assert.equal(next.gameOver, false);
});

test("an enemy reaching the hero with no shield still costs exactly one life", () => {
  const state = { ...createGame(), enemies: [enemyAt(HERO_X + 10, HERO_Y)] };
  const next = updateGame(state, 0.016, () => 0.5);
  assert.equal(next.enemies.length, 0);
  assert.equal(next.lives, 2);
  assert.deepEqual(next.events, ["lifeLost"]);
});

test("the sound table has shield and block, and a fresh game has no shield", () => {
  assert.equal(SOUNDS.shield.wave, "triangle");
  assert.equal(SOUNDS.block.wave, "triangle");
  assert.equal(createGame().shield, 0);
});
