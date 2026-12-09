import test from "node:test";
import assert from "node:assert/strict";

import { addEffect, ageEffects, popProgress } from "../src/logic/effects.js";
import { createGame, tapGame, updateGame } from "../src/logic/game.js";
import {
  BOMB_BUTTON_HEIGHT,
  BOMB_BUTTON_WIDTH,
  BOMB_BUTTON_X,
  BOMB_BUTTON_Y,
} from "../src/config.js";

const enemyAt = (x, y) => ({ x, y, radius: 20, speed: 60 });
const bombCenter = {
  x: BOMB_BUTTON_X + BOMB_BUTTON_WIDTH / 2,
  y: BOMB_BUTTON_Y + BOMB_BUTTON_HEIGHT / 2,
};

test("addEffect copies the enemy position and radius with age 0", () => {
  const effects = addEffect([], { x: 100, y: 200, radius: 20 });
  assert.deepEqual(effects, [{ x: 100, y: 200, radius: 20, age: 0 }]);
});

test("ageEffects adds dt and removes effects at the pop duration", () => {
  const aged = ageEffects([{ x: 1, y: 2, radius: 20, age: 0.2 }], 0.05);
  assert.equal(aged.length, 1);
  assert.ok(Math.abs(aged[0].age - 0.25) < 1e-9);

  const gone = ageEffects([{ x: 1, y: 2, radius: 20, age: 0.25 }], 0.1);
  assert.equal(gone.length, 0);
});

test("popProgress is 0 at the start, 0.5 at half time, and never above 1", () => {
  assert.equal(popProgress({ age: 0 }), 0);
  assert.equal(popProgress({ age: 0.15 }), 0.5);
  assert.equal(popProgress({ age: 1 }), 1);
  assert.equal(popProgress({ age: -1 }), 0);
});

test("a fresh game has no effects and a kill adds exactly one at the enemy", () => {
  assert.deepEqual(createGame().effects, []);

  const state = { ...createGame(), enemies: [enemyAt(100, 120)] };
  const next = tapGame(state, 100, 120);
  assert.deepEqual(next.effects, [{ x: 100, y: 120, radius: 20, age: 0 }]);
});

test("a first tap on a tough enemy adds no effect", () => {
  const tough = { x: 100, y: 100, radius: 26, speed: 42, hp: 2, tough: true };
  const next = tapGame({ ...createGame(), enemies: [tough] }, 100, 100);
  assert.deepEqual(next.effects, []);
});

test("the bomb adds one effect per enemy it kills", () => {
  const state = {
    ...createGame(),
    power: 100,
    enemies: [enemyAt(100, 100), enemyAt(120, 100)],
  };
  const next = tapGame(state, bombCenter.x, bombCenter.y);
  assert.equal(next.effects.length, 2);
  assert.deepEqual(
    next.effects.map((effect) => [effect.x, effect.y]),
    [
      [100, 100],
      [120, 100],
    ],
  );
});

test("updateGame still ages and removes effects while the game is over", () => {
  const state = {
    ...createGame(true, 0),
    gameOver: true,
    gameOverTimer: 0.7,
    effects: [{ x: 1, y: 2, radius: 20, age: 0.25 }],
  };
  const next = updateGame(state, 0.1, () => 0.5);
  assert.deepEqual(next.effects, []);
});
