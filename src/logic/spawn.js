import { ENEMY_RADIUS, PLAY_AREA_WIDTH, PLAY_AREA_HEIGHT } from "../config.js";

// Pick one of the three sides enemies come from. `random` is injected for tests.
export function pickSide(random) {
  const r = random();
  if (r < 1 / 3) return "left";
  if (r < 2 / 3) return "right";
  return "top";
}

// Spawn just outside the play area on the given side, random along that side.
export function spawnPosition(side, random, radius = ENEMY_RADIUS) {
  const r = random();
  if (side === "left") {
    return { x: -radius, y: r * PLAY_AREA_HEIGHT };
  }
  if (side === "right") {
    return { x: PLAY_AREA_WIDTH + radius, y: r * PLAY_AREA_HEIGHT };
  }
  return { x: r * PLAY_AREA_WIDTH, y: -radius };
}
