import test from "node:test";
import assert from "node:assert/strict";

import { createGame, tapGame, updateGame } from "../src/logic/game.js";
import {
  BOMB_BUTTON_HEIGHT,
  BOMB_BUTTON_WIDTH,
  BOMB_BUTTON_X,
  BOMB_BUTTON_Y,
  HERO_X,
  HERO_Y,
  PLAY_AGAIN_HEIGHT,
  PLAY_AGAIN_WIDTH,
  PLAY_AGAIN_X,
  PLAY_AGAIN_Y,
  START_BUTTON_HEIGHT,
  START_BUTTON_WIDTH,
  START_BUTTON_X,
  START_BUTTON_Y,
} from "../src/config.js";

const enemyAt = (x, y) => ({ x, y, radius: 20, speed: 60 });
const buttonCenter = {
  x: PLAY_AGAIN_X + PLAY_AGAIN_WIDTH / 2,
  y: PLAY_AGAIN_Y + PLAY_AGAIN_HEIGHT / 2,
};
const startCenter = {
  x: START_BUTTON_X + START_BUTTON_WIDTH / 2,
  y: START_BUTTON_Y + START_BUTTON_HEIGHT / 2,
};
const bombCenter = {
  x: BOMB_BUTTON_X + BOMB_BUTTON_WIDTH / 2,
  y: BOMB_BUTTON_Y + BOMB_BUTTON_HEIGHT / 2,
};

test("an enemy reaching the hero costs exactly 1 life and is removed", () => {
  const state = { ...createGame(), enemies: [enemyAt(HERO_X + 10, HERO_Y)] };
  const next = updateGame(state, 0.016, () => 0.5);
  assert.equal(next.lives, 2);
  assert.equal(next.enemies.length, 0);
});

test("losing the third life sets gameOver", () => {
  const state = {
    ...createGame(),
    lives: 1,
    enemies: [enemyAt(HERO_X + 10, HERO_Y)],
  };
  const next = updateGame(state, 0.016, () => 0.5);
  assert.equal(next.lives, 0);
  assert.equal(next.gameOver, true);
});

test("while gameOver, updateGame freezes enemies and only advances the timer", () => {
  const state = {
    ...createGame(),
    gameOver: true,
    gameOverTimer: 0,
    enemies: [enemyAt(100, 100)],
  };
  const next = updateGame(state, 0.5, () => {
    throw new Error("must not spawn while game over");
  });
  assert.equal(next.enemies.length, 1);
  assert.equal(next.enemies[0].x, 100);
  assert.equal(next.score, 0);
  assert.equal(next.gameOverTimer, 0.5);
});

test("a tap in the first 0.6 s of game over does nothing, even on the button", () => {
  const state = { ...createGame(), gameOver: true, gameOverTimer: 0.3 };
  assert.equal(tapGame(state, buttonCenter.x, buttonCenter.y), state);
});

test("a tap on the button after the delay starts a fresh game", () => {
  const state = {
    ...createGame(),
    gameOver: true,
    gameOverTimer: 0.7,
    score: 90,
    lives: 0,
    enemies: [enemyAt(50, 50)],
  };
  const next = tapGame(state, buttonCenter.x, buttonCenter.y);
  assert.deepEqual(next, { ...createGame(), events: ["start"] });
});

test("a tap outside the button after the delay changes nothing", () => {
  const state = { ...createGame(), gameOver: true, gameOverTimer: 0.7 };
  assert.equal(tapGame(state, 10, 10), state);
});

test("killing an enemy while alive still removes it and adds 10", () => {
  const state = { ...createGame(), enemies: [enemyAt(100, 100)] };
  const next = tapGame(state, 100, 100);
  assert.equal(next.enemies.length, 0);
  assert.equal(next.score, 10);
});

test("a tap on empty space while alive leaves the state unchanged", () => {
  const state = { ...createGame(), enemies: [enemyAt(100, 100)] };
  const next = tapGame(state, 300, 600);
  assert.equal(next, state);
  assert.equal(next.score, 0);
});

test("updateGame advances elapsed while alive but not while game over", () => {
  const alive = updateGame(createGame(), 0.5, () => 0.5);
  assert.equal(alive.elapsed, 0.5);

  const over = updateGame(
    { ...createGame(), gameOver: true, elapsed: 4 },
    0.5,
    () => 0.5,
  );
  assert.equal(over.elapsed, 4);
});

test("new enemies spawn at the current speed, old ones keep theirs", () => {
  const state = {
    ...createGame(),
    elapsed: 30,
    spawnTimer: 1.15,
    enemies: [enemyAt(100, 100)],
  };
  const next = updateGame(state, 0.1, () => 0.5);
  const speeds = next.enemies.map((enemy) => enemy.speed).sort((a, b) => a - b);
  assert.deepEqual(speeds, [60, 75]);
});

test("first tap on a tough enemy only removes one hit point", () => {
  const tough = { x: 100, y: 100, radius: 26, speed: 42, hp: 2, tough: true };
  const state = { ...createGame(), enemies: [tough] };
  const next = tapGame(state, 100, 100);
  assert.equal(next.enemies.length, 1);
  assert.equal(next.enemies[0].hp, 1);
  assert.equal(next.score, 0);
});

test("second tap on a tough enemy kills it for 25 points", () => {
  const hurt = { x: 100, y: 100, radius: 26, speed: 42, hp: 1, tough: true };
  const state = { ...createGame(), enemies: [hurt] };
  const next = tapGame(state, 100, 100);
  assert.equal(next.enemies.length, 0);
  assert.equal(next.score, 25);
});

