import { POWER_MAX } from "../config.js";

// Adds power for a kill, never going above the max.
export function addPower(power, amount) {
  return Math.min(power + amount, POWER_MAX);
}

// The bomb is ready only when the bar is completely full.
export function isBombReady(power) {
  return power === POWER_MAX;
}
