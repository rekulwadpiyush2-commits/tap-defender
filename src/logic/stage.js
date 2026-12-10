import {
  BOSS_HP,
  STAGE_BACKGROUNDS,
  STAGE_BOSS_HP_STEP,
  STAGE_INTERVAL_MIN_FACTOR,
  STAGE_INTERVAL_STEP,
  STAGE_SPEED_STEP,
} from "../config.js";

export function stageSpeedFactor(stage) {
  return 1 + STAGE_SPEED_STEP * (stage - 1);
}

export function stageIntervalFactor(stage) {
  return Math.max(STAGE_INTERVAL_MIN_FACTOR, 1 - STAGE_INTERVAL_STEP * (stage - 1));
}

export function bossHpFor(stage) {
  return BOSS_HP + STAGE_BOSS_HP_STEP * (stage - 1);
}

export function stageBackground(stage) {
  return STAGE_BACKGROUNDS[(stage - 1) % STAGE_BACKGROUNDS.length];
}
