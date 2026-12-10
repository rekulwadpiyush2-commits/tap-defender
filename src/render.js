import {
  BOMB_BUTTON_HEIGHT,
  BOMB_BUTTON_WIDTH,
  BOMB_BUTTON_X,
  BOMB_BUTTON_Y,
  BOMB_TEXT_SIZE,
  BOSS_EMOJI,
  COLOR_BOMB_NOT_READY,
  COLOR_BOMB_NOT_READY_TEXT,
  COLOR_BOMB_READY,
  COLOR_BOMB_READY_TEXT,
  COLOR_BUTTON,
  COLOR_ENEMY,
  COLOR_GOLD,
  COLOR_HEART_LOST,
  COLOR_OVERLAY,
  COLOR_POWER_BAR_BACKGROUND,
  COLOR_POWER_BAR_FILL,
  COLOR_TEXT,
  DROP_BLINK_TIME,
  DROP_FADED_ALPHA,
  DROP_LIFETIME,
  EMOJI_FONT_FAMILY,
  EMOJI_FONT_SCALE,
  ENEMY_EMOJI,
  FAST_EMOJI,
  GAME_OVER_BEST_TEXT_SIZE,
  GAME_OVER_BEST_Y,
  GAME_OVER_SCORE_SIZE,
  GAME_OVER_TITLE_SIZE,
  HEAL_EMOJI,
  HEART_TEXT_SIZE,
  HERO_EMOJI,
  HERO_RADIUS,
  HERO_X,
  HERO_Y,
  HURT_ALPHA,
  LIVES,
  MUTE_BUTTON_HEIGHT,
  MUTE_BUTTON_WIDTH,
  MUTE_BUTTON_X,
  MUTE_BUTTON_Y,
  MUTE_TEXT_SIZE,
  NEW_BEST_TEXT,
  NEW_BEST_TEXT_SIZE,
  NEW_BEST_Y,
  PLAY_AGAIN_HEIGHT,
  PLAY_AGAIN_TEXT_SIZE,
  PLAY_AGAIN_WIDTH,
  PLAY_AGAIN_X,
  PLAY_AGAIN_Y,
  PLAY_AREA_HEIGHT,
  PLAY_AREA_WIDTH,
  POP_EMOJI,
  POP_END_SCALE,
  POP_START_SCALE,
  POWER_BAR_HEIGHT,
  POWER_BAR_WIDTH,
  POWER_BAR_X,
  POWER_BAR_Y,
  POWER_MAX,
  SCORE_TEXT_SIZE,
  SCORE_TEXT_X,
  SCORE_TEXT_Y,
  SHIELD_BLINK_TIME,
  SHIELD_COLOR,
  SHIELD_EMOJI,
  SHIELD_FADED_FACTOR,
  SHIELD_FILL_ALPHA,
  SHIELD_RING_PADDING,
  START_BEST_TEXT_SIZE,
  START_BEST_Y,
  START_BUTTON_HEIGHT,
  START_BUTTON_TEXT_SIZE,
  START_BUTTON_WIDTH,
  START_BUTTON_X,
  START_BUTTON_Y,
  TITLE_TEXT,
  TITLE_TEXT_SIZE,
  TITLE_Y,
  TOUGH_EMOJI,
} from "./config.js";
import { popProgress } from "./logic/effects.js";
import { drawBossBar } from "./renderBoss.js";
import { drawStageBackground, drawStageBanner, drawStageHud } from "./renderStage.js";

