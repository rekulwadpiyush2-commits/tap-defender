import test from "node:test";
import assert from "node:assert/strict";

import { createGame, tapGame } from "../src/logic/game.js";

const enemyAt = (x, y) => ({ x, y, radius: 20, speed: 60 });

test("tapGame removes the tapped enemy and adds 10 to the score", () => {
  const state = { ...createGame(), enemies: [enemyAt(100, 100)] };
  const next = tapGame(state, 100, 100);
  assert.equal(next.enemies.length, 0);
  assert.equal(next.score, 10);
});

test("tapGame on empty space leaves the state unchanged", () => {
  const state = { ...createGame(), enemies: [enemyAt(100, 100)] };
  const next = tapGame(state, 300, 600);
  assert.equal(next, state);
  assert.equal(next.score, 0);
  assert.equal(next.enemies.length, 1);
});
