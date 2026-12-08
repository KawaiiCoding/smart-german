import { useEffect, useRef, useState } from "react";
import { Button, Group, List, Stack, Text } from "@mantine/core";
import { IconPlayerPlay, IconRefresh } from "@tabler/icons-react";
import { De } from "./common";

export const PHASES: { secs: number; name: string; what: string }[] = [
  { secs: 60, name: "Shadow", what: "Play one model answer or example sentence and speak along with it, twice, at full speed. No translating; this is mouth mechanics." },
  { secs: 60, name: "Lego", what: "Build one bracket sentence (slot 1, verb, middle, end verb), say it, then change one part three times without pausing." },
  { secs: 90, name: "Monologue", what: "Ninety seconds non-stop about today or one civic idea. You may not stop. Missing word? Say Dings, describe it, move on." },
  { secs: 60, name: "Cold question", what: "One interview question, answered on the spot: claim → Das bedeutet, dass … → Zum Beispiel …" },
  { secs: 30, name: "Deploy", what: "Choose one sentence you will say to a real person today. Say it three times. Then actually say it." },
];
export const RULES: [string, string][] = [
  ["Three-second rule.", "Start talking within three seconds. Open with a filler (Also …, Gute Frage.) and decide the rest on the way."],
  ["Idea straight to chunk.", "Go from the thought to a German chunk you own. If none fits, say something simpler that is true. Translating from English is where the freeze lives."],
  ["Verb second, then improvise.", "It is the one rule worth protecting in real time."],
  ["Forgot whether it is der, die or das? Pick one and keep going.", "You will still be understood. Or go plural: plural is always die."],
  ["No mid-sentence repairs.", "Finish the sentence, then fix it once if you must."],
  ["Short sentences are a strength.", "Three clear short sentences beat one long weil-sentence you cannot finish."],
];
export const RESCUE = ["Mir fällt das Wort gerade nicht ein, ich erkläre es anders.", "Könnten Sie die Frage bitte anders formulieren?", "Ich meine damit, dass …", "Moment, ich fange noch einmal an."];
const TOTAL = PHASES.reduce((a, p) => a + p.secs, 0);

/** The 5-minute daily speaking drill with a phase timer. */
export function ZeroFreeze({ onDone }: { onDone?: () => void }) {
  const [el, setEl] = useState<number | null>(null); // seconds elapsed, null = not started
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearInterval(timer.current), []);
  const start = () => {
    const t0 = Date.now();
    setEl(0);
    window.clearInterval(timer.current);
    timer.current = window.setInterval(() => {
      const e = (Date.now() - t0) / 1000;
      setEl(Math.min(TOTAL, e));
      if (e >= TOTAL) window.clearInterval(timer.current);
    }, 250);
  };
  const reset = () => { window.clearInterval(timer.current); setEl(null); };
  const left = TOTAL - (el ?? 0);
  let acc = 0;
  return (
    <Stack gap="md">
      <Group>
        <Text ff="monospace" fw={700} fz={40}>{Math.floor(left / 60)}:{String(Math.floor(left % 60)).padStart(2, "0")}</Text>
        {el === null && <Button leftSection={<IconPlayerPlay size={18} />} onClick={start}>Start 5 minutes</Button>}
        {el !== null && <Button variant="default" leftSection={<IconRefresh size={18} />} onClick={reset}>Reset</Button>}
        {el !== null && el >= TOTAL && onDone && <Button onClick={onDone}>Done</Button>}
      </Group>
      <Stack gap={6}>
        {PHASES.map((p) => {
          const from = acc; acc += p.secs;
          const on = el !== null && el >= from && el < acc;
          const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
          return (
            <Group key={p.name} wrap="nowrap" align="flex-start" gap="sm" p={8}
              style={{ borderRadius: 8, border: `1px solid ${on ? "var(--mantine-primary-color-filled)" : "transparent"}`, background: on ? "var(--mantine-primary-color-light)" : undefined }}>
              <Text ff="monospace" size="sm" c="dimmed" w={92} style={{ flexShrink: 0 }}>{fmt(from)}–{fmt(acc)}</Text>
              <Text size="sm"><b>{p.name}.</b> {p.what}</Text>
            </Group>
          );
        })}
      </Stack>
      <div>
        <Text fw={600} mb={4}>Rules of engagement</Text>
        <List size="sm" spacing={4}>{RULES.map(([h, t]) => <List.Item key={h}><b>{h}</b> {t}</List.Item>)}</List>
      </div>
      <div>
        <Text fw={600} mb={4}>Rescue lines</Text>
        {RESCUE.map((r) => <div key={r}><De>{r}</De></div>)}
      </div>
    </Stack>
  );
}
