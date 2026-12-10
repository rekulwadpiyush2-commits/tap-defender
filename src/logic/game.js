import {
  BOMB_BUTTON_HEIGHT,
  BOMB_BUTTON_WIDTH,
  BOMB_BUTTON_X,
  BOMB_BUTTON_Y,
  BOSS_BOMB_DAMAGE,
  BOSS_FIRST_SCORE,
  GAME_OVER_TAP_DELAY,
  LIVES,
  PLAY_AGAIN_HEIGHT,
  PLAY_AGAIN_WIDTH,
  PLAY_AGAIN_X,
  PLAY_AGAIN_Y,
  POWER_PER_KILL,
  SHIELD_DURATION,
  START_BUTTON_HEIGHT,
  START_BUTTON_WIDTH,
  START_BUTTON_X,
  START_BUTTON_Y,
} from "../config.js";
import {
  createEnemy,
  findTappedEnemy,
  hasReachedHero,
  moveEnemy,
  pointsFor,
} from "./enemies.js";
import { pickEnemyKind, speedAt, spawnIntervalAt } from "./difficulty.js";
import {
  ageDrops,
  createDrop,
  findTappedDrop,
  rollDrop,
} from "./drops.js";
import { addEffect, ageEffects } from "./effects.js";
import {
  bossDue,
  bossRewardType,
  createBoss,
  heroDamage,
  nextBossScoreAfter,
} from "./boss.js";
import { addPower, isBombReady } from "./power.js";
import { pickSide } from "./spawn.js";

export function createGame(started = true, best = 0) {
  return {
    enemies: [],
    spawnTimer: 0,
    score: 0,
    nextBossScore: BOSS_FIRST_SCORE,
    lives: LIVES,
    power: 0,
    shield: 0,
    started,
    best,
    newBest: false,
    gameOver: false,
    gameOverTimer: 0,
    elapsed: 0,
    events: [],
    effects: [],
    drops: [],
  };
}

function startGame(best) {
  return { ...createGame(true, best), events: ["start"] };
}

function spawnEnemy(state, random, speed, tough, fast) {
  const side = pickSide(random);
  state.enemies.push(createEnemy(side, random, speed, tough, fast));
}

function insidePlayAgain(x, y) {
  return (
    x >= PLAY_AGAIN_X &&
    x <= PLAY_AGAIN_X + PLAY_AGAIN_WIDTH &&
    y >= PLAY_AGAIN_Y &&
    y <= PLAY_AGAIN_Y + PLAY_AGAIN_HEIGHT
  );
}

function insideBombButton(x, y) {
  return (
    x >= BOMB_BUTTON_X &&
    x <= BOMB_BUTTON_X + BOMB_BUTTON_WIDTH &&
    y >= BOMB_BUTTON_Y &&
    y <= BOMB_BUTTON_Y + BOMB_BUTTON_HEIGHT
  );
}

function insideStartButton(x, y) {
  return (
    x >= START_BUTTON_X &&
    x <= START_BUTTON_X + START_BUTTON_WIDTH &&
    y >= START_BUTTON_Y &&
    y <= START_BUTTON_Y + START_BUTTON_HEIGHT
  );
}

