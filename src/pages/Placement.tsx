import { useMemo, useRef, useState } from "react";
import { Button, Card, Group, Progress, Stack, Text, Title } from "@mantine/core";
import { IconArrowRight } from "@tabler/icons-react";
import { PLACEMENT, type PlacementItem } from "../content/placement";
import { LESSONS } from "../content/days";
import { isFinished, nextTier, placementLevel, MAX_ITEMS, START_DAY, type Trial } from "../engine/placement";
import { applyPlacement } from "../engine/plan";
import { update } from "../engine/store";
import { shuffle } from "../lib/speech";
import { Speaker } from "../exercises/common";
import { tx } from "../lib/tx";

const begin = (level: number, items: number, correct: number, start: number) =>
  update((s) => applyPlacement(s, level, items, correct, start));

export function Placement() {
  const [phase, setPhase] = useState<"intro" | "test" | "result">("intro");
  const [history, setHistory] = useState<Trial[]>([]);
  const used = useRef(new Set<PlacementItem>());
  const tier = nextTier(history);
  const item = useMemo(() => {
    const free = shuffle(PLACEMENT.filter((p) => p.tier === tier && !used.current.has(p)));
    return free[0] ?? null;
  }, [history.length]); // eslint-disable-line
  const options = useMemo(() => (item ? shuffle(item.opts.map((o, i) => ({ o, ok: i === item.a }))) : []), [item]);

  const answer = (ok: boolean) => {
    if (item) used.current.add(item);
    const h = [...history, { tier, ok }];
    setHistory(h);
    if (isFinished(h)) setPhase("result");
  };

  if (phase === "intro")
    return (
      <Card withBorder padding="xl" maw={640} mx="auto" mt="xl">
        <Stack>
          <Title order={2}>Where should you start?</Title>
          <Text>A short test of at most {MAX_ITEMS} questions finds your starting lesson. It gets harder when you answer correctly and easier when you do not, so it ends quickly either way.</Text>
          <Text>If you do not know an answer, say so instead of guessing. A lucky guess would start you too far ahead.</Text>
          <Stack gap="xs">
            <Button size="md" fullWidth onClick={() => setPhase("test")}>Take the placement test</Button>
            <Button size="md" fullWidth variant="default" onClick={() => begin(0, 0, 0, 0)}
              styles={{ label: { whiteSpace: "normal" }, root: { height: "auto", minHeight: 42, padding: "8px 14px" } }}>I am a beginner — start at lesson 1</Button>
          </Stack>
        </Stack>
      </Card>
    );

  if (phase === "test" && item)
    return (
      <Card withBorder padding="xl" maw={640} mx="auto" mt="xl">
        <Stack>
          <Group gap="sm" wrap="nowrap">
            <Progress value={(history.length / MAX_ITEMS) * 100} style={{ flex: 1 }} />
            <Text size="sm" c="dimmed">Question {history.length + 1} of up to {MAX_ITEMS}</Text>
          </Group>
          <Text c="dimmed">{item.q}</Text>
          {item.de && <Group gap="xs"><Speaker text={item.de} /><Text size="xl" fw={700} lang="de">{item.de}</Text></Group>}
          <Stack gap="xs">
            {options.map(({ o, ok }) => (
              <Button key={o} variant="default" justify="flex-start" fullWidth onClick={() => answer(ok)}
                styles={{ label: { whiteSpace: "normal", textAlign: "left" }, root: { height: "auto", padding: "10px 14px" } }}>{o}</Button>
            ))}
            <Button variant="subtle" onClick={() => answer(false)}>I don't know</Button>
          </Stack>
        </Stack>
      </Card>
    );

  const level = placementLevel(history);
  const correct = history.filter((t) => t.ok).length;
  const start = START_DAY[level];
  return (
    <Card withBorder padding="xl" maw={640} mx="auto" mt="xl">
      <Stack>
        <Title order={2}>Start at lesson {start + 1}: {tx(LESSONS[start].t)}</Title>
        <Text>You answered {correct} of {history.length} questions correctly.{" "}
          {start === 0
            ? "The course starts from the first sentence, which is the right place for you."
            : `Lessons 1 to ${start} cover material you already handled in the test, so they are skipped. Their vocabulary is not assumed: those words still come up as new words, where one you know takes a single tap and one you do not is taught.`}
        </Text>
        <Text size="sm" c="dimmed">This is a rough placement from {history.length} answers, not a level certificate. You can open any lesson at any time.</Text>
        <Group>
          <Button size="md" rightSection={<IconArrowRight size={18} />} onClick={() => begin(level, history.length, correct, start)}>Start at lesson {start + 1}</Button>
          {start > 0 && <Button size="md" variant="default" onClick={() => begin(level, history.length, correct, 0)} styles={{ label: { whiteSpace: "normal" }, root: { height: "auto", minHeight: 42 } }}>Start at lesson 1 anyway</Button>}
        </Group>
      </Stack>
    </Card>
  );
}
