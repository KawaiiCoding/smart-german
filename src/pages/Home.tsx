import { useState } from "react";
import { Badge, Button, Card, Group, Progress, SimpleGrid, Stack, Text, ThemeIcon, Title } from "@mantine/core";
import { IconCheck, IconChevronDown, IconChevronUp, IconClock, IconPlayerPlay } from "@tabler/icons-react";
import { LESSONS, WEEKS, weekOf } from "../content/days";
import { currentDay, planSession, type Step } from "../engine/plan";
import { NEW_WORDS } from "../engine/pace";
import { expectedKnown } from "../engine/srs";
import { doneToday, estimateMinutes } from "../engine/estimate";
import { clearActive, useStore } from "../engine/store";
import { STEP_INFO } from "./Session";
import { tx } from "../lib/tx";
import { isSample } from "../lib/profile";

const label = (st: Step): string => {
  const name = STEP_INFO[st.k][0];
  if (st.k === "review" || st.k === "words") return `${name} · ${st.words.length}`;
  if (st.k === "sim") return `${name} · ${st.n} questions`;
  if (st.k === "speed") return `${name} · ${st.n} rounds`;
  if (st.k === "loyalty") return `${name} · ${st.points.length} lines`;
  if (st.k === "talk") return `${name} · ${st.topics.length} ${st.topics.length === 1 ? "topic" : "topics"}`;
  return name;
};

const Done = ({ children }: { children: string }) => (
  <Group gap={6} wrap="nowrap"><ThemeIcon color="green" size="sm" radius="xl"><IconCheck size={12} /></ThemeIcon><Text size="sm" fw={600}>{children}</Text></Group>
);

