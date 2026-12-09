import test from "node:test";
import assert from "node:assert/strict";

import {
  ageDrops,
  createDrop,
  findTappedDrop,
  rollDrop,
} from "../src/logic/drops.js";
import { createGame, tapGame } from "../src/logic/game.js";
import {
  BOMB_BUTTON_HEIGHT,
  BOMB_BUTTON_WIDTH,
  BOMB_BUTTON_X,
  BOMB_BUTTON_Y,
  DROP_RADIUS,
} from "../src/config.js";

const enemyAt = (x, y) => ({ x, y, radius: 20, speed: 60, hp: 1, tough: false });
const bombCenter = {
  x: BOMB_BUTTON_X + BOMB_BUTTON_WIDTH / 2,
  y: BOMB_BUTTON_Y + BOMB_BUTTON_HEIGHT / 2,
};

function sequence(...values) {
  let index = 0;
  return () => values[Math.min(index++, values.length - 1)];
}

test("createDrop starts at age 0 and ageDrops removes it at 5 s", () => {
  const drop = createDrop(100, 120, "heal");
  assert.deepEqual(drop, { x: 100, y: 120, type: "heal", age: 0, radius: DROP_RADIUS });

  const kept = ageDrops([{ ...drop, age: 4.9 }], 0.05);
  assert.equal(kept.length, 1);

  const gone = ageDrops([{ ...drop, age: 4.9 }], 0.1);
  assert.equal(gone.length, 0);
});

test("findTappedDrop finds the closest drop in range or -1", () => {
  const drops = [
    createDrop(100, 100, "heal"),
    createDrop(118, 100, "heal"),
  ];
  assert.equal(findTappedDrop(drops, 300, 300), -1);
  assert.equal(findTappedDrop(drops, 110, 100), 1);
  assert.equal(findTappedDrop(drops, 100, 100), 0);
});

test("rollDrop needs the chance roll and a useful drop type", () => {
  assert.equal(rollDrop(() => 0.0, 3), "shield");
  assert.equal(rollDrop(sequence(0.02, 0.0), 2), "heal");
  assert.equal(rollDrop(() => 0.2, 2), null);
});

test("a tap kill drops a heal only below 3 lives, and a shield at full hearts", () => {
  const low = {
    ...createGame(),
    lives: 2,
    enemies: [enemyAt(100, 120)],
  };
  const withDrop = tapGame(low, 100, 120, sequence(0.02, 0.0));
  assert.equal(withDrop.drops.length, 1);
  assert.equal(withDrop.drops[0].x, 100);
  assert.equal(withDrop.drops[0].y, 120);
  assert.equal(withDrop.drops[0].type, "heal");

  const full = {
    ...createGame(),
    lives: 3,
    enemies: [enemyAt(100, 120)],
  };
  const noHeal = tapGame(full, 100, 120, sequence(0.02, 0.0));
  assert.equal(noHeal.drops.length, 1);
  assert.equal(noHeal.drops[0].type, "shield");
});

test("tapping a heal gives one life, removes the drop and adds the heal event", () => {
  const state = {
    ...createGame(),
    lives: 2,
    drops: [createDrop(100, 100, "heal")],
  };
  const next = tapGame(state, 100, 100);
  assert.equal(next.lives, 3);
  assert.equal(next.drops.length, 0);
  assert.deepEqual(next.events, ["heal"]);
  assert.equal(next.score, 0);

  const full = {
    ...createGame(),
    lives: 3,
    drops: [createDrop(100, 100, "heal")],
  };
  const capped = tapGame(full, 100, 100);
  assert.equal(capped.lives, 3);
  assert.equal(capped.drops.length, 0);
});

test("a drop on top of an enemy wins the tap and the enemy survives", () => {
  const state = {
    ...createGame(),
    lives: 2,
    drops: [createDrop(100, 100, "heal")],
    enemies: [enemyAt(100, 100)],
  };
  const next = tapGame(state, 100, 100);
  assert.equal(next.drops.length, 0);
  assert.equal(next.lives, 3);
  assert.equal(next.enemies.length, 1);
});

test("the bomb adds no drops and a fresh game starts with none", () => {
  const state = {
    ...createGame(),
    power: 100,
    enemies: [enemyAt(100, 100), enemyAt(120, 100)],
  };
  const next = tapGame(state, bombCenter.x, bombCenter.y);
  assert.equal(next.enemies.length, 0);
  assert.equal(next.drops.length, 0);
  assert.deepEqual(createGame().drops, []);
});
