import { useState } from "react";
import { Badge, Button, Card, Group, Progress, SimpleGrid, Stack, Text, Title } from "@mantine/core";
import { IconCheck, IconChevronDown, IconChevronUp, IconClock, IconPlayerPlay } from "@tabler/icons-react";
import { LESSONS, WEEKS, weekOf } from "../content/days";
import { currentDay, planSession, type Step } from "../engine/plan";
import { NEW_WORDS } from "../engine/pace";
import { expectedKnown } from "../engine/srs";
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
  const steps = (paused ? paused.steps : planSession(s, day, now)).filter((x) => x.k !== "summary");
  const finished = s.done.length;
  const skipped = s.tested.filter((d) => !s.done.includes(d)).length;
  const isDone = s.done.includes(day);
  const last = s.log[s.log.length - 1];

  return (
    <Stack maw={680} mx="auto" gap="md">
      <Card withBorder padding="xl" ta="center">
        <Stack align="center" gap="xs">
          <Text size="sm" c="dimmed">{WEEKS[weekOf(day)]} · Lesson {day + 1} of {LESSONS.length}</Text>
          <Title order={1}>{tx(L.t)}</Title>
          <Text c="dimmed" maw={480}>{tx(L.g)}</Text>
          {paused ? (
            <Stack gap={6} align="center" mt="sm">
              <Text size="sm">You stopped at step {paused.i + 1} of {paused.steps.length}: <b>{STEP_INFO[paused.steps[paused.i].k][0]}</b>. Your answers so far are saved.</Text>
              <Button size="lg" leftSection={<IconPlayerPlay size={20} />} onClick={() => onStart(day, true)}>Continue where you stopped</Button>
              <Button variant="subtle" size="compact-sm" onClick={() => { clearActive(); onStart(day, false); }}>Start this lesson from the beginning</Button>
            </Stack>
          ) : (
            <Button size="lg" mt="sm" leftSection={<IconPlayerPlay size={20} />} onClick={() => onStart(day, false)}>
              {isDone ? "Repeat this lesson" : "Start today's session"}
            </Button>
          )}
          <Group gap={6} justify="center" mt="sm">
            {steps.map((st, i) => <Badge key={i} variant="default" style={{ textTransform: "none" }}>{i + 1}. {label(st)}</Badge>)}
          </Group>
          <Text size="xs" c="dimmed">Always in this order, one thing on screen at a time.</Text>
          <Button variant="subtle" size="compact-sm" leftSection={<IconClock size={16} />} onClick={onFreeze}
            styles={{ label: { whiteSpace: "normal" }, root: { height: "auto", padding: "4px 8px" } }}>Only five minutes today? Zero-Freeze drill</Button>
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
