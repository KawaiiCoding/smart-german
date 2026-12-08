export type Pace = "slow" | "normal" | "fast";

/** New everyday words introduced per session. */
// normal = about 300 a week. Civic lessons and review backlog reduce the everyday share, so the
// full everyday list is reached by the end of the 30 lessons, not after three weeks.
export const NEW_WORDS: Record<Pace, number> = { slow: 25, normal: 45, fast: 60 };

const ORDER: Pace[] = ["slow", "normal", "fast"];
/** Accuracy band the pace tries to hold. */
export const BAND: [number, number] = [0.8, 0.9];

/**
 * Pace keeps session accuracy near 85%: hard enough that about one answer in seven is wrong.
 *   below 80%  -> one step slower
 *   90% and up -> one step faster
 *   in between -> unchanged
 * The 85% figure comes from Wilson et al. (2019), who derived it for two-choice tasks and
 * gradient-based learners. It is used here as a target, not as a guarantee for language learning.
 * With fewer than 8 scored answers there is not enough evidence, so nothing changes.
 */
export function nextPace(prev: Pace, correct: number, total: number): Pace {
  if (total < 8) return prev;
  const acc = correct / total, i = ORDER.indexOf(prev);
  if (acc < BAND[0]) return ORDER[Math.max(0, i - 1)];
  if (acc >= BAND[1]) return ORDER[Math.min(ORDER.length - 1, i + 1)];
  return prev;
}

export function paceReason(prev: Pace, next: Pace, correct: number, total: number): string {
  if (total < 8) return "Too few scored answers today to adjust the pace.";
  const pct = Math.round((correct / total) * 100);
  if (next === prev) return `Accuracy ${pct}%. Pace stays at ${NEW_WORDS[next]} new words per session.`;
  const dir = NEW_WORDS[next] > NEW_WORDS[prev] ? "goes up" : "goes down";
  return `Accuracy ${pct}%. New words per session ${dir} from ${NEW_WORDS[prev]} to ${NEW_WORDS[next]}.`;
}
