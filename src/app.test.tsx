// @vitest-environment jsdom
// Smoke test: drive the real app through placement, a whole first session and the other pages.
import { StrictMode } from "react";
import { describe, it, expect, beforeAll, afterEach, vi } from "vitest";
import { render, screen, fireEvent, cleanup, act } from "@testing-library/react";
import { MantineProvider } from "@mantine/core";
import App from "./App";
import { getState, resetAll } from "./engine/store";
import { LESSONS } from "./content/days";
import { NEW_WORDS } from "./engine/pace";
import { tx } from "./lib/tx";

beforeAll(() => {
  window.matchMedia = ((q: string) => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {}, onchange: null, dispatchEvent: () => false })) as any;
  (globalThis as any).ResizeObserver = class { observe() {} unobserve() {} disconnect() {} };
  window.scrollTo = (() => {}) as any;
});
afterEach(() => { cleanup(); act(() => resetAll()); vi.useRealTimers(); });

const app = () => render(<MantineProvider><App /></MantineProvider>);
const click = (name: RegExp | string) => fireEvent.click(screen.getByRole("button", { name }));
const has = (name: RegExp) => screen.queryAllByRole("button", { name }).length > 0;

describe("app", () => {
  it("placement: three 'I don't know' answers end the test at lesson 1", () => {
    app();
    click(/Take the placement test/);
    for (let i = 0; i < 3; i++) click(/I don't know/);
    expect(screen.getByText(/Start at lesson 1: /)).toBeTruthy();
    click(/^Start at lesson 1$/);
    expect(getState().placed).toBe(true);
    expect(getState().tested).toEqual([]);
    expect(screen.getByText(LESSONS[0].t)).toBeTruthy();
  });

  it("a beginner can work through the whole first session, one step at a time", () => {
    vi.useFakeTimers();
    app();
    click(/Start with lesson 1/);
    click(/Start today's lesson/);
    // 1 spot the pattern, then understand
    expect(screen.getByRole("heading", { name: "Spot the pattern" })).toBeTruthy();
    click(/Always in second position/); click(/See the rule/);
    expect(screen.getByRole("heading", { name: "Understand" })).toBeTruthy();
    click(/Next idea/); click(/Got it/);
    // 2 new words: miss the first, know the rest
    expect(screen.getByRole("heading", { name: "New words" })).toBeTruthy();
    click(/Show meaning/); click(/Again/);
    let guard = 0;
    while (has(/Show meaning/) && guard++ < 200) { click(/Show meaning/); click(/Knew it/); }
    expect(Object.keys(getState().cards)).toHaveLength(NEW_WORDS.normal);
    expect(Object.values(getState().cards).filter((c) => c.lapses === 1)).toHaveLength(1);
    // 3 listen: always pick the first option
    expect(screen.getByRole("heading", { name: "Listen" })).toBeTruthy();
    guard = 0;
    while (screen.queryByRole("heading", { name: "Listen" }) && guard++ < 20) {
      if (has(/^Continue$/)) { click(/^Continue$/); break; }
      const opts = screen.getAllByRole("button").filter((b) => /\.$|\?$/.test(b.textContent ?? ""));
      fireEvent.click(opts[0]);
      click(/^Next$/);
    }
    // 4 build: five first-try solutions in a row end the drill early
    expect(screen.getByRole("heading", { name: "Build" })).toBeTruthy();
    for (let i = 0; i < 5; i++) {
      const en = LESSONS[0].s.map(([d, e]) => [tx(d), tx(e)]).find(([, e]) => screen.queryByText(e))!;
      for (const w of en[0].replace(/[.?!]$/, "").split(" ")) {
        const pool = document.querySelectorAll(".tiles:not(.ans) .tile");
        fireEvent.click([...pool].find((t) => t.textContent === w)!);
      }
      expect(screen.getByText("Richtig.")).toBeTruthy();
      click(/^Next$/);
    }
    expect(screen.getByText(/5 in a row on the first try/)).toBeTruthy();
    click(/^Continue$/);
    // 5 speak
    expect(screen.getByRole("heading", { name: "Speak" })).toBeTruthy();
    guard = 0;
    while (has(/^Check$/) && guard++ < 50) { click(/^Check$/); click(/Got it/); }
    // 6 free talk
    expect(screen.getByRole("heading", { name: "Free talk" })).toBeTruthy();
    for (let r = 0; r < 3; r++) {
      click(r === 0 ? /Start talking/ : /Start round/);
      act(() => { vi.advanceTimersByTime(46_000); });
      click(r < 2 ? /Next round/ : /^Done$/);
    }
    // 7 summary
    expect(screen.getByText(/Lesson 1 finished/)).toBeTruthy();
    expect(getState().done).toEqual([0]);
    // results are written once, at the summary
    expect(getState().skills.build).toEqual([5, 5]);
    expect(getState().skills.listen[1]).toBeGreaterThanOrEqual(5);
    expect(getState().log).toHaveLength(1);
    expect(getState().log[0].total).toBe(getState().skills.listen[1] + 5);
    // a clear end, with the two choices: stop, or go on
    expect(screen.getByText(/That is today's session/)).toBeTruthy();
    expect(has(/Start lesson 2 now/)).toBe(true);
    click(/Finish for today/);
    expect(screen.getByRole("heading", { name: "Today's lesson is done" })).toBeTruthy();
    expect(screen.getByText("Lesson done today")).toBeTruthy();
    expect(has(/Start lesson 2 now anyway/)).toBe(true);
    expect(screen.getByText(LESSONS[1].t)).toBeTruthy();
  });

  it("progress, reference and a civic lesson with the simulator all render", () => {
    vi.useFakeTimers();
    app();
    click(/Start with lesson 1/);
    click(/Progress/);
    expect(screen.getByText(/starting out/)).toBeTruthy();
    click(/Look up/);
    for (const tab of ["Little words (in, an, auf …)", "Verb chunks", "Connectors & scripts", "Interview questions", "The appointment", "The declaration", "Civic terms", "Free practice", "Zero-Freeze drill", "Print", "How German works"]) {
      fireEvent.click(screen.getByRole("tab", { name: tab }));
    }
    click(/Today/);
    click(/All lessons/);
    click(/15\. Demokratie und Rechtsstaat/);
    click(/Start today's lesson/);
    let guard = 0;
    while (!screen.queryByRole("heading", { name: "Caseworker simulator" }) && guard++ < 20) click(/Skip this step/);
    click(/First question/);
    for (let i = 0; i < 4; i++) {
      act(() => { vi.advanceTimersByTime(16_000); });
      click(/I kept talking/);
      if (i < 3) click(/Next question/);
    }
    expect(getState().sim[0]).toEqual([4, 4]);
    click(/Round complete/);
    // the conversation: main question, two interruptions at unannounced moments, then self-rating
    expect(screen.getByRole("heading", { name: "Conversation" })).toBeTruthy();
    click(/Start the conversation/);
    act(() => { vi.advanceTimersByTime(21_000); });
    expect(screen.getByText("The caseworker interrupts:")).toBeTruthy();
    act(() => { vi.advanceTimersByTime(21_000); });
    act(() => { vi.advanceTimersByTime(21_000); });
    fireEvent.click(screen.getByLabelText(/I kept talking/));
    fireEvent.click(screen.getByLabelText(/I understood the interruptions/));
    click(/^Continue$/);
    expect(getState().sim[0]).toEqual([5, 5]);
    expect(screen.getByRole("heading", { name: "Free talk" })).toBeTruthy();
  });

  it("speed-decider scores a round and Zero-Freeze opens from the home screen", () => {
    vi.useFakeTimers();
    app();
    click(/Start with lesson 1/);
    click(/Start the 5-minute drill/);
    expect(screen.getByRole("heading", { name: "Zero-Freeze drill" })).toBeTruthy();
    click(/Start 5 minutes/);
    act(() => { vi.advanceTimersByTime(301_000); });
    click(/^Done$/);
    expect(screen.getByText("Drill done today")).toBeTruthy();
    click(/Look up/);
    fireEvent.click(screen.getByRole("tab", { name: "Free practice" }));
    click(/Start 10 rounds/);
    for (let i = 0; i < 10; i++) {
      act(() => { vi.advanceTimersByTime(11_000); }); // let every round time out
      // the free-practice page has several exercises with a Next button; the speed-decider is the last
      if (i < 9) { const n = screen.getAllByRole("button", { name: /^Next$/ }); fireEvent.click(n[n.length - 1]); } else click(/^Result$/);
    }
    expect(screen.getByText(/0 of 10 correct · 0 points/)).toBeTruthy();
    expect(getState().skills.chunks).toEqual([0, 10]);
  });

  it("skipping every step does not finish the lesson, and StrictMode does not log twice", () => {
    render(<StrictMode><MantineProvider><App /></MantineProvider></StrictMode>);
    click(/Start with lesson 1/);
    click(/Start today's lesson/);
    let guard = 0;
    while (has(/Skip this step/) && guard++ < 20) click(/Skip this step/);
    expect(screen.getByText(/not counted as finished/)).toBeTruthy();
    expect(getState().done).toEqual([]);
    expect(getState().log).toHaveLength(1);
    // the lesson's words were fixed when it was opened, so starting it again offers the same batch
    expect(getState().intro[0]).toHaveLength(NEW_WORDS.normal);
  });

  it("a session that was left can be continued at the same step with its answers kept", () => {
    app();
    click(/Start with lesson 1/);
    click(/Start today's lesson/);
    click(/Always in second position/); click(/See the rule/);
    click(/Next idea/); click(/Got it/);
    // ten of the 45 new words, then leave in the middle of the deck
    for (let i = 0; i < 10; i++) { click(/Show meaning/); click(/Knew it/); }
    click(/Overview/);
    // what is needed to continue is in storage, so it also survives closing the app
    const stored = JSON.parse(localStorage.getItem("deutsch-os.v1")!);
    expect(stored.active).toMatchObject({ day: 0, i: 2 });
    expect(Object.keys(stored.cards)).toHaveLength(10);
    expect(screen.getByText(/You stopped at step 3 of 8/)).toBeTruthy();
    expect(has(/Start today's lesson/)).toBe(false);
    click(/Continue where you stopped/);
    expect(screen.getByRole("heading", { name: "New words" })).toBeTruthy();
    expect(screen.getByText(`0 / ${NEW_WORDS.normal - 10}`)).toBeTruthy(); // only the words not yet answered
    expect([...getState().active!.stats.completed].sort()).toEqual([0, 1]);
    let guard = 0;
    while (has(/Show meaning/) && guard++ < 100) { click(/Show meaning/); click(/Knew it/); }
    expect(screen.getByRole("heading", { name: "Listen" })).toBeTruthy();
    expect(getState().active).toMatchObject({ day: 0, i: 3 });
    // leaving again and choosing a fresh start discards the saved position, but never the words learned
    click(/Overview/);
    click(/Start this lesson from the beginning/);
    expect(screen.getByRole("heading", { name: "Spot the pattern" })).toBeTruthy();
    expect(Object.keys(getState().cards)).toHaveLength(NEW_WORDS.normal);
    expect(getState().active).toMatchObject({ day: 0, i: 0 });
  });

  it("finishing a session leaves nothing to resume", () => {
    app();
    click(/Start with lesson 1/);
    click(/Start today's lesson/);
    let guard = 0;
    while (has(/Skip this step/) && guard++ < 20) click(/Skip this step/);
    expect(getState().active).toBeNull();
    click(/Back to overview/);
    expect(has(/Continue where you stopped/)).toBe(false);
    expect(has(/Start today's lesson/)).toBe(true);
  });

  it("details entered under Settings appear in the practice sentences", () => {
    app();
    click(/Start with lesson 1/);
    click("Settings");
    fireEvent.change(screen.getByLabelText("First name"), { target: { value: "Ana" } });
    fireEvent.change(screen.getByLabelText("City you live in"), { target: { value: "Musterstadt" } });
    expect(getState().profile).toMatchObject({ name: "Ana", city: "Musterstadt" });
    // typing the country in English fills in the German form used after "aus"
    fireEvent.change(screen.getByLabelText(/Country of origin, in English/), { target: { value: "Turkey" } });
    expect(getState().profile).toMatchObject({ countryEn: "Turkey", country: "der Türkei" });
    expect(document.body.textContent).toContain("Ich komme aus der Türkei");
    expect(document.body.textContent).toContain("Ich heiße Ana.");
    // appearance, mute and speaking speed
    fireEvent.click(screen.getByRole("radio", { name: "Dark" }));
    expect(document.documentElement.getAttribute("data-mantine-color-scheme")).toBe("dark");
    fireEvent.click(screen.getByRole("radio", { name: "Light" }));
    expect(document.documentElement.getAttribute("data-mantine-color-scheme")).toBe("light");
    fireEvent.click(screen.getByRole("switch", { name: /Read German aloud automatically/ }));
    expect(getState().mute).toBe(true);
    fireEvent.click(screen.getByRole("radio", { name: "Slow" }));
    expect(getState().speed).toBe(0.7);
    click(/Today/);
    click(/Start today's lesson/);
    click(/Always in second position/); click(/See the rule/);
    expect(document.body.textContent).toContain("Ich bin Ana.");
    expect(document.body.textContent).toContain("Ich wohne in Musterstadt.");
  });
});
