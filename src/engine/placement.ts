// Adaptive placement: a one-up / one-down staircase over five difficulty tiers.
// A correct answer raises the tier, anything else lowers it, so the test settles
// around the tier where the learner is right about half the time.
export const TIERS = 5;
export const MAX_ITEMS = 12;
/** First lesson (0-based) for each placement level 0..4. */
export const START_DAY = [0, 2, 5, 9, 14];

export interface Trial { tier: number; ok: boolean }

export function nextTier(history: Trial[]): number {
  if (!history.length) return 0;
  const last = history[history.length - 1];
  return Math.max(0, Math.min(TIERS - 1, last.tier + (last.ok ? 1 : -1)));
}

export function isFinished(history: Trial[]): boolean {
  if (history.length >= MAX_ITEMS) return true;
  const tail = history.slice(-3);
  // three misses in a row on the easiest tier: stop, the answer is "start at lesson 1"
  return tail.length === 3 && tail.every((t) => t.tier === 0 && !t.ok);
}

/** Placement level 0..4 = number of tiers that count as mastered. */
export function placementLevel(history: Trial[]): number {
  if (!history.length) return 0;
  const tail = history.slice(-8);
  // a correct answer at tier t is evidence of at least t+1 mastered tiers,
  // a miss at tier t is evidence of at most t; average the two kinds, round down
  const mean = tail.reduce((s, t) => s + (t.ok ? t.tier + 1 : t.tier), 0) / tail.length;
  return Math.max(0, Math.min(TIERS - 1, Math.floor(mean)));
}
