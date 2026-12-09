import {
  MUTE_BUTTON_HEIGHT,
  MUTE_BUTTON_WIDTH,
  MUTE_BUTTON_X,
  MUTE_BUTTON_Y,
  PLAY_AREA_HEIGHT,
  PLAY_AREA_WIDTH,
} from "./config.js";
import { createAudio } from "./audio.js";
import { isInRect, toGameCoords } from "./logic/coords.js";
import { createGame, tapGame, updateGame } from "./logic/game.js";
import { loadBest, saveBest } from "./logic/storage.js";
import { draw } from "./render.js";

const MUTE_RECT = {
  x: MUTE_BUTTON_X,
  y: MUTE_BUTTON_Y,
  width: MUTE_BUTTON_WIDTH,
  height: MUTE_BUTTON_HEIGHT,
};

function getStorage() {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
canvas.width = PLAY_AREA_WIDTH;
canvas.height = PLAY_AREA_HEIGHT;

const storage = getStorage();
const audio = createAudio();

let state = createGame(false, loadBest(storage));
let muted = false;
let bestSaved = false;
let lastTime = null;

function flushEvents() {
  for (const name of state.events) audio.play(name);
  state = { ...state, events: [] };
}

canvas.addEventListener("pointerdown", (event) => {
  event.preventDefault();
  audio.unlock();

  const rect = canvas.getBoundingClientRect();
  const { x, y } = toGameCoords(
    event.clientX,
    event.clientY,
    rect,
    PLAY_AREA_WIDTH,
    PLAY_AREA_HEIGHT,
  );

  if (isInRect(x, y, MUTE_RECT)) {
    muted = !muted;
    audio.setMuted(muted);
    return;
  }

  state = tapGame(state, x, y);
  flushEvents();
  if (!state.gameOver) bestSaved = false;
});

function frame(now) {
  if (lastTime === null) lastTime = now;
  const dt = Math.min((now - lastTime) / 1000, 0.05);
  lastTime = now;

  if (dt > 0) state = updateGame(state, dt, Math.random);
  flushEvents();

  if (state.gameOver && !bestSaved) {
    saveBest(storage, state.score);
    bestSaved = true;
  }

  draw(ctx, state, muted);

  requestAnimationFrame(frame);
}

requestAnimationFrame(frame);
