import {
  COLOR_BACKGROUND,
  COLOR_BUTTON,
  COLOR_ENEMY,
  COLOR_ENEMY_TOUGH,
  COLOR_ENEMY_TOUGH_HURT,
  COLOR_HEART_LOST,
  COLOR_HERO,
  COLOR_OVERLAY,
  COLOR_TEXT,
  GAME_OVER_SCORE_SIZE,
  GAME_OVER_TITLE_SIZE,
  HEART_TEXT_SIZE,
  HERO_RADIUS,
  HERO_X,
  HERO_Y,
  LIVES,
  PLAY_AGAIN_HEIGHT,
  PLAY_AGAIN_TEXT_SIZE,
  PLAY_AGAIN_WIDTH,
  PLAY_AGAIN_X,
  PLAY_AGAIN_Y,
  PLAY_AREA_HEIGHT,
  PLAY_AREA_WIDTH,
  SCORE_TEXT_SIZE,
  SCORE_TEXT_X,
  SCORE_TEXT_Y,
} from "./config.js";

function drawHearts(ctx, lives) {
  const gap = HEART_TEXT_SIZE * 1.4;
  const right = PLAY_AREA_WIDTH - SCORE_TEXT_X;

  ctx.font = `${HEART_TEXT_SIZE}px system-ui, sans-serif`;
  ctx.textAlign = "right";
  ctx.textBaseline = "top";

  for (let i = 0; i < LIVES; i += 1) {
    ctx.fillStyle = i < lives ? COLOR_ENEMY : COLOR_HEART_LOST;
    ctx.fillText("♥", right - i * gap, SCORE_TEXT_Y);
  }
}

function drawGameOver(ctx, score) {
  ctx.fillStyle = COLOR_OVERLAY;
  ctx.fillRect(0, 0, PLAY_AREA_WIDTH, PLAY_AREA_HEIGHT);

  ctx.fillStyle = COLOR_TEXT;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  ctx.font = `${GAME_OVER_TITLE_SIZE}px system-ui, sans-serif`;
  ctx.fillText("Game Over", PLAY_AREA_WIDTH / 2, 280);

  ctx.font = `${GAME_OVER_SCORE_SIZE}px system-ui, sans-serif`;
  ctx.fillText(`Score: ${score}`, PLAY_AREA_WIDTH / 2, 330);

  ctx.fillStyle = COLOR_BUTTON;
  ctx.fillRect(PLAY_AGAIN_X, PLAY_AGAIN_Y, PLAY_AGAIN_WIDTH, PLAY_AGAIN_HEIGHT);

  ctx.fillStyle = COLOR_TEXT;
  ctx.font = `${PLAY_AGAIN_TEXT_SIZE}px system-ui, sans-serif`;
  ctx.fillText(
    "Play again",
    PLAY_AGAIN_X + PLAY_AGAIN_WIDTH / 2,
    PLAY_AGAIN_Y + PLAY_AGAIN_HEIGHT / 2,
  );
}

// Drawing only: clears the canvas and paints the current state.
export function draw(ctx, state) {
  ctx.fillStyle = COLOR_BACKGROUND;
  ctx.fillRect(0, 0, PLAY_AREA_WIDTH, PLAY_AREA_HEIGHT);

  ctx.fillStyle = COLOR_HERO;
  ctx.beginPath();
  ctx.arc(HERO_X, HERO_Y, HERO_RADIUS, 0, Math.PI * 2);
  ctx.fill();

  for (const enemy of state.enemies) {
    if (!enemy.tough) {
      ctx.fillStyle = COLOR_ENEMY;
    } else {
      ctx.fillStyle = (enemy.hp ?? 2) <= 1 ? COLOR_ENEMY_TOUGH_HURT : COLOR_ENEMY_TOUGH;
    }
    ctx.beginPath();
    ctx.arc(enemy.x, enemy.y, enemy.radius, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = COLOR_TEXT;
  ctx.font = `${SCORE_TEXT_SIZE}px system-ui, sans-serif`;
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.fillText(`Score: ${state.score}`, SCORE_TEXT_X, SCORE_TEXT_Y);

  drawHearts(ctx, state.lives);

  if (state.gameOver) {
    drawGameOver(ctx, state.score);
  }
}
