const BEST_KEY = "tapDefenderBest";

// Reads the saved best score, or 0 when nothing valid is stored.
export function loadBest(storage) {
  try {
    const value = Number(storage.getItem(BEST_KEY));
    return Number.isFinite(value) && value >= 0 ? Math.floor(value) : 0;
  } catch {
    return 0;
  }
}

// Keeps only a higher score and reports the best score that is now saved.
export function saveBest(storage, score) {
  const current = loadBest(storage);
  const best = Math.max(current, score);

  if (best > current) {
    try {
      storage.setItem(BEST_KEY, String(best));
    } catch {
      // Blocked storage: the number is still reported to the caller.
    }
  }

  return best;
}
