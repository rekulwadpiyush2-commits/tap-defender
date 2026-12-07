import {
  MAX_SPEED,
  MIN_SPAWN_INTERVAL,
  SPAWN_INTERVAL_STEP,
  SPAWN_INTERVAL_STEP_INTERVAL,
  SPEED_STEP,
  SPEED_STEP_INTERVAL,
  START_SPAWN_INTERVAL,
  START_SPEED,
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
