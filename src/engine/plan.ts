import { LESSONS, type Extra, type Pair } from "../content/days";
import { SPOT } from "../content/spot";
import { EVERYDAY, CIVIC, WORD_BY_ID, type Word } from "../content/words";
import { dueIds, type Card } from "./srs";
import { NEW_WORDS, type Pace } from "./pace";
import type { State } from "./store";
import { fill } from "../lib/profile";

export type Step =
  | { k: "review"; words: Word[] }
  | { k: "spot" }
  | { k: "learn" }
  | { k: "words"; words: Word[] }
  | { k: "listen"; s: Pair[] }
  | { k: "build"; s: Pair[] }
  | { k: "speak"; s: Pair[] }
  | Extra
  | { k: "mono" }
  | { k: "summary" };

/** Most review cards shown in one session. */
export const MAX_REVIEW = 60;

/** Due cards that still exist in the word list, weakest first. */
export const dueWords = (cards: Record<string, Card>, now: number): Word[] =>
  dueIds(cards, now).map((id) => WORD_BY_ID[id]).filter(Boolean);

/**
 * New words for a lesson: its civic pack first, then everyday words up to the pace budget.
 * Reviews come before new material: every due card that does not fit into today's review
 * (`backlog` beyond MAX_REVIEW) takes one new everyday word out of the budget, so the review
 * queue cannot grow without limit. Week 4 only brings in words never reached, at the slow rate.
 */
export function newWords(cards: Record<string, Card>, day: number, pace: Pace, backlog = 0): Word[] {
  const unseen = (w: Word) => !cards[w.id];
  const civic = (CIVIC[day] ?? []).filter(unseen);
  const base = day >= 21 ? NEW_WORDS.slow : NEW_WORDS[pace];
  const budget = Math.max(civic.length ? 10 : base, base - civic.length);
  const room = Math.max(0, budget - Math.max(0, backlog - MAX_REVIEW));
  return [...civic, ...EVERYDAY.filter(unseen).slice(0, room)];
}

/**
 * The new words of one lesson are chosen once and remembered (`intro`), so leaving a session and
 * coming back, or repeating a lesson, never pulls in a second batch.
 */
export function lessonWords(s: State, day: number, now: number): Word[] {
  const fixed = s.intro[day];
  if (fixed) return fixed.map((id) => WORD_BY_ID[id]).filter((w) => w && !s.cards[w.id]);
  return newWords(s.cards, day, s.pace, dueWords(s.cards, now).length);
}

/**
 * Interleaving: a few sentences from earlier lessons, mixed into today's practice.
 * Blocked practice feels easier, but mixed practice is retained better (Pan et al., 2019).
 */
export function mixIn(day: number, n: number, rnd: () => number = Math.random): Pair[] {
  const today = new Set(LESSONS[day].s.map((p) => p[0]));
  const pool = LESSONS.slice(0, day).flatMap((l) => l.s).filter((p) => !today.has(p[0]));
  const out: Pair[] = [];
  while (out.length < n && pool.length) out.push(pool.splice(Math.floor(rnd() * pool.length), 1)[0]);
  return out;
}

/** The fixed daily order. Steps with nothing to do are left out. */
export function planSession(s: State, day: number, now: number): Step[] {
  const L = LESSONS[day];
  const steps: Step[] = [];
  const due = dueWords(s.cards, now).slice(0, MAX_REVIEW);
  if (due.length) steps.push({ k: "review", words: due });
  if (SPOT[day]) steps.push({ k: "spot" }); // infer the rule before it is explained
  steps.push({ k: "learn" });
  const fresh = lessonWords(s, day, now);
  if (fresh.length) steps.push({ k: "words", words: fresh });
  const notIn = (list: Pair[], seen: Pair[]) => list.filter((r) => !seen.some((x) => x[0] === r[0]));
  const mine = (list: Pair[]): Pair[] => list.map(([de, en]) => [fill(de, s.profile), fill(en, s.profile)]);
  if (L.s.length) {
    // first contact stays blocked (today's sentences only); from Build on, older patterns are mixed in
    const mixed = mine([...L.s, ...mixIn(day, 3)]);
    steps.push({ k: "listen", s: mine(L.s) }, { k: "build", s: mixed });
    // sentences missed last session come back first
    steps.push({ k: "speak", s: [...notIn(s.retry, mixed), ...mixed] });
  } else {
    // rehearsal lessons have no new sentences: retrieve older ones instead
    const old = mine(mixIn(day, 6));
    steps.push({ k: "speak", s: [...notIn(s.retry, old), ...old] });
  }
  (L.x ?? []).forEach((x) => steps.push(x));
  steps.push({ k: "mono" }, { k: "summary" });
  return steps;
}

/** First lesson that is neither finished nor skipped by placement. */
export function currentDay(s: State): number {
  for (let i = 0; i < LESSONS.length; i++) if (!s.done.includes(i) && !s.tested.includes(i)) return i;
  return LESSONS.length - 1;
}

/**
 * Applying a placement result: lessons before the start lesson are marked as skipped.
 * Nothing is assumed about vocabulary: the skipped lessons' words still pass through the
 * New words step, where a word the learner knows takes one tap and an unknown one is taught.
 * `level` is what the test measured; `start` is the lesson the learner chose to begin with.
 */
export function applyPlacement(s: State, level: number, items: number, correct: number, start: number): State {
  return { ...s, placed: true, placement: { level, items, correct, start }, tested: Array.from({ length: start }, (_, i) => i) };
}
