import { useEffect, useMemo, useRef, useState } from "react";
import { Badge, Button, Group, Progress, Stack, Text } from "@mantine/core";
import { IconArrowRight, IconCheck, IconX } from "@tabler/icons-react";
import { QA } from "../content/interview";
import { getState, rateSim } from "../engine/store";
import { say, shuffle } from "../lib/speech";
import { auto, De } from "./common";
import { tx } from "../lib/tx";

interface Item { q: number; main: boolean; text: string; model: string }
const POOL: Item[] = QA.flatMap((o, q) => [
  { q, main: true, text: o.q, model: o.m },
  ...o.p.map(([text, model]) => ({ q, main: false, text, model })),
]);
const LIMIT = 15;

/**
 * A question appears, the clock runs for 15 seconds, the learner talks.
 * The only thing recorded is the learner's own honest rating: kept talking, or froze.
 */
export function Simulator({ only, mode = "all", n, onDone }: { only?: number[]; mode?: "all" | "main" | "probe"; n?: number; onDone?: () => void }) {
  const pool = useMemo(
    () => POOL.filter((x) => (!only || only.includes(x.q)) && (mode === "all" || (mode === "main") === x.main)),
    [only, mode],
  );
  const queue = useRef<Item[]>([]);
  const [cur, setCur] = useState<Item | null>(null);
  const [left, setLeft] = useState(LIMIT);
  const [rated, setRated] = useState<boolean | null>(null);
  const [reveal, setReveal] = useState<"none" | "hint" | "model">("none");
  const [count, setCount] = useState(0);
  const [showText, setShowText] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearInterval(timer.current), []);

  const ask = () => {
    if (!queue.current.length) {
      // questions with the lowest share of fluent answers are asked first (the queue is read from its end)
      const sim = getState().sim;
      const rate = (x: Item) => { const [k, n] = sim[x.q] ?? [0, 0]; return n ? k / n : 0; };
      queue.current = shuffle(pool).sort((a, b) => rate(b) - rate(a));
    }
    const raw = queue.current.pop()!;
    const item = { ...raw, text: tx(raw.text), model: tx(raw.model) };
    setCur(item); setRated(null); setReveal("none"); setLeft(LIMIT); setShowText(getState().mute);
    auto(item.text);
    window.clearInterval(timer.current);
    const end = Date.now() + LIMIT * 1000;
    timer.current = window.setInterval(() => {
      const l = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      setLeft(l);
      if (!l) window.clearInterval(timer.current);
    }, 200);
  };
  const rate = (ok: boolean) => {
    if (!cur || rated !== null) return;
    rateSim(cur.q, ok);
    setRated(ok); setCount(count + 1);
    if (!ok) queue.current.unshift(POOL.find((x) => x.q === cur.q && tx(x.text) === cur.text) ?? cur); // a frozen question comes back at the end of the round
  };
  const finished = n !== undefined && count >= n;

  return (
    <Stack gap="md">
      {n !== undefined && (
        <Group gap="sm" wrap="nowrap">
          <Progress value={(Math.min(count, n) / n) * 100} style={{ flex: 1 }} />
          <Text size="sm" c="dimmed">{Math.min(count, n)} / {n}</Text>
        </Group>
      )}
      {!cur ? (
        <Stack align="center" gap="sm" py="lg">
          <Text ta="center">You hear a question (the text stays hidden unless you ask for it) and a 15-second clock starts. Begin speaking within three seconds and keep going until zero. Then say honestly whether you kept talking.</Text>
          <Button size="md" onClick={ask}>First question</Button>
        </Stack>
      ) : (
        <>
          <Badge variant="light">{cur.main ? "Core question" : "Follow-up"} · topic {cur.q + 1}</Badge>
          {showText || rated !== null ? <De big>{cur.text}</De> : (
            <Group>
              <Button variant="default" onClick={() => say(cur.text)}>Hear the question again</Button>
              <Button variant="subtle" onClick={() => setShowText(true)}>Show the text</Button>
            </Group>
          )}
          <Text ff="monospace" fw={700} fz={48} c={left === 0 ? "red" : undefined}>{left}</Text>
          {rated === null ? (
            <Group>
              <Button color="green" leftSection={<IconCheck size={18} />} disabled={left > 0} onClick={() => rate(true)}>I kept talking</Button>
              <Button color="red" variant="light" leftSection={<IconX size={18} />} disabled={left > 0} onClick={() => rate(false)}>I froze</Button>
              <Button variant="subtle" onClick={() => setReveal("hint")}>Vocabulary hint</Button>
            </Group>
          ) : (
            <Group>
              <Text fw={600}>{rated ? "Noted: kept talking." : "Noted: froze."}</Text>
              <Button variant="default" onClick={() => setReveal("model")}>Compare with a model answer</Button>
              {!finished && <Button rightSection={<IconArrowRight size={18} />} onClick={ask}>Next question</Button>}
            </Group>
          )}
          {reveal === "hint" && (
            <Text size="sm">
              <Text span c="dimmed" inherit>Starter: </Text><De>{QA[cur.q].b[0]}</De><br />
              <Text span c="dimmed" inherit>Words: </Text>
              <span lang="de">{QA[cur.q].v.split("|").slice(0, 8).map((p) => p.split("=")[0]).join(" · ")}</span>
            </Text>
          )}
          {reveal === "model" && (
            <div>
              <De>{cur.model}</De>
              <Text size="xs" c="dimmed">One version of many. Compare the structure, not the wording.</Text>
            </div>
          )}
        </>
      )}
      {finished && onDone && (
        <Group justify="flex-end"><Button rightSection={<IconArrowRight size={18} />} onClick={onDone}>Round complete — continue</Button></Group>
      )}
    </Stack>
  );
}
