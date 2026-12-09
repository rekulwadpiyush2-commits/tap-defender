import { PLAY_AREA_HEIGHT, PLAY_AREA_WIDTH } from "./config.js";
import { toGameCoords } from "./logic/coords.js";
import { createGame, tapGame, updateGame } from "./logic/game.js";
import { loadBest, saveBest } from "./logic/storage.js";
import { draw } from "./render.js";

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

let state = createGame(false, loadBest(storage));
let bestSaved = false;
let lastTime = null;

canvas.addEventListener("pointerdown", (event) => {
  event.preventDefault();
  const rect = canvas.getBoundingClientRect();
  const { x, y } = toGameCoords(
    event.clientX,
    event.clientY,
    rect,
    PLAY_AREA_WIDTH,
    PLAY_AREA_HEIGHT,
  );
  state = tapGame(state, x, y);
  if (!state.gameOver) bestSaved = false;
});

function frame(now) {
  if (lastTime === null) lastTime = now;
  const dt = Math.min((now - lastTime) / 1000, 0.05);
  lastTime = now;

  if (dt > 0) state = updateGame(state, dt, Math.random);

  if (state.gameOver && !bestSaved) {
    saveBest(storage, state.score);
    bestSaved = true;
  }

  draw(ctx, state);

  requestAnimationFrame(frame);
}

requestAnimationFrame(frame);
