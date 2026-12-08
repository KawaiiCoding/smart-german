import { useEffect, useRef, useState } from "react";
import { Button, Card, Group, Progress, Stack, Table, Text, Title } from "@mantine/core";
import { IconArrowLeft, IconVolume, IconVolumeOff } from "@tabler/icons-react";
import { LESSONS, type Pair } from "../content/days";
import { SPOT } from "../content/spot";
import { currentDay, lessonWords, planSession, type Step } from "../engine/plan";
import { nextPace, paceReason, type Pace } from "../engine/pace";
import { getState, toggleMute, update, useStore } from "../engine/store";
import { isDue } from "../engine/srs";
import { say } from "../lib/speech";
import { levelOf, pct, reviewTomorrow } from "../engine/insight";
import { Learn } from "../exercises/Learn";
import { WordDeck, SpeakDeck } from "../exercises/Decks";
import { Listen } from "../exercises/Listen";
import { Build } from "../exercises/Build";
import { Mono } from "../exercises/Mono";
import { Simulator } from "../exercises/Simulator";
import { QuestionCard } from "../exercises/QuestionCard";
import { Tarzan } from "../exercises/Tarzan";
import { Lego } from "../exercises/Lego";
import { Spot } from "../exercises/Spot";
import { SpeedDecider } from "../exercises/SpeedDecider";
import { Conversation } from "../exercises/Conversation";
import { Appointment } from "../exercises/Appointment";
import { LoyaltyWalk } from "../exercises/LoyaltyWalk";
import { PrepWalk } from "../exercises/PrepCards";

export const STEP_INFO: Record<Step["k"], [title: string, why: string]> = {
  review: ["Review", "Words from earlier sessions that your memory is about to lose. You see the meaning: say the German aloud, then check."],
  spot: ["Spot the pattern", "Look at the examples and work out the rule yourself. It is explained on the next screen."],
  learn: ["Understand", "One idea at a time. Hear the examples, then say them aloud."],
  words: ["New words", "Say each word aloud, then check the meaning. Words you miss come back in a moment and again tomorrow."],
  listen: ["Listen", "Hear the sentence and choose what it means."],
  build: ["Build", "Put the words in the right order. Watch where the verb goes. A few sentences from earlier lessons are mixed in."],
  speak: ["Speak", "Read the English, say the German aloud, then check yourself."],
  card: ["Interview question", "Study the question. Answer it aloud before you open the model."],
  sim: ["Caseworker simulator", "Unscripted questions against a 15-second clock."],
  speed: ["Speed-decider", "The verb, its little word, and den or dem, as one reflex. Ten seconds each."],
  talk: ["Conversation", "One topic the way it can go in the office: you answer, the caseworker interrupts and steers, you pick up."],
  appointment: ["The appointment", "Start to finish: documents, a short conversation on the topics, signing, reading the declaration aloud."],
  loyalty: ["The declaration, line by line", "These are lines from the declaration you sign. Understand each one and say it in your own words."],
  preps: ["Little words with pictures", "in, an, auf, mit, für … One picture each. Green means it is there, red means it travels there."],
  lego: ["Sentence Lego", "Build sentences from bricks and say each one aloud."],
  tarzan: ["Upgrade", "Turn a blunt thought into proper German with two connectors."],
  mono: ["Free talk", "No script. The same talk three times, with less time each round."],
  summary: ["Summary", ""],
};

/**
 * Results are kept per step and written to the store once, in the summary.
 * Redoing a step through "Previous step" therefore replaces its result instead of adding to it.
 */
interface Stats {
  review: [number, number];
  listen: [number, number];
  build: [number, number];
  newKnown: number;
  newTotal: number;
  missed: Pair[] | null; // null = the Speak step was not completed
  completed: Set<number>; // indexes of steps actually finished, not skipped
}

/** Lists inside a saved plan are brought up to date: words already answered do not come back. */
function refresh(steps: Step[], now: number): Step[] {
  const cards = getState().cards;
  return steps.map((st) =>
    st.k === "words" ? { ...st, words: st.words.filter((w) => !cards[w.id]) }
    : st.k === "review" ? { ...st, words: st.words.filter((w) => cards[w.id] && isDue(cards[w.id], now)) }
    : st);
}
const emptyDeck = (st: Step) => (st.k === "words" || st.k === "review") && st.words.length === 0;

