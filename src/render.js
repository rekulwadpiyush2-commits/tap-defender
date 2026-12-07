import {
  COLOR_BACKGROUND,
  COLOR_ENEMY,
  COLOR_HERO,
  HERO_RADIUS,
  HERO_X,
  HERO_Y,
  PLAY_AREA_WIDTH,
  PLAY_AREA_HEIGHT,
} from "./config.js";

// Drawing only: clears the canvas and paints the current state.
export function draw(ctx, state) {
  ctx.fillStyle = COLOR_BACKGROUND;
  ctx.fillRect(0, 0, PLAY_AREA_WIDTH, PLAY_AREA_HEIGHT);

  ctx.fillStyle = COLOR_HERO;
  ctx.beginPath();
  ctx.arc(HERO_X, HERO_Y, HERO_RADIUS, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = COLOR_ENEMY;
  for (const enemy of state.enemies) {
    ctx.beginPath();
    ctx.arc(enemy.x, enemy.y, enemy.radius, 0, Math.PI * 2);
    ctx.fill();
  }
}
