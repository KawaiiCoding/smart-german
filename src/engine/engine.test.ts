import { describe, it, expect } from "vitest";
import { DAY, review, recallP, isDue, expectedKnown, dueIds } from "./srs";
import { nextPace, NEW_WORDS } from "./pace";
import { wilson, estimateLevel, bandOf, forecast } from "./level";
import { nextTier, isFinished, placementLevel, START_DAY, type Trial } from "./placement";
import { newWords, planSession, applyPlacement, currentDay, mixIn, lessonWords } from "./plan";
import { LESSONS } from "../content/days";
import { EVERYDAY, CIVIC, ALL_WORDS } from "../content/words";
import { PLACEMENT } from "../content/placement";
import { SPOT } from "../content/spot";
import { QA } from "../content/interview";
import type { State } from "./store";
import { DEFAULT_PROFILE, fill } from "../lib/profile";

const T0 = 1_800_000_000_000;
const blank = (): State => ({ v: 1, placed: false, placement: null, done: [], tested: [], cards: {}, skills: { listen: [0, 0], build: [0, 0], chunks: [0, 0] }, sim: {}, profile: { ...DEFAULT_PROFILE }, active: null, freeze: [], tarzan: 0, intro: {}, retry: [], log: [], pace: "normal", mute: false, speed: 0.9 });

describe("spaced repetition", () => {
  it("recall is 100% right after review and 90% after one stability interval", () => {
    const c = review(undefined, true, T0);
    expect(recallP(c, T0)).toBe(1);
    expect(recallP(c, T0 + c.s * DAY)).toBeCloseTo(0.9, 5);
  });
  it("an unknown new word is due the next day, a known one after about four", () => {
    const miss = review(undefined, false, T0), hit = review(undefined, true, T0);
    expect(isDue(miss, T0 + DAY)).toBe(true);
    expect(isDue(hit, T0 + DAY)).toBe(false);
    expect(isDue(hit, T0 + 4 * DAY)).toBe(true);
  });
  it("stability grows on a timely success and shrinks on a lapse", () => {
    const c = review(undefined, true, T0);
    expect(review(c, true, T0 + 4 * DAY).s).toBeCloseTo(10, 5);
    expect(review(c, false, T0 + 4 * DAY).s).toBeCloseTo(1.2, 5);
  });
  it("an immediate repeat barely changes stability", () => {
    const c = review(undefined, true, T0);
    expect(review(c, true, T0 + 60_000).s).toBeLessThan(c.s * 1.01);
  });
  it("expected known words is the sum of recall probabilities; weakest cards come first", () => {
    const cards = { a: review(undefined, true, T0), b: review(undefined, false, T0) };
    const now = T0 + 5 * DAY;
    expect(expectedKnown(cards, now)).toBeCloseTo(recallP(cards.a, now) + recallP(cards.b, now), 8);
    expect(dueIds(cards, now)).toEqual(["b", "a"]);
  });
});

describe("pace", () => {
  it("holds accuracy in the 80-90% band, one step at a time, and ignores tiny samples", () => {
    expect(nextPace("normal", 5, 10)).toBe("slow");
    expect(nextPace("fast", 15, 20)).toBe("normal");
    expect(nextPace("normal", 19, 20)).toBe("fast");
    expect(nextPace("slow", 19, 20)).toBe("normal");
    expect(nextPace("slow", 17, 20)).toBe("slow");
    expect(nextPace("fast", 16, 20)).toBe("fast");
    expect(nextPace("fast", 1, 5)).toBe("fast");
  });
});