export function Session({ day, onExit, onNext, startAt = 0, resume = false }: { day: number; onExit: () => void; onNext?: (day: number) => void; startAt?: number; resume?: boolean }) {
  const s = useStore();
  // either continue the saved session of this lesson, or plan a new one
  const [init] = useState(() => {
    const now = Date.now();
    const saved = getState().active;
    if (resume && saved && saved.day === day) {
      const steps = refresh(saved.steps, now);
      const completed = new Set(saved.stats.completed);
      let i = Math.min(saved.i, steps.length - 1);
      // a word deck that was finished card by card before leaving counts as done
      while (i < steps.length - 1 && emptyDeck(steps[i])) { completed.add(i); i++; }
      return { steps, i, stats: { ...saved.stats, completed } as Stats, started: saved.started };
    }
    const steps = planSession(getState(), day, now);
    // fix this lesson's new words the first time it is opened, so a restart cannot pull in more
    if (!getState().intro[day]) {
      const ids = lessonWords(getState(), day, now).map((w) => w.id);
      update((st) => (st.intro[day] ? st : { ...st, intro: { ...st.intro, [day]: ids } }));
    }
    const stats: Stats = { review: [0, 0], listen: [0, 0], build: [0, 0], newKnown: 0, newTotal: 0, missed: null, completed: new Set() };
    return { steps, i: Math.min(startAt, steps.length - 1), stats, started: now };
  });
  const steps = init.steps;
  const [i, setI] = useState(init.i);
  const stats = useRef<Stats>(init.stats);
  // save the position after every step, so quitting the app loses nothing but the step in progress
  useEffect(() => {
    if (steps[i].k === "summary") return; // the summary closes the session itself
    const st = stats.current;
    update((x) => ({ ...x, active: { day, i, steps, started: init.started, stats: { ...st, completed: [...st.completed] } } }));
  }, [i]); // eslint-disable-line
  const step = steps[i];
  const L = LESSONS[day];
  const [title, why] = STEP_INFO[step.k];
  const go = (n: number) => { window.scrollTo(0, 0); setI(Math.max(0, Math.min(n, steps.length - 1))); };
  const skip = () => go(i + 1);
  const done = () => { stats.current.completed.add(i); go(i + 1); };
  const st = stats.current;

  const body = () => {
    switch (step.k) {
      case "review": return <WordDeck productive words={step.words} onDone={(k, n) => { st.review = [k, n]; done(); }} />;
      case "spot": return <Spot spot={SPOT[day]} onDone={done} />;
      case "learn": return <Learn ideas={L.learn} day={day} onDone={done} />;
      case "words": return <WordDeck words={step.words} onDone={(k, n) => { st.newKnown = k; st.newTotal = n; done(); }} />;
      case "listen": return <Listen sentences={step.s} onDone={(k, n) => { st.listen = [k, n]; done(); }} />;
      case "build": return <Build sentences={step.s} onDone={(k, n) => { st.build = [k, n]; done(); }} />;
      case "speak": return <SpeakDeck sentences={step.s} onDone={(m) => { st.missed = m; done(); }} />;
      case "card": return <QuestionCard q={step.q} onDone={done} />;
      case "sim": return <Simulator only={step.only} mode={step.mode} n={step.n} onDone={done} />;
      case "speed": return <SpeedDecider n={step.n} onDone={done} />;
      case "talk": return <Conversation topics={step.topics} onDone={done} />;
      case "appointment": return <Appointment onDone={done} />;
      case "loyalty": return <LoyaltyWalk points={step.points} onDone={done} />;
      case "preps": return <PrepWalk onDone={done} />;
      case "lego": return <Lego onDone={done} />;
      case "tarzan": return <Tarzan onDone={done} />;
      case "mono": return <Mono {...L.mono} hideStarters={day >= 7} onDone={done} />;
      case "summary": return <Summary day={day} stats={st} stepCount={steps.length - 1} onExit={onExit} onNext={onNext ?? onExit} />;
    }
  };

  return (
    <Stack maw={680} mx="auto" gap="md">
      <Group justify="space-between" wrap="nowrap">
        <Button variant="subtle" size="compact-sm" leftSection={<IconArrowLeft size={16} />} onClick={onExit}>Overview</Button>
        <Text size="sm" c="dimmed">{i + 1} of {steps.length}</Text>
        <Button variant={s.mute ? "light" : "subtle"} color={s.mute ? "red" : undefined} size="compact-sm" aria-label={s.mute ? "Turn automatic reading on" : "Turn automatic reading off"}
          leftSection={s.mute ? <IconVolumeOff size={16} /> : <IconVolume size={16} />} onClick={() => { toggleMute(); if (getState().mute === false) say("Ton an."); }}>
          {s.mute ? "Sound off" : "Sound on"}
        </Button>
      </Group>
      <Progress value={(i / (steps.length - 1)) * 100} size="sm" />
      <div>
        <Title order={2}>{title}</Title>
        {why && <Text c="dimmed">{why}</Text>}
      </div>
      <Card withBorder padding="lg" key={i}>{body()}</Card>
      {step.k !== "summary" && (
        <Group justify="space-between">
          <Button variant="subtle" size="compact-sm" disabled={i === 0} onClick={() => go(i - 1)}>Previous step</Button>
          <Button variant="subtle" size="compact-sm" onClick={skip}>Skip this step</Button>
        </Group>
      )}
    </Stack>
  );
}

