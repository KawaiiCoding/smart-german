// @vitest-environment jsdom
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";

// A stand-in for the browser's speech engine that records the order of calls.
// The real behaviour these tests encode was measured in Safari with dev/speech-check.html.
class Utterance {
  text: string; lang = ""; rate = 1; volume = 1; voice: any;
  onstart?: () => void; onerror?: (e: unknown) => void;
  private l: Record<string, (() => void)[]> = {};
  constructor(t: string) { this.text = t; }
  addEventListener(type: string, fn: () => void) { (this.l[type] ??= []).push(fn); }
  fire(type: "start" | "end" | "error", e?: unknown) {
    (this.l[type] ?? []).forEach((f) => f());
    if (type === "start") this.onstart?.();
    if (type === "error") this.onerror?.(e);
  }
}
let calls: string[];
let queue: Utterance[];
const engine = () => (window as any).speechSynthesis;

beforeEach(() => {
  calls = []; queue = [];
  vi.resetModules();
  vi.useFakeTimers();
  (window as any).SpeechSynthesisUtterance = Utterance;
  (window as any).speechSynthesis = {
    speaking: false, pending: false, paused: false,
    getVoices: () => [{ name: "Anna", lang: "de-DE", localService: true }, { name: "Samantha", lang: "en-US", localService: true }, { name: "Schweiz", lang: "de-CH", localService: true }],
    cancel: () => calls.push("cancel"),
    resume: () => calls.push("resume"),
    speak: (u: Utterance) => { calls.push(`speak:${u.text}`); queue.push(u); },
  };
});
afterEach(() => vi.useRealTimers());

describe("speech", () => {
  it("from idle, speaks at once inside the tap, with no timer (iOS drops delayed first speech)", async () => {
    const { say } = await import("./speech");
    say("Guten Tag");
    expect(calls).toEqual(["speak:Guten Tag"]);
    expect(vi.getTimerCount()).toBe(0);
    expect(queue[0].lang).toBe("de-DE");
    expect(queue[0].voice.name).toBe("Anna"); // standard German, not the Swiss or English voice
  });

  it("while a sentence is playing: cancel, wait the gap, then speak (Safari drops speech queued right after cancel)", async () => {
    const { say, GAP_MS } = await import("./speech");
    say("eins"); queue[0].fire("start");
    say("zwei");
    expect(calls).toEqual(["speak:eins", "cancel"]);
    vi.advanceTimersByTime(GAP_MS - 1);
    expect(calls).toHaveLength(2);
    vi.advanceTimersByTime(2);
    expect(calls).toEqual(["speak:eins", "cancel", "speak:zwei"]);
  });

  it("does not cancel a sentence that has not started yet (that cancel is lost and the new sentence queues behind)", async () => {
    const { say, GAP_MS } = await import("./speech");
    say("eins");
    say("zwei"); // "eins" was handed over a moment ago and has not started
    expect(calls).toEqual(["speak:eins"]);
    queue[0].fire("start");
    expect(calls).toEqual(["speak:eins", "cancel"]);
    vi.advanceTimersByTime(GAP_MS + 1);
    expect(calls).toEqual(["speak:eins", "cancel", "speak:zwei"]);
  });

  it("the newest request wins, and a sentence that never starts does not block the next one", async () => {
    const { say, GAP_MS } = await import("./speech");
    say("eins");
    say("zwei"); say("drei"); // "eins" never reports a start
    vi.advanceTimersByTime(700 + GAP_MS);
    expect(calls).toEqual(["speak:eins", "cancel", "speak:drei"]);
  });

  it("after a sentence has finished, the next one starts at once again", async () => {
    const { say } = await import("./speech");
    say("eins"); queue[0].fire("start"); queue[0].fire("end");
    say("zwei");
    expect(calls).toEqual(["speak:eins", "speak:zwei"]);
  });

  it("resumes a paused engine, and never calls resume otherwise", async () => {
    const { say } = await import("./speech");
    engine().paused = true;
    say("eins");
    expect(calls).toEqual(["resume", "speak:eins"]);
  });

  it("unlocks once on the first tap", async () => {
    const { unlockSpeechOnFirstTouch } = await import("./speech");
    unlockSpeechOnFirstTouch();
    window.dispatchEvent(new Event("touchend"));
    window.dispatchEvent(new Event("click"));
    window.dispatchEvent(new Event("click"));
    expect(calls.filter((c) => c === "speak:")).toHaveLength(1);
  });

  it("the sound test reports what the device did", async () => {
    const { soundCheck } = await import("./speech");
    const { explain } = await import("../pages/Settings");
    const started = soundCheck(); queue[queue.length - 1].fire("start");
    expect(await started).toMatchObject({ result: "started", german: 2, voice: "Anna (de-DE)" });
    expect(explain(await started)).toMatch(/silent switch/);
    queue[queue.length - 1].fire("end");
    const failed = soundCheck(); queue[queue.length - 1].fire("error", { error: "not-allowed" });
    expect((await failed).result).toBe("error: not-allowed");
    engine().getVoices = () => [{ name: "Samantha", lang: "en-US", localService: true }];
    const noGerman = soundCheck(); queue[queue.length - 1].fire("start");
    expect(explain(await noGerman)).toMatch(/no German voice/);
  });

  it("an English country name gives the German form used after aus", async () => {
    const { germanCountry } = await import("./countries");
    expect(germanCountry("India")).toBe("Indien");
    expect(germanCountry("  turkey ")).toBe("der Türkei");
    expect(germanCountry("The Netherlands")).toBe("den Niederlanden");
    expect(germanCountry("USA")).toBe("den USA");
    expect(germanCountry("Atlantis")).toBeNull();
  });
});
