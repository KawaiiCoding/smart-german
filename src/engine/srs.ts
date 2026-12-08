// Spaced repetition with an exponential forgetting curve.
// A card's stability `s` is the number of days after which recall probability has dropped to 90%.
export const DAY = 86_400_000;

export interface Card {
  s: number; // stability in days
  last: number; // time of last review (ms)
  n: number; // reviews so far
  lapses: number; // times forgotten
}

/** Probability that the word can be recalled right now. */
export const recallP = (c: Card, now: number): number =>
  Math.pow(0.9, Math.max(0, now - c.last) / (c.s * DAY));

/** Due once roughly one full stability interval has passed (10% early is allowed). */
export const isDue = (c: Card, now: number): boolean => now - c.last >= c.s * DAY * 0.9;

export function review(c: Card | undefined, ok: boolean, now: number): Card {
  // First sight: "already knew it" gets a 4-day check, unknown comes back tomorrow.
  if (!c) return { s: ok ? 4 : 0.5, last: now, n: 1, lapses: ok ? 0 : 1 };
  if (!ok) return { s: Math.max(0.5, c.s * 0.3), last: now, n: c.n + 1, lapses: c.lapses + 1 };
  // Growth depends on how much of the interval really elapsed:
  // recalling a word one minute after seeing it proves almost nothing.
  // clamped at zero so a device clock that jumps backwards cannot shrink or invert stability
  const ratio = Math.min(1.5, Math.max(0, (now - c.last) / DAY / c.s));
  return { s: Math.min(180, c.s * (1 + 1.5 * ratio)), last: Math.max(now, c.last), n: c.n + 1, lapses: c.lapses };
}

/** Expected number of words recallable now: the sum of the recall probabilities. */
export const expectedKnown = (cards: Record<string, Card>, now: number): number =>
  // only cards the learner has actually answered count
  Object.values(cards).reduce((sum, c) => sum + (c.n > 0 ? recallP(c, now) : 0), 0);

/** Due card ids, weakest memory first. */
export const dueIds = (cards: Record<string, Card>, now: number): string[] =>
  Object.keys(cards)
    .filter((id) => isDue(cards[id], now))
    .sort((a, b) => recallP(cards[a], now) - recallP(cards[b], now));
