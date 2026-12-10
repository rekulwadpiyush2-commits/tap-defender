import {
  BOMB_BUTTON_HEIGHT,
  BOMB_BUTTON_WIDTH,
  BOMB_BUTTON_X,
  BOMB_BUTTON_Y,
  PLAY_AGAIN_HEIGHT,
  PLAY_AGAIN_WIDTH,
  PLAY_AGAIN_X,
  PLAY_AGAIN_Y,
  START_BUTTON_HEIGHT,
  START_BUTTON_WIDTH,
  START_BUTTON_X,
  START_BUTTON_Y,
} from "../config.js";

export function insidePlayAgain(x, y) {
  return (
    x >= PLAY_AGAIN_X &&
    x <= PLAY_AGAIN_X + PLAY_AGAIN_WIDTH &&
    y >= PLAY_AGAIN_Y &&
    y <= PLAY_AGAIN_Y + PLAY_AGAIN_HEIGHT
  );
}

export function insideBombButton(x, y) {
  return (
    x >= BOMB_BUTTON_X &&
    x <= BOMB_BUTTON_X + BOMB_BUTTON_WIDTH &&
    y >= BOMB_BUTTON_Y &&
    y <= BOMB_BUTTON_Y + BOMB_BUTTON_HEIGHT
  );
}

export function insideStartButton(x, y) {
  return (
    x >= START_BUTTON_X &&
    x <= START_BUTTON_X + START_BUTTON_WIDTH &&
    y >= START_BUTTON_Y &&
    y <= START_BUTTON_Y + START_BUTTON_HEIGHT
  );
}
