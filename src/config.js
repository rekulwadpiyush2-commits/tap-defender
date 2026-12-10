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

// Power bar rectangle (game space).
export const POWER_BAR_X = 20;
export const POWER_BAR_Y = 545;
export const POWER_BAR_WIDTH = 320;
export const POWER_BAR_HEIGHT = 14;

// Bomb button rectangle (game space).
export const BOMB_BUTTON_X = 110;
export const BOMB_BUTTON_Y = 570;
export const BOMB_BUTTON_WIDTH = 140;
export const BOMB_BUTTON_HEIGHT = 50;

// Power bar and bomb button colors.
export const COLOR_POWER_BAR_BACKGROUND = "#2a2f3a";
export const COLOR_POWER_BAR_FILL = "#22c55e";
export const COLOR_BOMB_READY = "#fde047";
export const COLOR_BOMB_READY_TEXT = "#10131a";
export const COLOR_BOMB_NOT_READY = "#3a4150";
export const COLOR_BOMB_NOT_READY_TEXT = "#cbd5e1";

// Bomb button label.
export const BOMB_TEXT_SIZE = 20;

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

// Start screen.
export const TITLE_TEXT = "Tap Defender";
export const TITLE_TEXT_SIZE = 40;
export const TITLE_Y = 250;

export const START_BEST_TEXT_SIZE = 18;
export const START_BEST_Y = 358;

export const START_BUTTON_X = 100;
export const START_BUTTON_Y = 380;
export const START_BUTTON_WIDTH = 160;
export const START_BUTTON_HEIGHT = 56;
export const START_BUTTON_TEXT_SIZE = 18;

// Best score lines on the game over screen.
export const GAME_OVER_BEST_TEXT_SIZE = 16;
export const GAME_OVER_BEST_Y = 356;
export const NEW_BEST_TEXT = "New best!";
export const NEW_BEST_TEXT_SIZE = 14;
export const NEW_BEST_Y = 372;
export const COLOR_GOLD = "#fbbf24";

// Emoji characters used for the hero and enemies.
export const HERO_EMOJI = "🧙";
export const ENEMY_EMOJI = "👾";
export const TOUGH_EMOJI = "👹";
export const EMOJI_FONT_SCALE = 2;
export const HURT_ALPHA = 0.55;
export const EMOJI_FONT_FAMILY =
  "'Apple Color Emoji','Segoe UI Emoji','Noto Color Emoji',sans-serif";

// Sound effects (Web Audio): frequency in Hz, duration in seconds, volume low.
export const SOUNDS = {
  kill: { wave: "square", start: 660, duration: 0.08, volume: 0.12 },
  hurt: { wave: "square", start: 330, duration: 0.07, volume: 0.1 },
  bomb: { wave: "sawtooth", start: 300, end: 50, duration: 0.45, volume: 0.12 },
  lifeLost: { wave: "sawtooth", start: 200, end: 100, duration: 0.25, volume: 0.1 },
  gameOver: { wave: "sawtooth", start: 300, end: 60, duration: 0.7, volume: 0.12 },
  start: { wave: "square", start: 440, end: 880, duration: 0.15, volume: 0.1 },
  heal: { wave: "sine", start: 523, end: 1047, duration: 0.25, volume: 0.12 },
  shield: { wave: "triangle", start: 440, end: 880, duration: 0.2, volume: 0.12 },
  block: { wave: "triangle", start: 700, duration: 0.08, volume: 0.1 },
  boss: { wave: "sawtooth", start: 120, end: 60, duration: 0.6, volume: 0.15 },
  stage: { wave: "triangle", start: 330, end: 990, duration: 0.5, volume: 0.12 },
};

// Mute button rectangle and label size.
export const MUTE_BUTTON_X = 150;
export const MUTE_BUTTON_Y = 8;
export const MUTE_BUTTON_WIDTH = 60;
export const MUTE_BUTTON_HEIGHT = 30;
export const MUTE_TEXT_SIZE = 20;

// Pop effect when an enemy dies.
export const POP_DURATION = 0.3; // seconds
export const POP_START_SCALE = 0.6;
export const POP_END_SCALE = 1.4;
export const POP_EMOJI = "💥";

// Fast enemy (bat).
export const FAST_RADIUS = 14;
export const FAST_SPEED_FACTOR = 1.8;
export const FAST_START_TIME = 75; // seconds
export const FAST_CHANCE = 0.15;
export const FAST_SCORE = 15;
export const FAST_EMOJI = "🦇";

// Drops.
export const DROP_CHANCE = 0.05;
export const DROP_LIFETIME = 5; // seconds
export const DROP_BLINK_TIME = 1; // seconds before the end when the drop fades
export const DROP_RADIUS = 12;
export const DROP_FADED_ALPHA = 0.5;
export const HEAL_EMOJI = "❤️";

// Shield drop.
export const SHIELD_DURATION = 5; // seconds
export const SHIELD_BLINK_TIME = 1; // seconds before the end when the ring fades
export const SHIELD_EMOJI = "🛡️";
export const SHIELD_COLOR = "#38bdf8";
export const SHIELD_RING_PADDING = 10; // pixels around the hero radius
export const SHIELD_FILL_ALPHA = 0.25;
export const SHIELD_FADED_FACTOR = 0.4; // opacity factor during the last blink second

// Boss.
export const BOSS_FIRST_SCORE = 500;
export const BOSS_SCORE_STEP = 500;
export const BOSS_HP = 10;
export const BOSS_RADIUS = 48;
export const BOSS_SPEED = 30;
export const BOSS_SCORE = 100;
export const BOSS_HERO_DAMAGE = 2;
export const BOSS_BOMB_DAMAGE = 3;
export const BOSS_EMOJI = "🧟";
export const BOSS_BAR_HEIGHT = 8;
export const BOSS_BAR_OFFSET = 10;
export const BOSS_BAR_BACK_COLOR = "#374151";
export const BOSS_BAR_FILL_COLOR = "#ef4444";

// Stages.
export const STAGE_BANNER_TIME = 2; // seconds
export const STAGE_SPEED_STEP = 0.1;
export const STAGE_INTERVAL_STEP = 0.05;
export const STAGE_INTERVAL_MIN_FACTOR = 0.5;
export const STAGE_MIN_INTERVAL = 0.25; // seconds
export const STAGE_BOSS_HP_STEP = 2;
export const STAGE_BACKGROUNDS = ["#10131a", "#1e1b4b", "#052e16", "#431407", "#082f49"];
export const STAGE_BANNER_COLOR = "#facc15";
export const STAGE_BANNER_FONT_SIZE = 36;
export const STAGE_TEXT_FONT_SIZE = 14;
