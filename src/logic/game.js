import {
  GAME_OVER_TAP_DELAY,
  LIVES,
  PLAY_AGAIN_HEIGHT,
  PLAY_AGAIN_WIDTH,
  PLAY_AGAIN_X,
  PLAY_AGAIN_Y,
  SCORE_PER_KILL,
  START_SPAWN_INTERVAL,
} from "../config.js";
import {
  createEnemy,
  findTappedEnemy,
  hasReachedHero,
  moveEnemy,
} from "./enemies.js";
import { pickSide } from "./spawn.js";

export function createGame() {
  return {
    enemies: [],
    spawnTimer: 0,
    score: 0,
    lives: LIVES,
    gameOver: false,
    gameOverTimer: 0,
  };
}

function spawnEnemy(state, random) {
  const side = pickSide(random);
  state.enemies.push(createEnemy(side, random));
}

function insidePlayAgain(x, y) {
  return (
    x >= PLAY_AGAIN_X &&
    x <= PLAY_AGAIN_X + PLAY_AGAIN_WIDTH &&
    y >= PLAY_AGAIN_Y &&
    y <= PLAY_AGAIN_Y + PLAY_AGAIN_HEIGHT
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
  };

  while (next.spawnTimer >= START_SPAWN_INTERVAL) {
    next.spawnTimer -= START_SPAWN_INTERVAL;
    spawnEnemy(next, random);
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

  const index = findTappedEnemy(state.enemies, x, y);
  if (index === -1) return state;

  const enemies = state.enemies.slice();
  enemies.splice(index, 1);

  return { ...state, enemies, score: state.score + SCORE_PER_KILL };
}
