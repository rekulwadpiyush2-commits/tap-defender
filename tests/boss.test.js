import test from "node:test";
import assert from "node:assert/strict";

import {
  bossDue,
  bossRewardType,
  createBoss,
  isBossActive,
  nextBossScoreAfter,
} from "../src/logic/boss.js";
import { createGame, tapGame, updateGame } from "../src/logic/game.js";
import { pointsFor } from "../src/logic/enemies.js";
import {
  BOMB_BUTTON_HEIGHT,
  BOMB_BUTTON_WIDTH,
  BOMB_BUTTON_X,
  BOMB_BUTTON_Y,
  BOSS_RADIUS,
  HERO_X,
  HERO_Y,
  PLAY_AREA_WIDTH,
} from "../src/config.js";

const bossAt = (x, y, hp = 10) => ({
  x,
  y,
  radius: BOSS_RADIUS,
  speed: 30,
  hp,
  maxHp: 10,
  boss: true,
  tough: false,
  fast: false,
});

const enemyAt = (x, y) => ({ x, y, radius: 20, speed: 60, hp: 1, tough: false });
const bombCenter = {
  x: BOMB_BUTTON_X + BOMB_BUTTON_WIDTH / 2,
  y: BOMB_BUTTON_Y + BOMB_BUTTON_HEIGHT / 2,
};

test("createBoss has boss stats and starts fully outside every side", () => {
  const boss = createBoss("left", () => 0.5);
  assert.equal(boss.hp, 10);
  assert.equal(boss.maxHp, 10);
  assert.equal(boss.radius, 48);
  assert.equal(boss.speed, 30);
  assert.equal(boss.boss, true);
  assert.equal(boss.tough, false);
  assert.equal(boss.fast, false);
  assert.ok(boss.x <= -BOSS_RADIUS);
  assert.ok(createBoss("right", () => 0.5).x >= PLAY_AREA_WIDTH + BOSS_RADIUS);
  assert.ok(createBoss("top", () => 0.5).y <= -BOSS_RADIUS);
  assert.equal(pointsFor(boss), 100);
});

test("bossDue waits for the score, and never doubles up", () => {
  assert.equal(bossDue(499, 500, []), false);
  assert.equal(bossDue(500, 500, []), true);
  assert.equal(bossDue(500, 500, [{ boss: true }]), false);
  assert.equal(nextBossScoreAfter(500), 1000);
  assert.equal(nextBossScoreAfter(1200), 1500);
});

test("updateGame spawns exactly one boss at 500 and waits while it lives", () => {
  const state = { ...createGame(), score: 500 };
  const next = updateGame(state, 0.016, () => 0.5);
  assert.equal(next.enemies.length, 1);
  assert.equal(next.enemies[0].boss, true);
  assert.deepEqual(next.events, ["boss"]);
  assert.equal(next.nextBossScore, 1000);

  const still = updateGame(
    { ...next, score: 1000, events: [], spawnTimer: 0 },
    0.016,
    () => 0.5,
  );
  assert.equal(still.enemies.filter((enemy) => enemy.boss).length, 1);
  assert.equal(still.events.filter((event) => event === "boss").length, 0);
});

test("a boss takes 10 taps, hurts each time, and always drops when it dies", () => {
  const state = { ...createGame(), enemies: [bossAt(100, 100)] };
  const hurt = tapGame(state, 100, 100, () => 0.99);
  assert.equal(hurt.enemies.length, 1);
  assert.equal(hurt.enemies[0].hp, 9);
  assert.deepEqual(hurt.events, ["hurt"]);
  assert.equal(hurt.score, 0);

  const dying = { ...createGame(), enemies: [bossAt(100, 100, 1)] };
  const killed = tapGame(dying, 100, 100, () => 0.99);
  assert.equal(killed.enemies.length, 0);
  assert.equal(killed.score, 100);
  assert.deepEqual(killed.events, ["kill", "stage"]);
  assert.equal(killed.drops.length, 1);
  assert.equal(killed.drops[0].x, 100);
  assert.equal(killed.drops[0].y, 100);
  assert.equal(killed.drops[0].type, "shield");
});

test("a boss reaching the hero takes 2 lives, and a shield blocks it", () => {
  const hit = updateGame(
    { ...createGame(), enemies: [bossAt(HERO_X + 10, HERO_Y)] },
    0.016,
    () => 0.5,
  );
  assert.equal(hit.lives, 1);
  assert.equal(hit.gameOver, false);
  assert.deepEqual(hit.events, ["lifeLost"]);

  const fatal = updateGame(
    { ...createGame(), lives: 2, enemies: [bossAt(HERO_X + 10, HERO_Y)] },
    0.016,
    () => 0.5,
  );
  assert.equal(fatal.lives, 0);
  assert.equal(fatal.gameOver, true);
  assert.deepEqual(fatal.events, ["gameOver"]);

  const blocked = updateGame(
    { ...createGame(), shield: 5, enemies: [bossAt(HERO_X + 10, HERO_Y)] },
    0.016,
    () => 0.5,
  );
  assert.equal(blocked.lives, 3);
  assert.deepEqual(blocked.events, ["block"]);
});

test("the bomb takes 3 hp and only kills a boss that is low enough", () => {
  const state = {
    ...createGame(),
    power: 100,
    enemies: [bossAt(100, 100, 10), enemyAt(200, 200)],
  };
  const next = tapGame(state, bombCenter.x, bombCenter.y, () => 0.99);
  assert.equal(next.enemies.length, 1);
  assert.equal(next.enemies[0].hp, 7);
  assert.equal(next.score, 10);
  assert.equal(next.drops.length, 0);

  const low = { ...createGame(), power: 100, enemies: [bossAt(100, 100, 3)] };
  const killed = tapGame(low, bombCenter.x, bombCenter.y, () => 0.99);
  assert.equal(killed.enemies.length, 0);
  assert.equal(killed.score, 100);
  assert.equal(killed.drops.length, 1);
});

test("bossRewardType picks from the types allowed right now", () => {
  assert.equal(bossRewardType(() => 0.9, 3), "shield");
  assert.equal(bossRewardType(() => 0.0, 2), "heal");
});

test("a fresh game is due its first boss only at 500", () => {
  const game = createGame();
  assert.equal(game.nextBossScore, 500);
  assert.equal(isBossActive(game.enemies), false);
});