function drawEmoji(ctx, emoji, x, y, radius, alpha = 1) {
  const previousAlpha = ctx.globalAlpha;
  ctx.globalAlpha = alpha;
  ctx.font = `${radius * EMOJI_FONT_SCALE}px ${EMOJI_FONT_FAMILY}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(emoji, x, y);
  ctx.globalAlpha = previousAlpha;
}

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

function drawPowerBar(ctx, power) {
  ctx.fillStyle = COLOR_POWER_BAR_BACKGROUND;
  ctx.fillRect(POWER_BAR_X, POWER_BAR_Y, POWER_BAR_WIDTH, POWER_BAR_HEIGHT);

  const ratio = Math.max(0, Math.min(power / POWER_MAX, 1));
  if (ratio > 0) {
    ctx.fillStyle = COLOR_POWER_BAR_FILL;
    ctx.fillRect(POWER_BAR_X, POWER_BAR_Y, POWER_BAR_WIDTH * ratio, POWER_BAR_HEIGHT);
  }
}

function drawBombButton(ctx, ready) {
  ctx.fillStyle = ready ? COLOR_BOMB_READY : COLOR_BOMB_NOT_READY;
  ctx.fillRect(BOMB_BUTTON_X, BOMB_BUTTON_Y, BOMB_BUTTON_WIDTH, BOMB_BUTTON_HEIGHT);

  ctx.fillStyle = ready ? COLOR_BOMB_READY_TEXT : COLOR_BOMB_NOT_READY_TEXT;
  ctx.font = `${BOMB_TEXT_SIZE}px system-ui, sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(
    "BOMB",
    BOMB_BUTTON_X + BOMB_BUTTON_WIDTH / 2,
    BOMB_BUTTON_Y + BOMB_BUTTON_HEIGHT / 2,
  );
}

