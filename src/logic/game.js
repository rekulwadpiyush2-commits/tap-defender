import { SCORE_PER_KILL, START_SPAWN_INTERVAL } from "../config.js";
import {
  createEnemy,
  findTappedEnemy,
  hasReachedHero,
  moveEnemy,
} from "./enemies.js";
import { pickSide } from "./spawn.js";

export function createGame() {
  return { enemies: [], spawnTimer: 0, score: 0 };
}

function spawnEnemy(state, random) {
  const side = pickSide(random);
  state.enemies.push(createEnemy(side, random));
}

export function updateGame(state, dt, random) {
  const next = {
    ...state,
    enemies: state.enemies.slice(),
    spawnTimer: state.spawnTimer + dt,
  };

  while (next.spawnTimer >= START_SPAWN_INTERVAL) {
    next.spawnTimer -= START_SPAWN_INTERVAL;
    spawnEnemy(next, random);
  }

  next.enemies = next.enemies
    .map((enemy) => moveEnemy(enemy, dt))
    .filter((enemy) => !hasReachedHero(enemy));

  return next;
}

export function tapGame(state, x, y) {
  const index = findTappedEnemy(state.enemies, x, y);
  if (index === -1) return state;

  const enemies = state.enemies.slice();
  enemies.splice(index, 1);

  return { ...state, enemies, score: state.score + SCORE_PER_KILL };
}
