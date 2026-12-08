// Level estimate. Everything here is computed from answers given inside this app.
// It is a transparent heuristic, not a calibrated exam score, and the UI says so.

/** Wilson score interval for k successes out of n (95%). */
export function wilson(k: number, n: number): [number, number] {
  if (n === 0) return [0, 1];
  const z = 1.96, p = k / n, d = 1 + (z * z) / n;
  const mid = (p + (z * z) / (2 * n)) / d;
  const half = (z * Math.sqrt((p * (1 - p)) / n + (z * z) / (4 * n * n))) / d;
  return [Math.max(0, mid - half), Math.min(1, mid + half)];
}

export interface LevelInput {
  expectedKnownWords: number;
  totalWords: number;
  lessonsDone: number; // lessons completed with scored answers; lessons skipped by placement or by hand do not count
  totalLessons: number;
  structure: { k: number; n: number }; // listen + build answers
  speaking: { k: number; n: number }; // simulator rounds where the learner kept talking
  questionsPractised: number; // of 8 interview questions
}

export interface LevelEstimate {
  score: number;
  low: number;
  high: number;
  band: string;
  evidence: number; // objectively scored answers (listen + build)
  selfRated: number; // simulator rounds rated by the learner
  parts: { vocabulary: number; structure: number; speaking: number };
}

const BANDS: [number, string][] = [
  [0.12, "Stage 1 of 5 · starting out"],
  [0.3, "Stage 2 of 5 · first sentences (A1 material)"],
  [0.55, "Stage 3 of 5 · everyday basics (A2 material)"],
  [0.8, "Stage 4 of 5 · interview topics begun (B1 material)"],
  [Infinity, "Stage 5 of 5 · B1 interview material practised"],
];
export const bandOf = (score: number): string => BANDS.find(([max]) => score < max)![1];

export function estimateLevel(i: LevelInput): LevelEstimate {
  const vocab = Math.min(1, i.expectedKnownWords / i.totalWords);
  const coverage = i.lessonsDone / i.totalLessons;
  const qCov = i.questionsPractised / 8;
  const score = (accS: number, accSp: number) => 0.4 * vocab + 0.35 * coverage * accS + 0.25 * qCov * accSp;
  const pS = i.structure.n ? i.structure.k / i.structure.n : 0;
  const pSp = i.speaking.n ? i.speaking.k / i.speaking.n : 0;
  const [sLo, sHi] = i.structure.n ? wilson(i.structure.k, i.structure.n) : [0, 0];
  const [spLo, spHi] = i.speaking.n ? wilson(i.speaking.k, i.speaking.n) : [0, 0];
  const s = score(pS, pSp);
  return {
    score: s,
    low: score(sLo, spLo),
    high: score(sHi, spHi),
    band: bandOf(s),
    evidence: i.structure.n,
    selfRated: i.speaking.n,
    parts: { vocabulary: vocab, structure: coverage * pS, speaking: qCov * pSp },
  };
}

/**
 * Projected finish from the real session rhythm of the last 7 days (local calendar days).
 * Null before two sessions exist. `finish` is null when nothing was studied in the last 7 days.
 */
export function forecast(sessionDates: number[], lessonsLeft: number, now: number): { perWeek: number; finish: number | null } | null {
  const DAY = 86_400_000;
  if (sessionDates.length < 2) return null;
  const days = new Set(sessionDates.filter((t) => now - t < 7 * DAY).map((t) => new Date(t).toDateString()));
  if (days.size === 0) return { perWeek: 0, finish: null };
  return { perWeek: days.size, finish: now + (lessonsLeft / (days.size / 7)) * DAY };
}
