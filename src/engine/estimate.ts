import { LESSONS } from "../content/days";
import type { Step } from "./plan";

// Rough seconds per item, used only to tell the learner how long a session will take.
const PER = { word: 9, listen: 18, build: 40, speak: 20, idea: 150, spot: 90, sim: 50, card: 360, topic: 120, appointment: 480, lego: 180, tarzan: 300, speed: 120, line: 60, preps: 240 };

/** Estimated length of a session in minutes, rounded to the nearest five. It is an estimate, not a promise. */
export function estimateMinutes(steps: Step[], day: number): number {
  const L = LESSONS[day];
  let s = 0;
  for (const st of steps) {
    switch (st.k) {
      case "review": case "words": s += st.words.length * PER.word; break;
      case "listen": s += Math.min(st.s.length, 8) * PER.listen; break;
      case "build": s += st.s.length * PER.build; break;
      case "speak": s += st.s.length * PER.speak; break;
      case "learn": s += L.learn.length * PER.idea; break;
      case "spot": s += PER.spot; break;
      case "sim": s += st.n * PER.sim; break;
      case "card": s += PER.card; break;
      case "talk": s += st.topics.length * PER.topic; break;
      case "appointment": s += PER.appointment; break;
      case "lego": s += PER.lego; break;
      case "tarzan": s += PER.tarzan; break;
      case "speed": s += PER.speed; break;
      case "loyalty": s += st.points.length * PER.line; break;
      case "preps": s += PER.preps; break;
      case "mono": s += L.mono.secs * 2.25 + 60; break; // three rounds: full, three quarters, half
      case "summary": break;
    }
  }
  return Math.max(5, Math.round(s / 300) * 5);
}

const sameDay = (a: number, b: number) => new Date(a).toDateString() === new Date(b).toDateString();
/** Sessions finished today (local calendar day). */
export const doneToday = (dates: number[], now: number): number => dates.filter((d) => sameDay(d, now)).length;
