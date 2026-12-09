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
  TOUGH_SCORE_PER_KILL,
} from "../config.js";
import {
  createEnemy,
  findTappedEnemy,
  hasReachedHero,
  moveEnemy,
} from "./enemies.js";
import { shouldSpawnTough, speedAt, spawnIntervalAt } from "./difficulty.js";
import { addPower, isBombReady } from "./power.js";
import { pickSide } from "./spawn.js";

export function createGame() {
  return {
    enemies: [],
    spawnTimer: 0,
    score: 0,
    lives: LIVES,
    power: 0,
    gameOver: false,
    gameOverTimer: 0,
    elapsed: 0,
  };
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

export function updateGame(state, dt, random) {
  if (state.gameOver) {
    return { ...state, gameOverTimer: state.gameOverTimer + dt };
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
  const survivors = [];

  for (const enemy of next.enemies) {
    const moved = moveEnemy(enemy, dt);
    if (hasReachedHero(moved)) {
      lives -= 1;
    } else {
      survivors.push(moved);
    }
  }

  return {
    ...next,
    enemies: survivors,
    lives: Math.max(0, lives),
    gameOver: lives <= 0,
  };
}

export function tapGame(state, x, y) {
  if (state.gameOver) {
    if (state.gameOverTimer < GAME_OVER_TAP_DELAY) return state;
    if (insidePlayAgain(x, y)) return createGame();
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
    return { ...state, enemies };
  }

  enemies.splice(index, 1);
  const points = enemy.tough ? TOUGH_SCORE_PER_KILL : SCORE_PER_KILL;

  return {
    ...state,
    enemies,
    score: state.score + points,
    power: addPower(state.power, POWER_PER_KILL),
  };
}

export function bombGame(state) {
  if (state.gameOver || !isBombReady(state.power)) return state;

  let score = state.score;
  for (const enemy of state.enemies) {
    score += enemy.tough ? TOUGH_SCORE_PER_KILL : SCORE_PER_KILL;
  }

  return { ...state, enemies: [], score, power: 0 };
}
