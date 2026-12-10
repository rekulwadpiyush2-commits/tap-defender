import {
  BOSS_SCORE,
  ENEMY_HIT_POINTS,
  ENEMY_RADIUS,
  FAST_RADIUS,
  FAST_SCORE,
  FAST_SPEED_FACTOR,
  HERO_X,
  HERO_Y,
  HERO_RADIUS,
  SCORE_PER_KILL,
  START_SPEED,
  TAP_FORGIVENESS,
  TOUGH_ENEMY_HIT_POINTS,
  TOUGH_ENEMY_RADIUS,
  TOUGH_ENEMY_SPEED_FACTOR,
  TOUGH_SCORE_PER_KILL,
} from "../config.js";
import { spawnPosition } from "./spawn.js";

export function createEnemy(side, random, speed = START_SPEED, tough = false, fast = false) {
  const { x, y } = spawnPosition(side, random);

  if (fast) {
    return {
      x,
      y,
      radius: FAST_RADIUS,
      speed: speed * FAST_SPEED_FACTOR,
      hp: ENEMY_HIT_POINTS,
      tough: false,
      fast: true,
    };
  }

  if (tough) {
    return {
      x,
      y,
      radius: TOUGH_ENEMY_RADIUS,
      speed: speed * TOUGH_ENEMY_SPEED_FACTOR,
      hp: TOUGH_ENEMY_HIT_POINTS,
      tough: true,
      fast: false,
    };
  }

  return {
    x,
    y,
    radius: ENEMY_RADIUS,
    speed,
    hp: ENEMY_HIT_POINTS,
    tough: false,
    fast: false,
  };
}

// Score for killing this enemy, by kind.
export function pointsFor(enemy) {
  if (enemy.boss) return BOSS_SCORE;
  if (enemy.tough) return TOUGH_SCORE_PER_KILL;
  if (enemy.fast) return FAST_SCORE;
  return SCORE_PER_KILL;
}

// Move straight toward the hero center, never past it.
export function moveEnemy(enemy, dt) {
  const dx = HERO_X - enemy.x;
  const dy = HERO_Y - enemy.y;
  const distance = Math.hypot(dx, dy);
  const step = enemy.speed * dt;

  if (distance === 0 || step >= distance) {
    return { ...enemy, x: HERO_X, y: HERO_Y };
  }

  return {
    ...enemy,
    x: enemy.x + (dx / distance) * step,
    y: enemy.y + (dy / distance) * step,
  };
}

export function hasReachedHero(enemy) {
  const dx = enemy.x - HERO_X;
  const dy = enemy.y - HERO_Y;
  return Math.hypot(dx, dy) < HERO_RADIUS + enemy.radius;
}

// Index of the closest enemy under the tap, or -1 when nothing is close enough.
export function findTappedEnemy(enemies, x, y) {
  let bestIndex = -1;
  let bestDistance = Infinity;

  enemies.forEach((enemy, index) => {
    const distance = Math.hypot(enemy.x - x, enemy.y - y);
    if (distance <= enemy.radius + TAP_FORGIVENESS && distance < bestDistance) {
      bestDistance = distance;
      bestIndex = index;
    }
  });

  return bestIndex;
}