test("killing a normal enemy adds exactly 10 power", () => {
  const state = { ...createGame(), enemies: [enemyAt(100, 100)] };
  const next = tapGame(state, 100, 100);
  assert.equal(next.power, 10);
});

test("a first tap on a tough enemy (damage only) adds no power", () => {
  const tough = { x: 100, y: 100, radius: 26, speed: 42, hp: 2, tough: true };
  const state = { ...createGame(), enemies: [tough] };
  const next = tapGame(state, 100, 100);
  assert.equal(next.power, 0);
});

test("a full bar bomb clears 2 normal and 1 tough enemy for 45 points", () => {
  const tough = { x: 140, y: 100, radius: 26, speed: 42, hp: 2, tough: true };
  const state = {
    ...createGame(),
    power: 100,
    enemies: [enemyAt(100, 100), enemyAt(120, 100), tough],
  };
  const next = tapGame(state, bombCenter.x, bombCenter.y);
  assert.equal(next.enemies.length, 0);
  assert.equal(next.score, 45);
  assert.equal(next.power, 0);
});

test("a bomb tap with a not-full bar changes nothing and spares a covered enemy", () => {
  const state = {
    ...createGame(),
    power: 90,
    enemies: [enemyAt(bombCenter.x, bombCenter.y)],
  };
  assert.equal(tapGame(state, bombCenter.x, bombCenter.y), state);
});

test("the bomb does nothing when gameOver is true", () => {
  const state = {
    ...createGame(),
    gameOver: true,
    gameOverTimer: 0.7,
    power: 100,
    enemies: [enemyAt(100, 100)],
  };
  assert.equal(tapGame(state, bombCenter.x, bombCenter.y), state);
});

test("before start, updateGame and taps outside the Start button do nothing", () => {
  const state = createGame(false, 12);
  const frozen = updateGame(state, 1, () => {
    throw new Error("must not spawn before start");
  });
  assert.equal(frozen, state);
  assert.equal(tapGame(state, 10, 10), state);
});

test("a tap on the Start button starts a game and keeps the best score", () => {
  const next = tapGame(createGame(false, 42), startCenter.x, startCenter.y);
  assert.equal(next.started, true);
  assert.equal(next.best, 42);
  assert.equal(next.score, 0);
  assert.equal(next.elapsed, 0);
});

test("game over records a new best only when the score is higher", () => {
  const better = {
    ...createGame(true, 10),
    score: 30,
    lives: 1,
    enemies: [enemyAt(HERO_X + 10, HERO_Y)],
  };
  const higher = updateGame(better, 0.016, () => 0.5);
  assert.equal(higher.best, 30);
  assert.equal(higher.newBest, true);

  const lowerState = {
    ...createGame(true, 50),
    score: 20,
    lives: 1,
    enemies: [enemyAt(HERO_X + 10, HERO_Y)],
  };
  const lower = updateGame(lowerState, 0.016, () => 0.5);
  assert.equal(lower.best, 50);
  assert.equal(lower.newBest, false);
});

test("Play again keeps the best score", () => {
  const state = {
    ...createGame(true, 40),
    gameOver: true,
    gameOverTimer: 0.7,
    score: 40,
  };
  const next = tapGame(state, buttonCenter.x, buttonCenter.y);
  assert.equal(next.started, true);
  assert.equal(next.best, 40);
  assert.equal(next.gameOver, false);
});

test("taps record kill, hurt, or no event at all", () => {
  const killState = { ...createGame(), enemies: [enemyAt(100, 100)] };
  assert.deepEqual(tapGame(killState, 100, 100).events, ["kill"]);

  const tough = { x: 100, y: 100, radius: 26, speed: 42, hp: 2, tough: true };
  const hurtState = { ...createGame(), enemies: [tough] };
  assert.deepEqual(tapGame(hurtState, 100, 100).events, ["hurt"]);

  const missState = { ...createGame(), enemies: [enemyAt(100, 100)] };
  assert.deepEqual(tapGame(missState, 300, 300).events, []);
});

test("the bomb adds exactly one bomb event", () => {
  const state = {
    ...createGame(),
    power: 100,
    enemies: [enemyAt(100, 100), enemyAt(120, 100)],
  };
  const next = tapGame(state, bombCenter.x, bombCenter.y);
  assert.deepEqual(next.events, ["bomb"]);
});

test("a life lost records lifeLost, the last life records gameOver instead", () => {
  const state = { ...createGame(), enemies: [enemyAt(HERO_X + 10, HERO_Y)] };
  const next = updateGame(state, 0.016, () => 0.5);
  assert.deepEqual(next.events, ["lifeLost"]);

  const last = updateGame(
    { ...createGame(), lives: 1, enemies: [enemyAt(HERO_X + 10, HERO_Y)] },
    0.016,
    () => 0.5,
  );
  assert.deepEqual(last.events, ["gameOver"]);
});

test("Start and Play again both return a fresh game with a start event", () => {
  const started = tapGame(createGame(false, 7), startCenter.x, startCenter.y);
  assert.deepEqual(started.events, ["start"]);

  const again = tapGame(
    { ...createGame(true, 7), gameOver: true, gameOverTimer: 0.7 },
    buttonCenter.x,
    buttonCenter.y,
  );
  assert.deepEqual(again.events, ["start"]);
});
