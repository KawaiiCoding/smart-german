import { LESSONS } from "../content/days";
import { ALL_WORDS } from "../content/words";
import { expectedKnown, DAY } from "./srs";
import { estimateLevel, type LevelEstimate } from "./level";
import { dueWords, MAX_REVIEW } from "./plan";
import type { State } from "./store";

/** Lessons worked through with enough scored answers to say something about them. */
export const lessonsWithEvidence = (s: State): number =>
  new Set(s.log.filter((l) => l.total >= 8).map((l) => l.day)).size;

export function levelOf(s: State, now: number): LevelEstimate {
  const sims = Object.values(s.sim);
  return estimateLevel({
    expectedKnownWords: expectedKnown(s.cards, now),
    totalWords: ALL_WORDS.length,
    lessonsDone: lessonsWithEvidence(s),
    totalLessons: LESSONS.length,
    structure: { k: s.skills.listen[0] + s.skills.build[0], n: s.skills.listen[1] + s.skills.build[1] },
    speaking: { k: sims.reduce((a, x) => a + x[0], 0), n: sims.reduce((a, x) => a + x[1], 0) },
    questionsPractised: sims.filter((x) => x[1] > 0).length,
  });
}

/** Tomorrow's review load: what will be shown, and what has to wait. */
export function reviewTomorrow(s: State, now: number): { shown: number; waiting: number } {
  const due = dueWords(s.cards, now + DAY).length;
  return { shown: Math.min(due, MAX_REVIEW), waiting: Math.max(0, due - MAX_REVIEW) };
}

export const pct = (x: number) => `${Math.round(x * 100)}%`;
