// @vitest-environment jsdom
import { describe, it, expect, beforeEach, vi } from "vitest";

// A stand-in for the browser's speech engine that records the order of calls.
let calls: string[];
let queue: { text: string; onstart?: () => void; onerror?: (e: unknown) => void }[];
beforeEach(() => {
  calls = []; queue = [];
  vi.resetModules();
  (window as any).SpeechSynthesisUtterance = class { text: string; lang = ""; rate = 1; volume = 1; voice: unknown; onstart?: () => void; onerror?: (e: unknown) => void; constructor(t: string) { this.text = t; } };
  (window as any).speechSynthesis = {
    speaking: false, pending: false,
    getVoices: () => [{ name: "Anna", lang: "de-DE", localService: true }, { name: "Samantha", lang: "en-US", localService: true }, { name: "Schweiz", lang: "de-CH", localService: true }],
    cancel: () => calls.push("cancel"),
    resume: () => calls.push("resume"),
    speak: (u: any) => { calls.push(`speak:${u.text}`); queue.push(u); },
  };
});

describe("speech", () => {
  it("speaks synchronously inside the tap, never through a timer (iOS drops delayed speech)", async () => {
    const timers = vi.spyOn(window, "setTimeout");
    const { say } = await import("./speech");
    (window as any).speechSynthesis.speaking = true; // something is still playing
    say("Guten Tag");
    expect(calls).toEqual(["cancel", "resume", "speak:Guten Tag"]);
    expect(timers).not.toHaveBeenCalled();
    expect((queue[0] as any).lang).toBe("de-DE");
    expect((queue[0] as any).voice.name).toBe("Anna"); // standard German, not the Swiss or English voice
  });

  it("unlocks once on the first tap and then leaves the queue alone", async () => {
    const { unlockSpeechOnFirstTouch, say } = await import("./speech");
    unlockSpeechOnFirstTouch();
    window.dispatchEvent(new Event("touchend"));
    window.dispatchEvent(new Event("click"));
    window.dispatchEvent(new Event("click"));
    expect(calls.filter((c) => c === "speak:")).toHaveLength(1);
    // a sentence asked for by the same tap is the last thing queued: nothing cancels it afterwards
    say("Hallo");
    expect(calls[calls.length - 1]).toBe("speak:Hallo");
  });

  it("the sound test reports what the device did", async () => {
    const { soundCheck } = await import("./speech");
    const { explain } = await import("../pages/Settings");
    const started = soundCheck(); queue[queue.length - 1].onstart!();
    expect(await started).toMatchObject({ result: "started", german: 2, voice: "Anna (de-DE)" });
    expect(explain(await started)).toMatch(/silent switch/);
    const failed = soundCheck(); queue[queue.length - 1].onerror!({ error: "not-allowed" });
    expect((await failed).result).toBe("error: not-allowed");
    (window as any).speechSynthesis.getVoices = () => [{ name: "Samantha", lang: "en-US", localService: true }];
    const noGerman = soundCheck(); queue[queue.length - 1].onstart!();
    expect(explain(await noGerman)).toMatch(/no German voice/);
  });
});
