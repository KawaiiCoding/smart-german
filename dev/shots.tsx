// Visual check harness (dev server only, not part of the build).
// Opens one screen directly so it can be inspected or screenshotted on a phone:
//   /dev/shots.html?v=home | placement | progress | ref | session&day=0&step=3
import "@mantine/core/styles.css";
import "../src/app.css";
import { createRoot } from "react-dom/client";
import { AppShell, Container, MantineProvider, createTheme, Text } from "@mantine/core";
import { getState, update } from "../src/engine/store";
import { applyPlacement, planSession } from "../src/engine/plan";
import { review } from "../src/engine/srs";
import { EVERYDAY } from "../src/content/words";
import { Home } from "../src/pages/Home";
import { Placement } from "../src/pages/Placement";
import { ProgressPage } from "../src/pages/Progress";
import { Reference } from "../src/pages/Reference";
import { Session } from "../src/pages/Session";
import { SettingsPage } from "../src/pages/Settings";
import { PrepReference } from "../src/exercises/PrepCards";

const q = new URLSearchParams(location.search);
const v = q.get("v") ?? "home";
const now = Date.now();
if (v !== "placement") {
  // a learner three lessons in, with some answers on record
  update((s) => {
    const n = applyPlacement({ ...s, cards: {}, done: [], log: [], intro: {} }, 0, 0, 0, 0);
    const cards = Object.fromEntries(EVERYDAY.slice(0, 120).map((w, i) => [w.id, review(undefined, i % 5 !== 0, now - 2 * 86_400_000)]));
    return { ...n, cards, done: [0, 1, 2], skills: { listen: [19, 24], build: [20, 24], chunks: [6, 10] }, sim: { 7: [2, 3] },
      log: [{ day: 1, date: now - 86_400_000, correct: 14, total: 16, newWords: 45, pace: "normal" }, { day: 2, date: now, correct: 15, total: 16, newWords: 45, pace: "normal" }] };
  });
}
if (q.get("paused")) {
  // a lesson that was left at its third step
  const steps = planSession(getState(), 3, now);
  update((st) => ({ ...st, active: { day: 3, i: 2, steps, started: now, stats: { review: [20, 24], listen: [0, 0], build: [0, 0], newKnown: 0, newTotal: 0, missed: null, completed: [0, 1] } } }));
}
const screen =
  v === "placement" ? <Placement />
  : v === "progress" ? <ProgressPage />
  : v === "ref" ? <Reference />
  : v === "settings" ? <SettingsPage />
  : v === "preps" ? <PrepReference />
  : v === "session" ? <Session day={+(q.get("day") ?? 0)} startAt={+(q.get("step") ?? 0)} onExit={() => {}} />
  : <Home onStart={() => {}} onFreeze={() => {}} onProfile={() => {}} />;

createRoot(document.getElementById("root")!).render(
  <MantineProvider theme={createTheme({ primaryColor: "indigo", defaultRadius: "md" })} defaultColorScheme="light">
    <AppShell header={{ height: 52 }} padding="md">
      <AppShell.Header px="md"><Text fw={800} lh="52px">Deutsch OS</Text></AppShell.Header>
      <AppShell.Main><Container size="lg" pb={60} px={{ base: 0, sm: "md" }}>{screen}</Container></AppShell.Main>
    </AppShell>
  </MantineProvider>,
);
