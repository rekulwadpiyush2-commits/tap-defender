import test from "node:test";
import assert from "node:assert/strict";

import { createEnemy, pointsFor } from "../src/logic/enemies.js";
import { pickEnemyKind } from "../src/logic/difficulty.js";
import { createGame, tapGame, updateGame } from "../src/logic/game.js";
import {
  BOMB_BUTTON_HEIGHT,
  BOMB_BUTTON_WIDTH,
  BOMB_BUTTON_X,
  BOMB_BUTTON_Y,
} from "../src/config.js";

const enemyAt = (x, y) => ({
  x,
  y,
  radius: 20,
  speed: 60,
  hp: 1,
  tough: false,
  fast: false,
});
const bombCenter = {
  x: BOMB_BUTTON_X + BOMB_BUTTON_WIDTH / 2,
  y: BOMB_BUTTON_Y + BOMB_BUTTON_HEIGHT / 2,
};

test("createEnemy builds fast bats and normal enemies with the right flags", () => {
  const fast = createEnemy("left", () => 0.5, 80, false, true);
  assert.equal(fast.fast, true);
  assert.equal(fast.tough, false);
  assert.equal(fast.hp, 1);
  assert.equal(fast.radius, 14);
  assert.ok(Math.abs(fast.speed - 144) < 1e-9);

  const normal = createEnemy("left", () => 0.5, 80);
  assert.equal(normal.fast, false);
});

test("pickEnemyKind stays normal before the start times", () => {
  assert.equal(pickEnemyKind(0, () => 0.1), "normal");
  assert.equal(pickEnemyKind(29.9, () => 0.1), "normal");
  assert.equal(pickEnemyKind(74, () => 0.25), "normal");
});

test("pickEnemyKind picks tough from 30 s on low rolls only", () => {
  assert.equal(pickEnemyKind(30, () => 0.1), "tough");
  assert.equal(pickEnemyKind(30, () => 0.25), "normal");
});

test("pickEnemyKind uses all three ranges from 75 s", () => {
  assert.equal(pickEnemyKind(75, () => 0.1), "tough");
  assert.equal(pickEnemyKind(75, () => 0.25), "fast");
  assert.equal(pickEnemyKind(75, () => 0.35), "normal");
  assert.equal(pickEnemyKind(75, () => 0.5), "normal");
});

test("pointsFor gives 10 normal, 25 tough, 15 fast", () => {
  assert.equal(pointsFor(enemyAt(0, 0)), 10);
  assert.equal(pointsFor({ tough: true }), 25);
  assert.equal(pointsFor({ fast: true }), 15);
});

test("a tap that kills a fast bat adds exactly 15", () => {
  const fast = {
    x: 100,
    y: 100,
    radius: 14,
    speed: 171,
    hp: 1,
    tough: false,
    fast: true,
  };
  const next = tapGame({ ...createGame(), enemies: [fast] }, 100, 100);
  assert.equal(next.enemies.length, 0);
  assert.equal(next.score, 15);
});

test("the bomb with 1 normal and 1 fast enemy adds exactly 25", () => {
  const fast = {
    x: 120,
    y: 100,
    radius: 14,
    speed: 171,
    hp: 1,
    tough: false,
    fast: true,
  };
  const state = {
    ...createGame(),
    power: 100,
    enemies: [enemyAt(100, 100), fast],
  };
  const next = tapGame(state, bombCenter.x, bombCenter.y);
  assert.equal(next.score, 25);
});

test("updateGame spawns a fast enemy at 75 s with a fast-range roll", () => {
  const state = { ...createGame(), elapsed: 75, spawnTimer: 0.55 };
  const next = updateGame(state, 0.1, () => 0.25);
  assert.equal(next.enemies.length, 1);
  assert.equal(next.enemies[0].fast, true);
  assert.equal(next.enemies[0].radius, 14);
});
