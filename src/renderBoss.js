import {
  BOSS_BAR_BACK_COLOR,
  BOSS_BAR_FILL_COLOR,
  BOSS_BAR_HEIGHT,
  BOSS_BAR_OFFSET,
} from "./config.js";

// Health bar above a boss: background plus a fill proportional to hp / maxHp.
export function drawBossBar(ctx, enemy) {
  const width = enemy.radius * 2;
  const x = enemy.x - enemy.radius;
  const y = enemy.y - enemy.radius - BOSS_BAR_OFFSET - BOSS_BAR_HEIGHT;

  ctx.fillStyle = BOSS_BAR_BACK_COLOR;
  ctx.fillRect(x, y, width, BOSS_BAR_HEIGHT);

  const ratio = Math.max(0, Math.min(enemy.hp / enemy.maxHp, 1));
  if (ratio > 0) {
    ctx.fillStyle = BOSS_BAR_FILL_COLOR;
    ctx.fillRect(x, y, width * ratio, BOSS_BAR_HEIGHT);
  }
}