interface Commit { prev: Pace; next: Pace; correct: number; total: number; counted: boolean }

function Summary({ day, stats, stepCount, onExit, onNext }: { day: number; stats: Stats; stepCount: number; onExit: () => void; onNext: (day: number) => void }) {
  // computed once; the ref also stops React's development double-run from committing twice
  const commit = useRef<Commit | null>(null);
  const written = useRef(false);
  if (!commit.current) {
    const correct = stats.review[0] + stats.listen[0] + stats.build[0];
    const total = stats.review[1] + stats.listen[1] + stats.build[1];
    const prev = getState().pace;
    // a lesson only counts as finished when at least half of its steps were actually done
    commit.current = { prev, next: nextPace(prev, correct, total), correct, total, counted: stats.completed.size * 2 >= stepCount };
  }
  const c = commit.current;
  useEffect(() => {
    if (written.current) return;
    written.current = true;
    update((s) => ({
      ...s,
      done: c.counted && !s.done.includes(day) ? [...s.done, day] : s.done,
      tested: c.counted ? s.tested.filter((d) => d !== day) : s.tested,
      active: null, // the session is over; nothing left to resume
      retry: stats.missed ?? s.retry, // a skipped Speak step must not wipe last session's list
      pace: c.next,
      skills: {
        ...s.skills,
        listen: [s.skills.listen[0] + stats.listen[0], s.skills.listen[1] + stats.listen[1]],
        build: [s.skills.build[0] + stats.build[0], s.skills.build[1] + stats.build[1]],
      },
      log: [...s.log, { day, date: Date.now(), correct: c.correct, total: c.total, newWords: stats.newTotal, pace: c.next }],
    }));
  }, []); // eslint-disable-line
  const s = useStore();
  const now = Date.now();
  const level = levelOf(s, now);
  const next = currentDay(s);
  const tomorrow = reviewTomorrow(s, now);
  const nextNew = lessonWords(s, next, now + 86_400_000).length;
  const row = (label: string, [k, n]: [number, number]) => n > 0 && <Table.Tr key={label}><Table.Td>{label}</Table.Td><Table.Td ta="right">{k} of {n}</Table.Td></Table.Tr>;
  return (
    <Stack gap="md">
      <Title order={3}>{c.counted ? `Lesson ${day + 1} finished` : `Lesson ${day + 1} not counted as finished`}</Title>
      {!c.counted && <Text size="sm">Only {stats.completed.size} of {stepCount} steps were done; the rest were skipped. The lesson stays open so you can come back to it.</Text>}
      <Table>
        <Table.Tbody>
          {row("Review: words recalled", stats.review)}
          {row("Listening: understood", stats.listen)}
          {row("Building: right on the first try", stats.build)}
          {stats.newTotal > 0 && <Table.Tr><Table.Td>New words met (already known: {stats.newKnown})</Table.Td><Table.Td ta="right">{stats.newTotal}</Table.Td></Table.Tr>}
          {stats.missed && <Table.Tr><Table.Td>Sentences to repeat next time</Table.Td><Table.Td ta="right">{stats.missed.length}</Table.Td></Table.Tr>}
        </Table.Tbody>
      </Table>
      <div>
        <Text fw={600}>What happens next</Text>
        <Text size="sm">{paceReason(c.prev, c.next, c.correct, c.total)}</Text>
        <Text size="sm">
          Tomorrow starts with {tomorrow.shown} words to review{tomorrow.waiting ? ` (${tomorrow.waiting} more are due and wait their turn; new words are held back until that queue shrinks)` : ""}
          {`, then ${nextNew} new ${nextNew === 1 ? "word" : "words"} in lesson ${next + 1}.`}
        </Text>
        <Text size="sm">Course stage: {level.band}. {pct(level.score)} of the course target, from {level.evidence} scored answers and {level.selfRated} self-rated speaking rounds.</Text>
      </div>
      <Text size="sm" fw={600}>{c.counted ? "That is today's session. One a day is the plan." : "You can come back to this lesson any time."}</Text>
      <Group justify="flex-end">
        {c.counted && next !== day && <Button variant="default" onClick={() => onNext(next)}>Start lesson {next + 1} now</Button>}
        <Button onClick={onExit}>{c.counted ? "Finish for today" : "Back to overview"}</Button>
      </Group>
    </Stack>
  );
}
