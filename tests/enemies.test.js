import test from "node:test";
import assert from "node:assert/strict";

import { createEnemy, hasReachedHero, moveEnemy, findTappedEnemy } from "../src/logic/enemies.js";
import { HERO_RADIUS, HERO_X, HERO_Y } from "../src/config.js";

const enemyAt = (x, y) => ({ x, y, radius: 20, speed: 60 });

test("moveEnemy moves exactly speed * dt closer to the hero", () => {
  const enemy = enemyAt(HERO_X, HERO_Y + 300);
  const moved = moveEnemy(enemy, 0.5); // 30 px in 0.5 s at 60 px/s
  const before = Math.hypot(HERO_X - enemy.x, HERO_Y - enemy.y);
  const after = Math.hypot(HERO_X - moved.x, HERO_Y - moved.y);
  assert.ok(Math.abs(before - after - 30) < 1e-9);
});

test("moveEnemy never goes past the hero center", () => {
  const enemy = enemyAt(HERO_X, HERO_Y + 10);
  const moved = moveEnemy(enemy, 1000);
  assert.equal(moved.x, HERO_X);
  assert.equal(moved.y, HERO_Y);
});

test("hasReachedHero is false far away and true when touching", () => {
  assert.equal(hasReachedHero(enemyAt(HERO_X, HERO_Y + 200)), false);
  assert.equal(hasReachedHero(enemyAt(HERO_X + HERO_RADIUS + 19, HERO_Y)), true);
});

test("findTappedEnemy returns -1 when no enemy is close", () => {
  const enemies = [enemyAt(100, 100)];
  assert.equal(findTappedEnemy(enemies, 100, 160), -1);
});

test("findTappedEnemy hits inside radius + forgiveness", () => {
  const enemies = [enemyAt(100, 100)];
  assert.equal(findTappedEnemy(enemies, 100, 129), 0);
});

test("findTappedEnemy misses just outside the forgiveness circle", () => {
  const enemies = [enemyAt(100, 100)];
  assert.equal(findTappedEnemy(enemies, 100, 131), -1);
});

test("findTappedEnemy picks the closest enemy in range", () => {
  const enemies = [enemyAt(100, 100), enemyAt(112, 100)];
  assert.equal(findTappedEnemy(enemies, 110, 100), 1);
});

test("createEnemy builds normal and tough enemies from config numbers", () => {
  const normal = createEnemy("left", () => 0.5, 80, false);
  assert.equal(normal.hp, 1);
  assert.equal(normal.radius, 20);
  assert.equal(normal.speed, 80);
  assert.equal(normal.tough, false);

  const tough = createEnemy("left", () => 0.5, 80, true);
  assert.equal(tough.hp, 2);
  assert.equal(tough.radius, 26);
  assert.ok(Math.abs(tough.speed - 56) < 1e-9);
  assert.equal(tough.tough, true);
});
