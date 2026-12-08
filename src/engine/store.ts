import { useSyncExternalStore } from "react";
import { review, type Card } from "./srs";
import type { Pace } from "./pace";
import { DEFAULT_PROFILE, type Profile } from "../lib/profile";
import type { Step } from "./plan";

export interface SessionLog {
  day: number;
  date: number;
  correct: number; // scored answers: review + listen + build
  total: number;
  newWords: number;
  pace: Pace;
}

/** A session that was started and not finished: enough to continue exactly at the same step. */
export interface ActiveSession {
  day: number;
  i: number; // current step
  steps: Step[]; // the plan as it was made, so the same words and sentences come back
  stats: { review: [number, number]; listen: [number, number]; build: [number, number]; newKnown: number; newTotal: number; missed: [string, string][] | null; completed: number[] };
  started: number;
}

export interface State {
  v: 1;
  placed: boolean;
  placement: { level: number; items: number; correct: number; start?: number } | null; // level = measured, start = chosen lesson
  done: number[]; // finished lessons
  tested: number[]; // lessons skipped by placement
  cards: Record<string, Card>;
  skills: { listen: [number, number]; build: [number, number]; chunks: [number, number] }; // [correct, total]
  sim: Record<number, [number, number]>; // per interview question: [kept talking, rounds]
  profile: Profile; // the learner's own details; never leaves this device except in a backup file they save themselves
  active: ActiveSession | null;
  freeze: number[]; // times the 5-minute drill was completed
  tarzan: number; // next upgrade prompt, so sessions do not restart at the first one
  intro: Record<number, string[]>; // ids of the new words chosen for each lesson, fixed once chosen
  retry: [string, string][]; // sentences missed last time, repeated in the next session
  log: SessionLog[];
  pace: Pace;
  mute: boolean;
  speed: number; // speaking rate of the German voice; 1 is the voice's normal speed
}

const KEY = "deutsch-os.v1";
const fresh = (): State => ({
  v: 1, placed: false, placement: null, done: [], tested: [], cards: {},
  skills: { listen: [0, 0], build: [0, 0], chunks: [0, 0] }, sim: {}, profile: { ...DEFAULT_PROFILE }, active: null, freeze: [], tarzan: 0, intro: {}, retry: [], log: [], pace: "normal", mute: false, speed: 0.9,
});

function load(): State {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) { const saved = JSON.parse(raw); return { ...fresh(), ...saved, skills: { ...fresh().skills, ...saved.skills } }; }
  } catch { /* storage unavailable: run in memory */ }
  return fresh();
}

let state = load();
const subs = new Set<() => void>();

export const getState = () => state;
/** Run `f` after every change. Returns a function that stops it. */
export const subscribe = (f: () => void) => { subs.add(f); return () => { subs.delete(f); }; };
export function update(fn: (s: State) => State) {
  state = fn(state);
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* ignore */ }
  subs.forEach((f) => f());
}
export const useStore = (): State =>
  useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f); }, getState);

// ---- actions ----
export const answerWord = (id: string, ok: boolean, now = Date.now()) =>
  update((s) => ({ ...s, cards: { ...s.cards, [id]: review(s.cards[id], ok, now) } }));

export const addSkill = (skill: "listen" | "build" | "chunks", k: number, n: number) =>
  update((s) => ({ ...s, skills: { ...s.skills, [skill]: [s.skills[skill][0] + k, s.skills[skill][1] + n] } }));

export const rateSim = (q: number, ok: boolean) =>
  update((s) => {
    const [k, n] = s.sim[q] ?? [0, 0];
    return { ...s, sim: { ...s.sim, [q]: [k + (ok ? 1 : 0), n + 1] } };
  });

export const resetAll = () => update(() => fresh());
export const setProfile = (patch: Partial<Profile>) => update((s) => ({ ...s, profile: { ...s.profile, ...patch } }));

/** Ask the browser not to evict the saved progress (Safari may otherwise clear it after a week unused). */
export function requestPersistence() {
  try { void navigator.storage?.persist?.(); } catch { /* not supported */ }
}

/** Progress as a file the learner can keep, and restore on another device or after a reset. */
export const exportState = (): string => JSON.stringify(state);
export function importState(json: string): boolean {
  try {
    const saved = JSON.parse(json);
    if (!saved || saved.v !== 1 || typeof saved.cards !== "object") return false;
    update(() => ({ ...fresh(), ...saved, skills: { ...fresh().skills, ...saved.skills } }));
    return true;
  } catch { return false; }
}
export const markFreeze = () => update((s) => ({ ...s, freeze: [...s.freeze.slice(-60), Date.now()] }));
export const clearActive = () => update((s) => ({ ...s, active: null }));
export const setSpeed = (speed: number) => update((s) => ({ ...s, speed }));
export const toggleMute = () => update((s) => ({ ...s, mute: !s.mute }));
