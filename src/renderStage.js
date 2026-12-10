import {
  COLOR_TEXT,
  PLAY_AREA_HEIGHT,
  PLAY_AREA_WIDTH,
  SCORE_TEXT_X,
  SCORE_TEXT_Y,
  STAGE_BANNER_COLOR,
  STAGE_BANNER_FONT_SIZE,
  STAGE_TEXT_FONT_SIZE,
} from "./config.js";
import { stageBackground } from "./logic/stage.js";

export function drawStageBackground(ctx, stage) {
  ctx.fillStyle = stageBackground(stage);
  ctx.fillRect(0, 0, PLAY_AREA_WIDTH, PLAY_AREA_HEIGHT);
}

export function drawStageHud(ctx, state) {
  if (!state.started || state.gameOver) return;

  ctx.fillStyle = COLOR_TEXT;
  ctx.font = `${STAGE_TEXT_FONT_SIZE}px system-ui, sans-serif`;
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.fillText(`Stage ${state.stage}`, SCORE_TEXT_X, SCORE_TEXT_Y + 22);
}

export function drawStageBanner(ctx, state) {
  if (!state.started || state.gameOver || state.stageBanner <= 0) return;

  const alpha = state.stageBanner < 0.5 ? state.stageBanner / 0.5 : 1;
  const previousAlpha = ctx.globalAlpha;

  ctx.globalAlpha = alpha;
  ctx.fillStyle = STAGE_BANNER_COLOR;
  ctx.font = `${STAGE_BANNER_FONT_SIZE}px system-ui, sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(`Stage ${state.stage}!`, PLAY_AREA_WIDTH / 2, 200);
  ctx.globalAlpha = previousAlpha;
}
