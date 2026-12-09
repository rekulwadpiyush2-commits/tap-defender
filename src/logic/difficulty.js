import {
  FAST_CHANCE,
  FAST_START_TIME,
  MAX_SPEED,
  MIN_SPAWN_INTERVAL,
  SPAWN_INTERVAL_STEP,
  SPAWN_INTERVAL_STEP_INTERVAL,
  SPEED_STEP,
  SPEED_STEP_INTERVAL,
  START_SPAWN_INTERVAL,
  START_SPEED,
  TOUGH_ENEMY_CHANCE,
  TOUGH_ENEMY_START_TIME,
} from "../config.js";

// Every full step interval, speed goes up; never above the max.
export function speedAt(elapsed) {
  const steps = Math.floor(elapsed / SPEED_STEP_INTERVAL);
  return Math.min(START_SPEED + SPEED_STEP * steps, MAX_SPEED);
}

// Every full step interval, the gap between spawns shrinks; never below the min.
export function spawnIntervalAt(elapsed) {
  const steps = Math.floor(elapsed / SPAWN_INTERVAL_STEP_INTERVAL);
  const interval = START_SPAWN_INTERVAL - SPAWN_INTERVAL_STEP * steps;
  return Math.max(Math.round(interval * 1000) / 1000, MIN_SPAWN_INTERVAL);
}

// Tough enemies only appear after their start time, and only on a lucky roll.
export function shouldSpawnTough(elapsed, random) {
  return elapsed >= TOUGH_ENEMY_START_TIME && random() < TOUGH_ENEMY_CHANCE;
}

// One roll picks the kind: tough range first, then the fast range.
export function pickEnemyKind(elapsed, random) {
  const roll = random();
  const fastStart = TOUGH_ENEMY_CHANCE;
  const fastEnd = TOUGH_ENEMY_CHANCE + FAST_CHANCE;

  if (elapsed >= TOUGH_ENEMY_START_TIME && roll < TOUGH_ENEMY_CHANCE) {
    return "tough";
  }

  if (elapsed >= FAST_START_TIME && roll >= fastStart && roll < fastEnd) {
    return "fast";
  }

  return "normal";
}
