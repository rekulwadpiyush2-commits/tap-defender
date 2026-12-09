import { SOUNDS } from "./config.js";

// Thin wrapper around the Web Audio API. Every call is safe to repeat and
// safe to fail: sound is a nice extra, never a reason for the game to break.
export function createAudio() {
  let context = null;
  let muted = false;

  function unlock() {
    try {
      if (!context) {
        const AudioCtor = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtor) return;
        context = new AudioCtor();
      }
      if (context.state === "suspended") context.resume();
    } catch {
      context = null;
    }
  }

  function play(name) {
    if (muted || !context) return;

    const sound = SOUNDS[name];
    if (!sound) return;

    try {
      const now = context.currentTime;
      const oscillator = context.createOscillator();
      const gain = context.createGain();

      oscillator.type = sound.wave;
      oscillator.frequency.setValueAtTime(sound.start, now);
      if (sound.end) {
        oscillator.frequency.linearRampToValueAtTime(sound.end, now + sound.duration);
      }

      gain.gain.setValueAtTime(sound.volume, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + sound.duration);

      oscillator.connect(gain);
      gain.connect(context.destination);
      oscillator.start(now);
      oscillator.stop(now + sound.duration);
    } catch {
      // A failed sound must never stop the game.
    }
  }

  function setMuted(value) {
    muted = value;
  }

  return { unlock, play, setMuted };
}