export function updateGame(state, dt, random) {
  if (!state.started) return state;

  if (state.gameOver) {
    return {
      ...state,
      gameOverTimer: state.gameOverTimer + dt,
      effects: ageEffects(state.effects, dt),
    };
  }

  const next = {
    ...state,
    enemies: state.enemies.slice(),
    spawnTimer: state.spawnTimer + dt,
    elapsed: state.elapsed + dt,
  };

  let interval = spawnIntervalAt(next.elapsed);
  while (next.spawnTimer >= interval) {
    next.spawnTimer -= interval;
    const kind = pickEnemyKind(next.elapsed, random);
    spawnEnemy(next, random, speedAt(next.elapsed), kind === "tough", kind === "fast");
    interval = spawnIntervalAt(next.elapsed);
  }

  let nextBossScore = next.nextBossScore;
  if (bossDue(next.score, nextBossScore, next.enemies)) {
    next.enemies.push(createBoss(pickSide(random), random));
    nextBossScore = nextBossScoreAfter(next.score);
    next.events = [...next.events, "boss"];
  }

  let lives = next.lives;
  const events = next.events.slice();
  const shielded = next.shield > 0;
  const shield = Math.max(0, next.shield - dt);
  const survivors = [];

  for (const enemy of next.enemies) {
    const moved = moveEnemy(enemy, dt);
    if (hasReachedHero(moved)) {
      if (shielded) {
        events.push("block");
      } else if (lives > 0) {
        lives = Math.max(0, lives - heroDamage(enemy));
        events.push(lives > 0 ? "lifeLost" : "gameOver");
      }
    } else {
      survivors.push(moved);
    }
  }

  const gameOver = lives <= 0;
  const beatBest = gameOver && next.score > next.best;

  return {
    ...next,
    enemies: survivors,
    lives: Math.max(0, lives),
    shield,
    nextBossScore,
    gameOver,
    best: beatBest ? next.score : next.best,
    newBest: beatBest,
    events,
    effects: ageEffects(next.effects, dt),
    drops: ageDrops(next.drops, dt),
  };
}

export function tapGame(state, x, y, random = Math.random) {
  if (!state.started) {
    if (insideStartButton(x, y)) return startGame(state.best);
    return state;
  }

  if (state.gameOver) {
    if (state.gameOverTimer < GAME_OVER_TAP_DELAY) return state;
    if (insidePlayAgain(x, y)) return startGame(state.best);
    return state;
  }

  if (insideBombButton(x, y)) return bombGame(state, random);

  const dropIndex = findTappedDrop(state.drops, x, y);
  if (dropIndex !== -1) {
    const drops = state.drops.slice();
    const drop = drops[dropIndex];

    if (drop.type === "heal") {
      drops.splice(dropIndex, 1);
      return {
        ...state,
        drops,
        lives: Math.min(state.lives + 1, LIVES),
        events: [...state.events, "heal"],
      };
    }

    if (drop.type === "shield") {
      drops.splice(dropIndex, 1);
      return {
        ...state,
        drops,
        shield: SHIELD_DURATION,
        events: [...state.events, "shield"],
      };
    }

    return state;
  }

  const index = findTappedEnemy(state.enemies, x, y);
  if (index === -1) return state;

  const enemies = state.enemies.slice();
  const enemy = enemies[index];
  const hp = (enemy.hp ?? 1) - 1;

  if (hp > 0) {
    enemies[index] = { ...enemy, hp };
    return { ...state, enemies, events: [...state.events, "hurt"] };
  }

  enemies.splice(index, 1);
  const points = pointsFor(enemy);
  const dropType = enemy.boss
    ? bossRewardType(random, state.lives)
    : rollDrop(random, state.lives);

  return {
    ...state,
    enemies,
    score: state.score + points,
    power: addPower(state.power, POWER_PER_KILL),
    events: [...state.events, "kill"],
    effects: addEffect(state.effects, enemy),
    drops: dropType
      ? [...state.drops, createDrop(enemy.x, enemy.y, dropType)]
      : state.drops,
  };
}

export function bombGame(state, random = Math.random) {
  if (state.gameOver || !isBombReady(state.power)) return state;

  let score = state.score;
  let effects = state.effects;
  let drops = state.drops;
  const survivors = [];

  for (const enemy of state.enemies) {
    if (enemy.boss && enemy.hp > BOSS_BOMB_DAMAGE) {
      survivors.push({ ...enemy, hp: enemy.hp - BOSS_BOMB_DAMAGE });
      continue;
    }

    score += pointsFor(enemy);
    effects = addEffect(effects, enemy);
    if (enemy.boss) {
      const type = bossRewardType(random, state.lives);
      drops = [...drops, createDrop(enemy.x, enemy.y, type)];
    }
  }

  return {
    ...state,
    enemies: survivors,
    score,
    power: 0,
    events: [...state.events, "bomb"],
    effects,
    drops,
  };
}
