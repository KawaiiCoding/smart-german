import { useEffect, useMemo, useRef, useState } from "react";
import { Badge, Button, Checkbox, Group, Progress, Stack, Text } from "@mantine/core";
import { IconArrowRight, IconPlayerPlay } from "@tabler/icons-react";
import { QA } from "../content/interview";
import { getState, rateSim } from "../engine/store";
import { say, shuffle } from "../lib/speech";
import { auto, De } from "./common";
import { tx } from "../lib/tx";

// How a caseworker cuts in. Learners report that the check is a conversation, not a recital:
// the official interrupts, steers, and watches whether you can pick up from there.
const LEADS = ["Moment, eine kurze Zwischenfrage:", "Darf ich Sie kurz unterbrechen?", "Verstehe. Dazu eine Frage:", "Gut. Und noch etwas:"];
const FOLLOW_UP_SECS = 20;

/**
 * One topic as a steered conversation: the main question, then, at a moment the learner cannot
 * predict, two interruptions with follow-up questions from the same topic.
 * Questions are heard first; the text is available on request. Rated by the learner afterwards.
 */
export function Conversation({ topics, onDone }: { topics: number[]; onDone?: () => void }) {
  const [t, setT] = useState(0);
  const [phase, setPhase] = useState(-1); // -1 not started, 0 main answer, 1-2 follow-ups, 3 rating
  const [text, setText] = useState("");
  const [left, setLeft] = useState(0);
  const [showText, setShowText] = useState(false);
  const [showModel, setShowModel] = useState(false);
  const [kept, setKept] = useState(false);
  const [picked, setPicked] = useState(false);
  const [example, setExample] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const q = topics[t];
  const probes = useMemo(() => shuffle(QA[q].p).slice(0, 2), [q, t]);
  useEffect(() => () => window.clearInterval(timer.current), []);

  // each phase is started with its own number, so the timer callback never reads stale state
  const run = (p: number) => {
    window.clearInterval(timer.current);
    setPhase(p);
    if (p === 3) return;
    const line = tx(p === 0 ? QA[q].q : `${LEADS[Math.floor(Math.random() * LEADS.length)]} ${probes[p - 1][0]}`);
    setText(line);
    setShowText(getState().mute);
    auto(line);
    // the first interruption comes somewhere between 12 and 20 seconds into the answer
    const secs = p === 0 ? 12 + Math.floor(Math.random() * 9) : FOLLOW_UP_SECS;
    const end = Date.now() + secs * 1000;
    setLeft(secs);
    timer.current = window.setInterval(() => {
      const l = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      setLeft(l);
      if (!l) run(p + 1);
    }, 200);
  };
  const finishTopic = () => {
    rateSim(q, kept && picked);
    setKept(false); setPicked(false); setExample(false); setShowModel(false);
    if (t + 1 < topics.length) { setT(t + 1); setPhase(-1); } else onDone?.();
  };

  return (
    <Stack gap="md">
      {topics.length > 1 && (
        <Group gap="sm" wrap="nowrap">
          <Progress value={(t / topics.length) * 100} style={{ flex: 1 }} />
          <Text size="sm" c="dimmed">Topic {t + 1} of {topics.length}</Text>
        </Group>
      )}
      <Badge variant="light" style={{ textTransform: "none" }}>{QA[q].g}</Badge>

      {phase === -1 && (
        <Stack align="center" gap="sm" py="md">
          <Text ta="center">You hear the question and start answering. Somewhere in your answer the caseworker cuts in with a follow-up, twice. Stop, listen, answer that, keep going. You will not see when it is coming.</Text>
          <Button size="md" leftSection={<IconPlayerPlay size={18} />} onClick={() => run(0)}>Start the conversation</Button>
        </Stack>
      )}

      {phase >= 0 && phase < 3 && (
        <>
          <Text fw={600} c={phase === 0 ? undefined : "orange"}>{phase === 0 ? "The caseworker asks:" : "The caseworker interrupts:"}</Text>
          {showText ? <De big>{text}</De> : (
            <Group>
              <Button variant="default" onClick={() => say(text)}>Hear it again</Button>
              <Button variant="subtle" onClick={() => setShowText(true)}>Show the text</Button>
            </Group>
          )}
          {phase === 0
            ? <Text c="dimmed">Answer aloud and keep talking.</Text>
            : <Text ff="monospace" fw={700} fz={40}>{left}</Text>}
        </>
      )}

      {phase === 3 && (
        <Stack gap="sm">
          <Text fw={600}>How did it go? Tick only what is true.</Text>
          <Checkbox label="I kept talking the whole time" checked={kept} onChange={(e) => setKept(e.currentTarget.checked)} />
          <Checkbox label="I understood the interruptions and answered them" checked={picked} onChange={(e) => setPicked(e.currentTarget.checked)} />
          <Checkbox label="I gave at least one example from everyday life" checked={example} onChange={(e) => setExample(e.currentTarget.checked)} />
          {showModel ? (
            <Stack gap={6}>
              <De>{QA[q].q}</De><Text size="sm" lang="de">{tx(QA[q].m)}</Text>
              {probes.map(([pq, pa]) => <div key={pq}><De>{pq}</De><Text size="sm" c="dimmed" lang="de">→ {tx(pa)}</Text></div>)}
              <Text size="xs" c="dimmed">One version of many. Compare the ideas, not the wording.</Text>
            </Stack>
          ) : <Group><Button variant="default" onClick={() => setShowModel(true)}>Compare with model answers</Button></Group>}
          <Group justify="flex-end">
            <Button variant="default" onClick={() => { setShowModel(false); run(0); }}>Same topic again</Button>
            <Button rightSection={<IconArrowRight size={18} />} onClick={finishTopic}>{t + 1 < topics.length ? "Next topic" : onDone ? "Continue" : "Finish"}</Button>
          </Group>
        </Stack>
      )}
    </Stack>
  );
}