export function Home({ onStart, onFreeze, onProfile }: { onStart: (day: number, resume?: boolean) => void; onFreeze: () => void; onProfile: () => void }) {
  const s = useStore();
  const now = Date.now();
  const today = currentDay(s);
  const [picked, setPicked] = useState<number | null>(null);
  const [open, setOpen] = useState(false);
  const active = s.active;
  // an unfinished session comes first: the screen opens on the lesson you were in
  const day = picked ?? active?.day ?? today;
  const paused = active && active.day === day ? active : null;
  const L = LESSONS[day];
  const plan = paused ? paused.steps : planSession(s, day, now);
  const steps = plan.filter((x) => x.k !== "summary");
  const minutes = estimateMinutes(plan, day);
  const finished = s.done.length;
  const skipped = s.tested.filter((d) => !s.done.includes(d)).length;
  const isDone = s.done.includes(day);
  // "done today" counts lessons that were really finished, not sessions skipped through
  const lessonsToday = doneToday(s.log.filter((l) => s.done.includes(l.day)).map((l) => l.date), now);
  const drillToday = doneToday(s.freeze, now) > 0;
  const last = s.log[s.log.length - 1];

  return (
    <Stack maw={680} mx="auto" gap="md">
      <div>
        <Title order={2}>{lessonsToday ? "Today's lesson is done" : "Today"}</Title>
        <Text c="dimmed">
          {lessonsToday
            ? "The plan is one lesson a day. You can stop here. If you still have time and energy, the next lesson is below; more than two a day brings in more words than you can review."
            : "There are two ways to practise. Do the lesson. If today you only have five minutes, do the short drill instead."}
        </Text>
      </div>

      {/* path 1: the lesson */}
      <Card withBorder padding="lg">
        <Stack gap="xs">
          <Group justify="space-between" wrap="nowrap">
            <Badge variant="light" style={{ textTransform: "none" }}>{lessonsToday && !paused ? "Tomorrow's lesson" : "1 · The lesson"}</Badge>
            <Text size="sm" c="dimmed">about {minutes} minutes</Text>
          </Group>
          <Text size="sm" c="dimmed">{WEEKS[weekOf(day)]} · Lesson {day + 1} of {LESSONS.length}</Text>
          <Title order={1}>{tx(L.t)}</Title>
          <Text c="dimmed">{tx(L.g)}</Text>
          {paused ? (
            <Stack gap={6} mt="xs">
              <Text size="sm">You stopped at step {paused.i + 1} of {paused.steps.length}: <b>{STEP_INFO[paused.steps[paused.i].k][0]}</b>. Your answers so far are saved.</Text>
              <Button size="lg" fullWidth leftSection={<IconPlayerPlay size={20} />} onClick={() => onStart(day, true)}>Continue where you stopped</Button>
              <Button variant="subtle" size="compact-sm" onClick={() => { clearActive(); onStart(day, false); }}>Start this lesson from the beginning</Button>
            </Stack>
          ) : (
            <Button size="lg" fullWidth mt="xs" variant={lessonsToday ? "default" : "filled"} leftSection={<IconPlayerPlay size={20} />} onClick={() => onStart(day, false)}>
              {isDone ? "Repeat this lesson" : lessonsToday ? `Start lesson ${day + 1} now anyway` : "Start today's lesson"}
            </Button>
          )}
          <Group gap={6} mt="xs">
            {steps.map((st, i) => <Badge key={i} variant="default" style={{ textTransform: "none" }}>{i + 1}. {label(st)}</Badge>)}
          </Group>
          <Text size="xs" c="dimmed">Always in this order, one thing on screen at a time. The lesson ends with a summary that tells you it is finished.</Text>
        </Stack>
      </Card>

      {/* path 2: the short drill */}
      <Card withBorder padding="lg">
        <Stack gap="xs">
          <Group justify="space-between" wrap="nowrap">
            <Badge variant="light" color="gray" style={{ textTransform: "none" }}>2 · Only five minutes</Badge>
            <Text size="sm" c="dimmed">5 minutes</Text>
          </Group>
          <Text fw={700} size="lg">Zero-Freeze speaking drill</Text>
          <Text size="sm" c="dimmed">For days when the lesson does not fit. A timer takes you through five short speaking tasks and tells you when you are done. It keeps the habit alive; it does not replace a lesson.</Text>
          <Button variant="default" fullWidth leftSection={<IconClock size={18} />} onClick={onFreeze}>Start the 5-minute drill</Button>
          {drillToday && <Done>Drill done today</Done>}
        </Stack>
      </Card>

      {/* how much per day, and where today stands */}
      <Card withBorder>
        <Text fw={600}>How much per day</Text>
        <Text size="sm">One lesson a day, every day. That is enough to finish in 30 days. Two lessons a day is the upper limit. A day with only the 5-minute drill is better than a day with nothing.</Text>
        <Stack gap={4} mt="xs">
          {lessonsToday > 0 ? <Done>{lessonsToday === 1 ? "Lesson done today" : `${lessonsToday} lessons done today`}</Done> : <Text size="sm" c="dimmed">Lesson: not done yet today</Text>}
          {!drillToday && lessonsToday === 0 && <Text size="sm" c="dimmed">Drill: not done yet today</Text>}
        </Stack>
      </Card>

      <SimpleGrid cols={{ base: 1, xs: 3 }}>
        <Card withBorder><Text size="xs" c="dimmed">Lessons finished</Text><Text fw={700} size="xl">{finished} of {LESSONS.length}</Text><Progress value={(finished / LESSONS.length) * 100} size="sm" mt={6} />{skipped > 0 && <Text size="xs" c="dimmed" mt={4}>{skipped} skipped by placement</Text>}</Card>
        <Card withBorder><Text size="xs" c="dimmed">Words you can probably recall now</Text><Text fw={700} size="xl">{Math.round(expectedKnown(s.cards, now))}</Text><Text size="xs" c="dimmed">of {Object.values(s.cards).filter((c) => c.n > 0).length} met so far</Text></Card>
        <Card withBorder><Text size="xs" c="dimmed">Pace</Text><Text fw={700} size="xl">{NEW_WORDS[s.pace]} new words</Text><Text size="xs" c="dimmed">per session at most; fewer when reviews pile up and in week 4</Text></Card>
      </SimpleGrid>
      {isSample(s.profile) && (
        <Text size="sm" c="dimmed">Practice sentences use a sample person (Sam, Berlin, Kanada). <Button variant="subtle" size="compact-sm" onClick={onProfile}>Use your own details</Button> They stay on this device. You can change them any time under Settings.</Text>
      )}
      {last && <Text size="sm" c="dimmed">Last session: lesson {last.day + 1}{last.total ? `, ${last.correct} of ${last.total} scored answers correct` : ""}.</Text>}

      <Card withBorder>
        <Button variant="subtle" color="gray" fullWidth justify="space-between" aria-expanded={open}
          rightSection={open ? <IconChevronUp size={18} /> : <IconChevronDown size={18} />} onClick={() => setOpen(!open)}>
          All lessons
        </Button>
        {open && WEEKS.map((w, wi) => (
          <div key={w}>
            <Text size="sm" c="dimmed" mt="md" mb={6}>{w}</Text>
            <Stack gap={4}>
              {LESSONS.map((l, i) => weekOf(i) === wi && (
                <Button key={i} variant={i === day ? "light" : "subtle"} justify="space-between" fullWidth
                  rightSection={s.done.includes(i) ? <IconCheck size={16} /> : s.tested.includes(i) ? <Text size="xs" c="dimmed">skipped by placement</Text> : null}
                  onClick={() => { setPicked(i); window.scrollTo(0, 0); }}>
                  {i + 1}. {tx(l.t)}
                </Button>
              ))}
            </Stack>
          </div>
        ))}
      </Card>
    </Stack>
  );
}