describe("level estimate", () => {
  it("wilson interval contains the observed rate and narrows with evidence", () => {
    const [lo, hi] = wilson(8, 10), [lo2, hi2] = wilson(80, 100);
    expect(lo).toBeLessThan(0.8); expect(hi).toBeGreaterThan(0.8);
    expect(hi2 - lo2).toBeLessThan(hi - lo);
  });
  it("is zero with no evidence and never claims more than the evidence supports", () => {
    const base = { totalWords: 900, totalLessons: 30, questionsPractised: 0, structure: { k: 0, n: 0 }, speaking: { k: 0, n: 0 } };
    const none = estimateLevel({ ...base, expectedKnownWords: 0, lessonsDone: 0 });
    expect(none.score).toBe(0); expect(none.band).toMatch(/starting out/);
    // knowing every word but never having built a sentence or spoken caps the score at 40%
    const wordsOnly = estimateLevel({ ...base, expectedKnownWords: 900, lessonsDone: 0 });
    expect(wordsOnly.score).toBeCloseTo(0.4, 5);
    const full = estimateLevel({ expectedKnownWords: 900, totalWords: 900, lessonsDone: 30, totalLessons: 30, questionsPractised: 8, structure: { k: 200, n: 200 }, speaking: { k: 50, n: 50 } });
    expect(full.score).toBeCloseTo(1, 5);
    expect(full.low).toBeLessThan(full.score);
    expect(bandOf(0.9)).toMatch(/B1/);
  });
  it("forecast needs two sessions and uses the last seven days", () => {
    expect(forecast([T0], 20, T0)).toBeNull();
    const f = forecast([T0 - 2 * DAY, T0 - DAY, T0], 14, T0)!;
    expect(f.perWeek).toBe(3);
    expect(Math.round((f.finish! - T0) / DAY)).toBe(33);
    // a learner with history but no session in the last week gets "no rhythm", not "after two sessions"
    expect(forecast([T0 - 20 * DAY, T0 - 10 * DAY, T0 - 9 * DAY], 10, T0)).toEqual({ perWeek: 0, finish: null });
  });
});

describe("placement staircase", () => {
  const run = (mastered: number): Trial[] => {
    const h: Trial[] = [];
    while (!isFinished(h)) { const tier = nextTier(h); h.push({ tier, ok: tier < mastered }); }
    return h;
  };
  it("recovers the number of mastered tiers for a consistent learner", () => {
    for (let m = 0; m <= 4; m++) expect(placementLevel(run(m))).toBe(m);
    expect(placementLevel(run(5))).toBe(4);
  });
  it("stops early for a complete beginner", () => {
    expect(run(0)).toHaveLength(3);
  });
  it("has enough items in every tier for the longest possible run", () => {
    // a perfect run asks the top tier eight times (questions 5 to 12); no other tier can exceed seven
    for (let t = 0; t < 5; t++) expect(PLACEMENT.filter((p) => p.tier === t).length).toBeGreaterThanOrEqual(t === 4 ? 8 : 7);
    PLACEMENT.forEach((p) => expect(p.opts[p.a]).toBeTruthy());
  });
});

