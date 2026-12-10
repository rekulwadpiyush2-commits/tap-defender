import test from "node:test";
import assert from "node:assert/strict";

import {
  bossHpFor,
  stageBackground,
  stageIntervalFactor,
  stageSpeedFactor,
} from "../src/logic/stage.js";
import { createBoss } from "../src/logic/boss.js";
import { speedAt } from "../src/logic/difficulty.js";
import { createGame, tapGame, updateGame } from "../src/logic/game.js";
import {
  BOMB_BUTTON_HEIGHT,
  BOMB_BUTTON_WIDTH,
  BOMB_BUTTON_X,
  BOMB_BUTTON_Y,
  BOSS_RADIUS,
  SOUNDS,
  STAGE_BACKGROUNDS,
} from "../src/config.js";

const bossAt = (x, y, hp) => ({
  x,
  y,
  radius: BOSS_RADIUS,
  speed: 30,
  hp,
  maxHp: hp,
  boss: true,
  tough: false,
  fast: false,
});
const bombCenter = {
  x: BOMB_BUTTON_X + BOMB_BUTTON_WIDTH / 2,
  y: BOMB_BUTTON_Y + BOMB_BUTTON_HEIGHT / 2,
};

test("stage factors: speed grows, interval shrinks and floors at 0.5", () => {
  assert.equal(stageSpeedFactor(1), 1);
  assert.ok(Math.abs(stageSpeedFactor(3) - 1.2) < 1e-9);
  assert.equal(stageIntervalFactor(1), 1);
  assert.ok(Math.abs(stageIntervalFactor(3) - 0.9) < 1e-9);
  assert.equal(stageIntervalFactor(100), 0.5);
});

test("boss hit points grow with the stage and createBoss defaults to stage 1", () => {
  assert.equal(bossHpFor(1), 10);
  assert.equal(bossHpFor(3), 14);

  const stageBoss = createBoss("left", () => 0.5, 3);
  assert.equal(stageBoss.hp, 14);
  assert.equal(stageBoss.maxHp, 14);
  assert.equal(createBoss("left", () => 0.5).hp, 10);
});

test("stage backgrounds start with the old background and wrap every 5 stages", () => {
  assert.equal(stageBackground(1), STAGE_BACKGROUNDS[0]);
  assert.equal(stageBackground(6), STAGE_BACKGROUNDS[0]);
});

test("a tap that kills a boss starts the next stage with a banner", () => {
  const state = { ...createGame(), enemies: [bossAt(100, 100, 1)] };
  const next = tapGame(state, 100, 100, () => 0.99);
  assert.equal(next.stage, 2);
  assert.equal(next.stageBanner, 2);
  assert.deepEqual(next.events, ["kill", "stage"]);
});

test("the bomb raises the stage only when it kills the boss", () => {
  const killed = tapGame(
    { ...createGame(), power: 100, enemies: [bossAt(100, 100, 3)] },
    bombCenter.x,
    bombCenter.y,
    () => 0.99,
  );
  assert.equal(killed.stage, 2);
  assert.equal(killed.stageBanner, 2);
  assert.deepEqual(killed.events, ["bomb", "stage"]);

  const damaged = tapGame(
    { ...createGame(), power: 100, enemies: [bossAt(100, 100, 10)] },
    bombCenter.x,
    bombCenter.y,
    () => 0.99,
  );
  assert.equal(damaged.stage, 1);
  assert.equal(damaged.stageBanner, 0);
  assert.deepEqual(damaged.events, ["bomb"]);
});

test("at stage 3 enemies spawn faster and on the stage-scaled interval", () => {
  const next = updateGame({ ...createGame(), stage: 3 }, 1.2, () => 0.5);
  assert.equal(next.enemies.length, 1);
  const expected = speedAt(next.elapsed) * stageSpeedFactor(3);
  assert.ok(Math.abs(next.enemies[0].speed - expected) < 1e-9);
  assert.ok(Math.abs(next.spawnTimer - 0.12) < 1e-9);
});

test("the stage banner counts down, stops at 0, and freezes on game over", () => {
  const ticking = updateGame(
    { ...createGame(), stage: 2, stageBanner: 2 },
    0.5,
    () => 0.5,
  );
  assert.ok(Math.abs(ticking.stageBanner - 1.5) < 1e-9);

  const floored = updateGame({ ...createGame(), stageBanner: 0.3 }, 0.5, () => 0.5);
  assert.equal(floored.stageBanner, 0);

  const over = updateGame(
    { ...createGame(), gameOver: true, stageBanner: 2 },
    0.5,
    () => 0.5,
  );
  assert.equal(over.stageBanner, 2);
});

test("a fresh game is stage 1 and the stage sound exists", () => {
  const game = createGame();
  assert.equal(game.stage, 1);
  assert.equal(game.stageBanner, 0);
  assert.equal(SOUNDS.stage.wave, "triangle");
  assert.equal(SOUNDS.stage.duration, 0.5);
});
