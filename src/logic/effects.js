import { POP_DURATION } from "../config.js";

// Starts one pop effect at the dead enemy's position and size.
export function addEffect(effects, enemy) {
  return [...effects, { x: enemy.x, y: enemy.y, radius: enemy.radius, age: 0 }];
}

// Advances every effect and drops the ones that have finished popping.
export function ageEffects(effects, dt) {
  return effects
    .map((effect) => ({ ...effect, age: effect.age + dt }))
    .filter((effect) => effect.age < POP_DURATION);
}

// How far the pop is through its life, clamped to 0..1.
export function popProgress(effect) {
  return Math.max(0, Math.min(effect.age / POP_DURATION, 1));
}
