import {
  DROP_CHANCE,
  DROP_LIFETIME,
  DROP_RADIUS,
  LIVES,
  TAP_FORGIVENESS,
} from "../config.js";

// A drop sits where an enemy died until it is collected or times out.
export function createDrop(x, y, type) {
  return { x, y, type, age: 0, radius: DROP_RADIUS };
}

// Ages every drop and drops the ones that have lived their full lifetime.
export function ageDrops(drops, dt) {
  return drops
    .map((drop) => ({ ...drop, age: drop.age + dt }))
    .filter((drop) => drop.age < DROP_LIFETIME);
}

// Index of the closest drop under the tap, or -1 when nothing is close enough.
export function findTappedDrop(drops, x, y) {
  let bestIndex = -1;
  let bestDistance = Infinity;

  drops.forEach((drop, index) => {
    const distance = Math.hypot(drop.x - x, drop.y - y);
    if (distance <= drop.radius + TAP_FORGIVENESS && distance < bestDistance) {
      bestDistance = distance;
      bestIndex = index;
    }
  });

  return bestIndex;
}

// Only drops that are useful right now are allowed to appear.
export function allowedDropTypes(lives) {
  return lives < LIVES ? ["heal", "shield"] : ["shield"];
}

// One roll decides whether a drop appears, a second one picks its type.
export function rollDrop(random, lives) {
  const roll = random();
  if (roll >= DROP_CHANCE) return null;

  const types = allowedDropTypes(lives);
  if (types.length === 0) return null;

  const typeRoll = random();
  return types[Math.floor(typeRoll * types.length)];
}
