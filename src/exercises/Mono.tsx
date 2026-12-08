import { useEffect, useRef, useState } from "react";
import { Badge, Button, Group, Stack, Text } from "@mantine/core";
import { IconMicrophone, IconArrowRight } from "@tabler/icons-react";
import { say } from "../lib/speech";
import { tx } from "../lib/tx";

/** Shrinking rounds for one talk, after the 4/3/2 technique: full time, three quarters, half. */
export const rounds = (secs: number): number[] => [secs, Math.round(secs * 0.75), Math.round(secs * 0.5)];

/**
 * Free talk against a clock, three times: the same content, less time each round.
 * Repeating the same talk under rising time pressure is what made fluency gains last in
 * de Jong & Perfetti (2011). Nothing is scored: the task is simply not to stop.
 * Starters are support on request once the learner is past the first week.
 */
export function Mono({ prompt, secs, starters, hideStarters, onDone }: { prompt: string; secs: number; starters: string[]; hideStarters?: boolean; onDone: () => void }) {
  const plan = rounds(secs);
  const [r, setR] = useState(0);
  const [left, setLeft] = useState(plan[0]);
  const [running, setRunning] = useState(false);
  const [showStarters, setShowStarters] = useState(!hideStarters);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearInterval(timer.current), []);
  const start = () => {
    const end = Date.now() + plan[r] * 1000;
    setRunning(true);
    timer.current = window.setInterval(() => {
      const l = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      setLeft(l);
      if (!l) { window.clearInterval(timer.current); setRunning(false); }
    }, 250);
  };
  const nextRound = () => { setR(r + 1); setLeft(plan[r + 1]); };
  const last = r === plan.length - 1;
  return (
    <Stack gap="md">
      <Text size="sm" c="dimmed">Round {r + 1} of {plan.length} · {plan[r]} seconds{r > 0 ? " · the same talk again, tighter" : ""}</Text>
      <Text size="xl">{tx(prompt)}</Text>
      {showStarters ? (
        <div>
          <Text size="sm" c="dimmed" mb={6}>Starters, if you need one:</Text>
          <Group gap="xs">
            {starters.map((s) => <Badge key={s} variant="default" size="lg" style={{ cursor: "pointer", textTransform: "none" }} onClick={() => say(tx(s))}>{tx(s)}</Badge>)}
          </Group>
        </div>
      ) : (
        <Group><Button variant="subtle" size="compact-sm" onClick={() => setShowStarters(true)}>Show starters</Button></Group>
      )}
      <Text ff="monospace" fw={700} fz={48} ta="center" c={left === 0 ? "green" : undefined}>{left}</Text>
      <Group justify="center">
        {left === plan[r] && !running && <Button size="md" leftSection={<IconMicrophone size={18} />} onClick={start}>{r === 0 ? "Start talking" : "Start round " + (r + 1)}</Button>}
        {running && <Text c="dimmed">Keep going. Missing a word? Describe it and move on.</Text>}
        {left === 0 && !last && <Button size="md" rightSection={<IconArrowRight size={18} />} onClick={nextRound}>Next round: same talk in {plan[r + 1]} seconds</Button>}
        {left === 0 && last && <Button size="md" rightSection={<IconArrowRight size={18} />} onClick={onDone}>Done</Button>}
      </Group>
      {!(left === 0 && last) && <Group justify="center"><Button variant="subtle" size="xs" onClick={onDone}>Finish without the timer</Button></Group>}
    </Stack>
  );
}
