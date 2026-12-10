import {
  BOSS_RADIUS,
  BOSS_SCORE_STEP,
  BOSS_SPEED,
  BOSS_HERO_DAMAGE,
} from "../config.js";
import { bossHpFor } from "./stage.js";
import { allowedDropTypes } from "./drops.js";
import { spawnPosition } from "./spawn.js";

// A boss is an enemy with lots of hit points and a health bar.
export function createBoss(side, random, stage = 1) {
  const { x, y } = spawnPosition(side, random, BOSS_RADIUS);
  const hp = bossHpFor(stage);
  return {
    x,
    y,
    radius: BOSS_RADIUS,
    speed: BOSS_SPEED,
    hp,
    maxHp: hp,
    boss: true,
    tough: false,
    fast: false,
  };
}

export function isBossActive(enemies) {
  return enemies.some((enemy) => enemy.boss === true);
}

// A boss is due at the threshold, but only one can be on screen at a time.
export function bossDue(score, nextBossScore, enemies) {
  return score >= nextBossScore && !isBossActive(enemies);
}

export function nextBossScoreAfter(score) {
  return (Math.floor(score / BOSS_SCORE_STEP) + 1) * BOSS_SCORE_STEP;
}

export function heroDamage(enemy) {
  return enemy.boss ? BOSS_HERO_DAMAGE : 1;
}

// A boss always drops a reward that is useful right now.
export function bossRewardType(random, lives) {
  const types = allowedDropTypes(lives);
  return types[Math.floor(random() * types.length)];
}