function drawMuteButton(ctx, muted) {
  ctx.fillStyle = COLOR_BOMB_NOT_READY;
  ctx.fillRect(MUTE_BUTTON_X, MUTE_BUTTON_Y, MUTE_BUTTON_WIDTH, MUTE_BUTTON_HEIGHT);

  ctx.fillStyle = COLOR_TEXT;
  ctx.font = `${MUTE_TEXT_SIZE}px ${EMOJI_FONT_FAMILY}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(
    muted ? "🔇" : "🔊",
    MUTE_BUTTON_X + MUTE_BUTTON_WIDTH / 2,
    MUTE_BUTTON_Y + MUTE_BUTTON_HEIGHT / 2,
  );
}

function drawShield(ctx, shield) {
  if (shield <= 0) return;

  const factor = shield < SHIELD_BLINK_TIME ? SHIELD_FADED_FACTOR : 1;
  const previousAlpha = ctx.globalAlpha;

  ctx.beginPath();
  ctx.arc(HERO_X, HERO_Y, HERO_RADIUS + SHIELD_RING_PADDING, 0, Math.PI * 2);

  ctx.fillStyle = SHIELD_COLOR;
  ctx.globalAlpha = factor * SHIELD_FILL_ALPHA;
  ctx.fill();

  ctx.globalAlpha = factor;
  ctx.lineWidth = 2;
  ctx.strokeStyle = SHIELD_COLOR;
  ctx.stroke();

  ctx.globalAlpha = previousAlpha;
}

function drawStart(ctx, best) {
  drawEmoji(ctx, HERO_EMOJI, HERO_X, HERO_Y, HERO_RADIUS);

  ctx.fillStyle = COLOR_TEXT;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  ctx.font = `${TITLE_TEXT_SIZE}px system-ui, sans-serif`;
  ctx.fillText(TITLE_TEXT, PLAY_AREA_WIDTH / 2, TITLE_Y);

  ctx.font = `${START_BEST_TEXT_SIZE}px system-ui, sans-serif`;
  ctx.fillText(`Best: ${best}`, PLAY_AREA_WIDTH / 2, START_BEST_Y);

  ctx.fillStyle = COLOR_BUTTON;
  ctx.fillRect(START_BUTTON_X, START_BUTTON_Y, START_BUTTON_WIDTH, START_BUTTON_HEIGHT);

  ctx.fillStyle = COLOR_TEXT;
  ctx.font = `${START_BUTTON_TEXT_SIZE}px system-ui, sans-serif`;
  ctx.fillText(
    "Play",
    START_BUTTON_X + START_BUTTON_WIDTH / 2,
    START_BUTTON_Y + START_BUTTON_HEIGHT / 2,
  );
}

function drawGameOver(ctx, state) {
  ctx.fillStyle = COLOR_OVERLAY;
  ctx.fillRect(0, 0, PLAY_AREA_WIDTH, PLAY_AREA_HEIGHT);

  ctx.fillStyle = COLOR_TEXT;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  ctx.font = `${GAME_OVER_TITLE_SIZE}px system-ui, sans-serif`;
  ctx.fillText("Game Over", PLAY_AREA_WIDTH / 2, 280);

  ctx.font = `${GAME_OVER_SCORE_SIZE}px system-ui, sans-serif`;
  ctx.fillText(`Score: ${state.score}`, PLAY_AREA_WIDTH / 2, 330);

  ctx.font = `${GAME_OVER_BEST_TEXT_SIZE}px system-ui, sans-serif`;
  ctx.fillText(`Best: ${state.best}`, PLAY_AREA_WIDTH / 2, GAME_OVER_BEST_Y);

  if (state.newBest && state.score > 0) {
    ctx.fillStyle = COLOR_GOLD;
    ctx.font = `${NEW_BEST_TEXT_SIZE}px system-ui, sans-serif`;
    ctx.fillText(NEW_BEST_TEXT, PLAY_AREA_WIDTH / 2, NEW_BEST_Y);
    ctx.fillStyle = COLOR_TEXT;
  }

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
export function draw(ctx, state, muted) {
  drawStageBackground(ctx, state.stage);

  if (!state.started) {
    drawStart(ctx, state.best);
    drawMuteButton(ctx, muted);
    return;
  }

  drawShield(ctx, state.shield);
  drawEmoji(ctx, HERO_EMOJI, HERO_X, HERO_Y, HERO_RADIUS);

  for (const enemy of state.enemies) {
    if (enemy.boss) {
      drawEmoji(ctx, BOSS_EMOJI, enemy.x, enemy.y, enemy.radius);
      drawBossBar(ctx, enemy);
    } else if (enemy.fast) {
      drawEmoji(ctx, FAST_EMOJI, enemy.x, enemy.y, enemy.radius);
    } else if (!enemy.tough) {
      drawEmoji(ctx, ENEMY_EMOJI, enemy.x, enemy.y, enemy.radius);
    } else {
      const alpha = (enemy.hp ?? 2) <= 1 ? HURT_ALPHA : 1;
      drawEmoji(ctx, TOUGH_EMOJI, enemy.x, enemy.y, enemy.radius, alpha);
    }
  }

  for (const drop of state.drops) {
    const emoji =
      drop.type === "heal" ? HEAL_EMOJI : drop.type === "shield" ? SHIELD_EMOJI : null;
    if (!emoji) continue;
    const fading = drop.age >= DROP_LIFETIME - DROP_BLINK_TIME;
    drawEmoji(ctx, emoji, drop.x, drop.y, drop.radius, fading ? DROP_FADED_ALPHA : 1);
  }

  for (const effect of state.effects) {
    const progress = popProgress(effect);
    const scale = POP_START_SCALE + (POP_END_SCALE - POP_START_SCALE) * progress;
    drawEmoji(
      ctx,
      POP_EMOJI,
      effect.x,
      effect.y,
      effect.radius * scale,
      1 - progress,
    );
  }

  ctx.fillStyle = COLOR_TEXT;
  ctx.font = `${SCORE_TEXT_SIZE}px system-ui, sans-serif`;
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.fillText(`Score: ${state.score}`, SCORE_TEXT_X, SCORE_TEXT_Y);

  drawHearts(ctx, state.lives);
  drawPowerBar(ctx, state.power);
  drawBombButton(ctx, state.power === POWER_MAX);
  drawStageHud(ctx, state);
  drawStageBanner(ctx, state);

  if (state.gameOver) {
    drawGameOver(ctx, state);
  }

  drawMuteButton(ctx, muted);
}