describe("session planning", () => {
  it("content is complete and consistent", () => {
    expect(LESSONS).toHaveLength(30);
    expect(QA).toHaveLength(8);
    expect(new Set(ALL_WORDS.map((w) => w.id)).size).toBe(ALL_WORDS.length);
    // the owner's targets: 900 everyday word families and 180 civic terms
    expect(EVERYDAY.length).toBeGreaterThanOrEqual(900);
    expect(Object.values(CIVIC).flat().length).toBeGreaterThanOrEqual(180);
    // planned with the real function: at the normal pace, with reviews keeping up, every word
    // has been introduced by the end of the 30 lessons
    const cards: Record<string, ReturnType<typeof review>> = {};
    for (let d = 0; d < 30; d++) newWords(cards, d, "normal").forEach((w) => { cards[w.id] = review(undefined, true, T0); });
    expect(Object.keys(cards)).toHaveLength(ALL_WORDS.length);
    Object.entries(SPOT).forEach(([, sp]) => expect(sp.opts[sp.a]).toBeTruthy());
    ALL_WORDS.forEach((w) => { expect(w.de).toBeTruthy(); expect(w.en).toBeTruthy(); });
    LESSONS.forEach((l) => { expect(l.learn.length).toBeGreaterThan(0); l.s.forEach((p) => expect(p).toHaveLength(2)); });
  });
  it("a first session follows the fixed order and has no review step", () => {
    expect(planSession(blank(), 0, T0).map((s) => s.k)).toEqual(["spot", "learn", "words", "listen", "build", "speak", "mono", "summary"]);
  });
  it("new words respect the pace budget, civic packs come first, week 4 only catches up, backlog holds new words back", () => {
    expect(newWords({}, 0, "slow")).toHaveLength(NEW_WORDS.slow);
    expect(newWords({}, 0, "fast")).toHaveLength(NEW_WORDS.fast);
    const civicDay = newWords({}, 14, "normal");
    expect(civicDay.slice(0, CIVIC[14].length)).toEqual(CIVIC[14]);
    expect(civicDay.length).toBe(Math.max(CIVIC[14].length + 10, NEW_WORDS.normal));
    expect(newWords({}, 25, "fast")).toHaveLength(NEW_WORDS.slow);
    const all = Object.fromEntries(ALL_WORDS.map((w) => [w.id, review(undefined, true, T0)]));
    expect(newWords(all, 25, "fast")).toHaveLength(0);
    // 70 due cards is 10 more than fit into one review: 10 fewer new words; a large backlog stops them
    expect(newWords({}, 0, "normal", 70)).toHaveLength(NEW_WORDS.normal - 10);
    expect(newWords({}, 0, "normal", 500)).toHaveLength(0);
  });
  it("earlier sentences are interleaved into Build and Speak, never into the first Listen", () => {
    expect(mixIn(0, 3)).toHaveLength(0);
    const earlier = new Set(LESSONS.slice(0, 5).flatMap((l) => l.s.map((p) => fill(p[0], DEFAULT_PROFILE))));
    const steps = planSession(blank(), 5, T0);
    const get = (k: string) => (steps.find((x) => x.k === k) as any).s as [string, string][];
    expect(get("listen")).toEqual(LESSONS[5].s.map(([de, en]) => [fill(de, DEFAULT_PROFILE), fill(en, DEFAULT_PROFILE)]));
    expect(get("build")).toHaveLength(LESSONS[5].s.length + 3);
    expect(get("build").filter((p) => earlier.has(p[0]))).toHaveLength(3);
    expect(get("speak")).toEqual(get("build"));
    // rehearsal lessons without new sentences retrieve six older ones
    expect((planSession(blank(), 21, T0).find((x) => x.k === "speak") as any).s).toHaveLength(6);
  });
  it("free talk shrinks over three rounds", async () => {
    const { rounds } = await import("../exercises/Mono");
    expect(rounds(60)).toEqual([60, 45, 30]);
  });
  it("due words open the next session, weakest first", () => {
    const s = blank();
    s.cards = { ich: review(undefined, false, T0), du: review(undefined, true, T0) };
    const steps = planSession(s, 1, T0 + DAY);
    expect(steps[0]).toMatchObject({ k: "review" });
    expect((steps[0] as any).words.map((w: any) => w.id)).toEqual(["ich"]);
  });
  it("placement skips lessons without pretending their words are known", () => {
    const s = applyPlacement(blank(), 2, 12, 8, START_DAY[2]);
    expect(currentDay(s)).toBe(START_DAY[2]);
    expect(Object.keys(s.cards)).toHaveLength(0);
    expect(expectedKnown(s.cards, T0)).toBe(0);
    expect(newWords(s.cards, 5, "normal")[0]).toEqual(EVERYDAY[0]);
    // choosing to start at lesson 1 keeps the measured level
    expect(applyPlacement(blank(), 3, 12, 10, 0)).toMatchObject({ tested: [], placement: { level: 3, start: 0 } });
  });
  it("a lesson's new words are fixed once chosen, so reopening it does not pull in more", () => {
    const s = blank();
    const first = lessonWords(s, 0, T0);
    s.intro = { 0: first.map((w) => w.id) };
    first.slice(0, 10).forEach((w) => { s.cards[w.id] = review(undefined, true, T0); });
    expect(lessonWords(s, 0, T0)).toEqual(first.slice(10));
    first.forEach((w) => { s.cards[w.id] = review(undefined, true, T0); });
    expect(lessonWords(s, 0, T0)).toHaveLength(0);
  });
  it("the level only counts lessons with scored answers, and a backwards clock cannot corrupt a card", async () => {
    const { levelOf } = await import("./insight");
    const placed = applyPlacement(blank(), 4, 12, 12, START_DAY[4]);
    placed.skills.listen = [1, 1];
    expect(levelOf(placed, T0).parts.structure).toBe(0);
    expect(levelOf(placed, T0).band).toMatch(/Stage 1/);
    const c = review(review(undefined, false, T0), true, T0 - DAY);
    expect(c.s).toBeGreaterThan(0);
    expect(recallP(c, T0)).toBeLessThanOrEqual(1);
  });
});

