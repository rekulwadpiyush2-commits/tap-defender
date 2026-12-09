// All tunable numbers from SPEC.md "Fixed numbers". Nothing else belongs here.

// Play area (logical size, scaled to fit the screen).
export const PLAY_AREA_WIDTH = 360;
export const PLAY_AREA_HEIGHT = 640;

// Colors.
export const COLOR_BACKGROUND = "#10131a";
export const COLOR_HERO = "#3b82f6";
export const COLOR_ENEMY = "#ef4444";
export const COLOR_ENEMY_TOUGH = "#f97316";
export const COLOR_ENEMY_TOUGH_HURT = "#fde047";
export const COLOR_TEXT = "#f5f7fa";

// Score text.
export const SCORE_TEXT_SIZE = 18;
export const SCORE_TEXT_X = 12;
export const SCORE_TEXT_Y = 12;

// Hero.
export const HERO_X = 180;
export const HERO_Y = 320;
export const HERO_RADIUS = 24;

// Enemy (normal).
export const ENEMY_RADIUS = 20;
export const ENEMY_HIT_POINTS = 1;

// Speed ramp.
export const START_SPEED = 60; // px/s
export const SPEED_STEP = 5; // px/s gained per interval
export const SPEED_STEP_INTERVAL = 10; // seconds
export const MAX_SPEED = 200; // px/s

// Spawn timing ramp.
export const START_SPAWN_INTERVAL = 1.2; // seconds
export const SPAWN_INTERVAL_STEP = 0.08; // seconds shaved per interval
export const SPAWN_INTERVAL_STEP_INTERVAL = 10; // seconds
export const MIN_SPAWN_INTERVAL = 0.4; // seconds

// Tap forgiveness: extra px around an enemy that still counts as a hit.
export const TAP_FORGIVENESS = 10;

// Lives.
export const LIVES = 3;

// Scores.
export const SCORE_PER_KILL = 10;
export const TOUGH_SCORE_PER_KILL = 25;

// Tough enemy.
export const TOUGH_ENEMY_HIT_POINTS = 2;
export const TOUGH_ENEMY_RADIUS = 26;
export const TOUGH_ENEMY_SPEED_FACTOR = 0.7;
export const TOUGH_ENEMY_CHANCE = 0.2;
export const TOUGH_ENEMY_START_TIME = 30; // seconds

// Power bar.
export const POWER_PER_KILL = 10;
export const POWER_MAX = 100;

// Game over.
export const GAME_OVER_TAP_DELAY = 0.6;

// Play again button (game-space rectangle).
export const PLAY_AGAIN_X = 100;
export const PLAY_AGAIN_Y = 380;
export const PLAY_AGAIN_WIDTH = 160;
export const PLAY_AGAIN_HEIGHT = 56;

// Game over colors.
export const COLOR_OVERLAY = "rgba(9, 12, 18, 0.82)";
export const COLOR_BUTTON = "#3b82f6";
export const COLOR_HEART_LOST = "#3a4150";

// Text sizes (hearts row, title, final score, button label).
export const HEART_TEXT_SIZE = 20;
export const GAME_OVER_TITLE_SIZE = 34;
export const GAME_OVER_SCORE_SIZE = 20;
export const PLAY_AGAIN_TEXT_SIZE = 18;
