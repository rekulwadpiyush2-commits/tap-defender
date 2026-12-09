import {
  BOMB_BUTTON_HEIGHT,
  BOMB_BUTTON_WIDTH,
  BOMB_BUTTON_X,
  BOMB_BUTTON_Y,
  GAME_OVER_TAP_DELAY,
  LIVES,
  PLAY_AGAIN_HEIGHT,
  PLAY_AGAIN_WIDTH,
  PLAY_AGAIN_X,
  PLAY_AGAIN_Y,
  POWER_PER_KILL,
  SCORE_PER_KILL,
  START_BUTTON_HEIGHT,
  START_BUTTON_WIDTH,
  START_BUTTON_X,
  START_BUTTON_Y,
  TOUGH_SCORE_PER_KILL,
} from "../config.js";
import {
  createEnemy,
  findTappedEnemy,
  hasReachedHero,
  moveEnemy,
} from "./enemies.js";
import { shouldSpawnTough, speedAt, spawnIntervalAt } from "./difficulty.js";
import { addEffect, ageEffects } from "./effects.js";
import { addPower, isBombReady } from "./power.js";
import { pickSide } from "./spawn.js";

export function createGame(started = true, best = 0) {
  return {
    enemies: [],
    spawnTimer: 0,
    score: 0,
    lives: LIVES,
    power: 0,
    started,
    best,
    newBest: false,
    gameOver: false,
    gameOverTimer: 0,
    elapsed: 0,
    events: [],
    effects: [],
  };
}

function startGame(best) {
  return { ...createGame(true, best), events: ["start"] };
}

function spawnEnemy(state, random, speed, tough) {
  const side = pickSide(random);
  state.enemies.push(createEnemy(side, random, speed, tough));
}

function insidePlayAgain(x, y) {
  return (
    x >= PLAY_AGAIN_X &&
    x <= PLAY_AGAIN_X + PLAY_AGAIN_WIDTH &&
    y >= PLAY_AGAIN_Y &&
    y <= PLAY_AGAIN_Y + PLAY_AGAIN_HEIGHT
  );
}

function insideBombButton(x, y) {
  return (
    x >= BOMB_BUTTON_X &&
    x <= BOMB_BUTTON_X + BOMB_BUTTON_WIDTH &&
    y >= BOMB_BUTTON_Y &&
    y <= BOMB_BUTTON_Y + BOMB_BUTTON_HEIGHT
  );
}

function insideStartButton(x, y) {
  return (
    x >= START_BUTTON_X &&
    x <= START_BUTTON_X + START_BUTTON_WIDTH &&
    y >= START_BUTTON_Y &&
    y <= START_BUTTON_Y + START_BUTTON_HEIGHT
  );
}

export function updateGame(state, dt, random) {
  if (!state.started) return state;

  if (state.gameOver) {
    return {
      ...state,
      gameOverTimer: state.gameOverTimer + dt,
      effects: ageEffects(state.effects, dt),
    };
  }

  const next = {
    ...state,
    enemies: state.enemies.slice(),
    spawnTimer: state.spawnTimer + dt,
    elapsed: state.elapsed + dt,
  };

  let interval = spawnIntervalAt(next.elapsed);
  while (next.spawnTimer >= interval) {
    next.spawnTimer -= interval;
    const tough = shouldSpawnTough(next.elapsed, random);
    spawnEnemy(next, random, speedAt(next.elapsed), tough);
    interval = spawnIntervalAt(next.elapsed);
  }

  let lives = next.lives;
  const events = next.events.slice();
  const survivors = [];

  for (const enemy of next.enemies) {
    const moved = moveEnemy(enemy, dt);
    if (hasReachedHero(moved)) {
      if (lives > 0) {
        lives -= 1;
        events.push(lives > 0 ? "lifeLost" : "gameOver");
      }
    } else {
      survivors.push(moved);
    }
  }

  const gameOver = lives <= 0;
  const beatBest = gameOver && next.score > next.best;

  return {
    ...next,
    enemies: survivors,
    lives: Math.max(0, lives),
    gameOver,
    best: beatBest ? next.score : next.best,
    newBest: beatBest,
    events,
    effects: ageEffects(next.effects, dt),
  };
}

export function tapGame(state, x, y) {
  if (!state.started) {
    if (insideStartButton(x, y)) return startGame(state.best);
    return state;
  }

  if (state.gameOver) {
    if (state.gameOverTimer < GAME_OVER_TAP_DELAY) return state;
    if (insidePlayAgain(x, y)) return startGame(state.best);
    return state;
  }

  if (insideBombButton(x, y)) return bombGame(state);

  const index = findTappedEnemy(state.enemies, x, y);
  if (index === -1) return state;

  const enemies = state.enemies.slice();
  const enemy = enemies[index];
  const hp = (enemy.hp ?? 1) - 1;

  if (hp > 0) {
    enemies[index] = { ...enemy, hp };
    return { ...state, enemies, events: [...state.events, "hurt"] };
  }

  enemies.splice(index, 1);
  const points = enemy.tough ? TOUGH_SCORE_PER_KILL : SCORE_PER_KILL;

  return {
    ...state,
    enemies,
    score: state.score + points,
    power: addPower(state.power, POWER_PER_KILL),
    events: [...state.events, "kill"],
    effects: addEffect(state.effects, enemy),
  };
}

export function bombGame(state) {
  if (state.gameOver || !isBombReady(state.power)) return state;

  let score = state.score;
  let effects = state.effects;
  for (const enemy of state.enemies) {
    score += enemy.tough ? TOUGH_SCORE_PER_KILL : SCORE_PER_KILL;
    effects = addEffect(effects, enemy);
  }

  return {
    ...state,
    enemies: [],
    score,
    power: 0,
    events: [...state.events, "bomb"],
    effects,
  };
}