describe("speed-decider", () => {
  it("always offers the right answer once, with three distinct wrong ones", async () => {
    const { optionsFor, points } = await import("../exercises/SpeedDecider");
    const { VERBS } = await import("../content/interview");
    expect(VERBS).toHaveLength(20);
    VERBS.forEach((v) => {
      const o = optionsFor(v);
      expect(new Set(o).size).toBe(4);
      expect(o.filter((x) => x === `${v[1]} ${v[2]}`)).toHaveLength(1);
    });
    expect(points(1, 1)).toBe(200);
    expect(points(0, 3)).toBe(150);
    expect(points(0.5, 5)).toBe(300);
  });
});

describe("colour-coding", () => {
  it("marks the verb bracket, connectors and case markers", async () => {
    const { tones } = await import("../lib/colorize");
    expect(tones("Ich muss morgen arbeiten.")).toEqual([null, "vb", null, "vb"]);
    expect(tones("Ich rufe Sie morgen an.")).toEqual([null, "vb", null, null, "vb"]);
    expect(tones("Sprechen Sie Englisch?")).toEqual(["vb", null, null]);
    expect(tones("Ich lerne Deutsch, weil ich hier lebe.")).toEqual([null, "vb", null, "ka", null, null, "vb"]);
    expect(tones("Ich habe den Termin vergessen.")).toEqual([null, "vb", "akk", null, "vb"]);
    expect(tones("Ich fahre mit der U-Bahn zur Arbeit.")).toEqual([null, "vb", null, "dat", null, "dat", null]);
    // nouns that look like verbs stay uncoloured
    expect(tones("Jüdisches Leben gehört zu Deutschland.")).toEqual([null, null, "vb", null, null]);
    // fixed chunks after auf / an take the target form, never the dem colour
    expect(tones("Ich warte auf den Bus.")).toEqual([null, "vb", null, "akk", null]);
    expect(tones("Ich warte seit Monaten auf meinen Termin.")[5]).toBe("akk");
    expect(tones("Ich wohne in der Nähe.")[3]).toBe("dat");
    expect(tones("Wie meinen Sie das genau?")[1]).toBe("vb");
    expect(tones("Wie geht es jetzt weiter?")).toEqual([null, "vb", null, null, "vb"]);
  });
});

describe("personal details", () => {
  const me = { ...DEFAULT_PROFILE, name: "Ana", city: "Musterstadt", country: "Brasilien", countryEn: "Brazil", years: 1 };
  it("fills the learner's details into sentences and falls back to the sample for empty fields", () => {
    expect(fill("Ich heiße {name} und wohne seit {yearsDe} in {city}.", me)).toBe("Ich heiße Ana und wohne seit einem Jahr in Musterstadt.");
    expect(fill("I have lived in {city} for {yearsEn}.", { ...me, years: 7 })).toBe("I have lived in Musterstadt for 7 years.");
    expect(fill("Ich komme aus {country}.", { ...me, country: "  " })).toBe("Ich komme aus Kanada.");
    expect(fill("Kein Platzhalter.", me)).toBe("Kein Platzhalter.");
  });
  it("planned sentences carry the learner's details, and no content file leaves a placeholder unfilled", () => {
    const s = blank(); s.profile = me;
    const listen = (planSession(s, 0, T0).find((x) => x.k === "listen") as any).s as [string, string][];
    expect(listen.some(([de]) => de === "Ich heiße Ana.")).toBe(true);
    const all = JSON.stringify([LESSONS, QA]);
    const tokens = new Set([...all.matchAll(/\{(\w+)\}/g)].map((m) => m[1]));
    tokens.forEach((t) => expect(["name", "city", "country", "countryEn", "job", "jobEn", "yearsDe", "yearsEn", "year"]).toContain(t));
  });
});

describe("pictures", () => {
  it("every word picture belongs to a real word, and every lesson diagram exists", async () => {
    const { WORD_PIC } = await import("../content/wordPics");
    const { DIAGRAMS, IDEA_PIC } = await import("../content/diagrams");
    const { WORD_BY_ID } = await import("../content/words");
    const unknown = Object.keys(WORD_PIC).filter((id) => !WORD_BY_ID[id]);
    expect(unknown).toEqual([]);
    Object.entries(IDEA_PIC).forEach(([where, id]) => {
      const [lesson, idea] = where.split("-").map(Number);
      expect(DIAGRAMS[id], id).toBeTruthy();
      expect(LESSONS[lesson].learn[idea], where).toBeTruthy();
    });
  });
});
