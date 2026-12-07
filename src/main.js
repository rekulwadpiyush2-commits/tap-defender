import { PLAY_AREA_HEIGHT, PLAY_AREA_WIDTH, START_SPAWN_INTERVAL } from "./config.js";
import { createEnemy, hasReachedHero, moveEnemy } from "./logic/enemies.js";
import { pickSide } from "./logic/spawn.js";
import { draw } from "./render.js";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
canvas.width = PLAY_AREA_WIDTH;
canvas.height = PLAY_AREA_HEIGHT;

const state = { enemies: [] };
let spawnTimer = 0;
let lastTime = null;

function spawnEnemy() {
  const side = pickSide(Math.random);
  state.enemies.push(createEnemy(side, Math.random));
}

function update(dt) {
  spawnTimer += dt;
  while (spawnTimer >= START_SPAWN_INTERVAL) {
    spawnTimer -= START_SPAWN_INTERVAL;
    spawnEnemy();
  }

  state.enemies = state.enemies
    .map((enemy) => moveEnemy(enemy, dt))
    .filter((enemy) => !hasReachedHero(enemy));
}

function frame(now) {
  if (lastTime === null) lastTime = now;
  const dt = Math.min((now - lastTime) / 1000, 0.05);
  lastTime = now;

  if (dt > 0) update(dt);
  draw(ctx, state);

  requestAnimationFrame(frame);
}

requestAnimationFrame(frame);
