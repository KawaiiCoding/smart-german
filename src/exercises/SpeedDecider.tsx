import { useEffect, useMemo, useRef, useState } from "react";
import { Button, Group, Progress, SimpleGrid, Stack, Text } from "@mantine/core";
import { IconArrowRight } from "@tabler/icons-react";
import { VERBS } from "../content/interview";
import { addSkill } from "../engine/store";
import { shuffle } from "../lib/speech";
import { auto, De } from "./common";
import { FORM } from "../lib/colorize";
import { PREP_BY_WORD } from "../content/prepositions";
import { PrepPic } from "./PrepPic";

const POOL = ["auf Akk", "auf Dat", "an Akk", "an Dat", "über Akk", "über Dat", "um Akk", "von Dat", "mit Dat", "für Akk", "nach Dat", "zu Dat", "bei Dat", "vor Dat", "vor Akk", "gegen Akk", "aus Dat"];
const TWO_WAY = ["auf", "an", "über", "vor", "in"];
// Alternatives that are also real German for that verb, so they must never appear as "wrong".
const ALSO_VALID: Record<string, string[]> = {
  sprechen: ["über Akk", "von Dat", "zu Dat"],
  "sich entscheiden": ["zu Dat", "über Akk", "gegen Akk"],
  "sich freuen": ["über Akk", "an Dat"],
  "sich interessieren": ["an Dat"],
  "sich beschweren": ["bei Dat"],
  kämpfen: ["für Akk", "um Akk", "mit Dat"],
  schützen: ["gegen Akk"],
  bestehen: ["auf Dat", "auf Akk"],
  "sich einsetzen": ["gegen Akk"],
  "sich halten": ["für Akk"],
  "sich kümmern": [],
};
const LIMIT = 10;

export function optionsFor(v: string[]): string[] {
  const right = `${v[1]} ${v[2]}`;
  const ban = new Set([right, ...(ALSO_VALID[v[0]] ?? [])]);
  const wrong: string[] = [];
  if (TWO_WAY.includes(v[1])) { const flip = `${v[1]} ${v[2] === "Akk" ? "Dat" : "Akk"}`; if (!ban.has(flip)) wrong.push(flip); }
  for (const c of shuffle(POOL)) { if (wrong.length >= 3) break; if (!ban.has(c) && !wrong.includes(c)) wrong.push(c); }
  return shuffle([right, ...wrong]);
}

/** Points: 100 plus up to 100 for speed, ×1.5 from a streak of 3, ×2 from a streak of 5. */
export const points = (fractionLeft: number, streak: number) =>
  Math.round((100 + 100 * fractionLeft) * (streak >= 5 ? 2 : streak >= 3 ? 1.5 : 1));

/** Ten seconds to pick the preposition and the form (den / dem) that belong to the verb. */
export function SpeedDecider({ n = 10, onDone }: { n?: number; onDone?: () => void }) {
  const [round, setRound] = useState(0);
  const items = useMemo(() => shuffle(VERBS).slice(0, n), [n, round]);
  const [k, setK] = useState(-1);
  const [left, setLeft] = useState(1);
  const [picked, setPicked] = useState<string | null | undefined>(undefined); // undefined = running, null = timed out
  const [expired, setExpired] = useState(false);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const right = useRef(0);
  const t0 = useRef(0);
  const timer = useRef<number | undefined>(undefined);
  const v = k >= 0 && k < items.length ? items[k] : null;
  const options = useMemo(() => (v ? optionsFor(v) : []), [v]);
  useEffect(() => () => window.clearInterval(timer.current), []);

  const answer = (a: string | null) => {
    window.clearInterval(timer.current);
    if (!v) return;
    const ok = a === `${v[1]} ${v[2]}`;
    const frac = Math.max(0, 1 - (Date.now() - t0.current) / (LIMIT * 1000));
    if (ok) { right.current++; setScore((s) => s + points(frac, streak + 1)); setStreak(streak + 1); } else setStreak(0);
    setPicked(a);
    auto(v[3]);
  };
  const ask = (i: number) => {
    setK(i); setPicked(undefined); setLeft(1); setExpired(false);
    if (i >= items.length) { addSkill("chunks", right.current, items.length); return; }
    t0.current = Date.now();
    window.clearInterval(timer.current);
    timer.current = window.setInterval(() => {
      const f = Math.max(0, 1 - (Date.now() - t0.current) / (LIMIT * 1000));
      setLeft(f);
      if (f <= 0) { window.clearInterval(timer.current); setExpired(true); }
    }, 100);
  };
  // the timer only raises a flag; the answer is recorded here, where the current round is in scope
  useEffect(() => { if (expired && picked === undefined) answer(null); }, [expired]); // eslint-disable-line
  const restart = () => { right.current = 0; setScore(0); setStreak(0); setRound(round + 1); setK(-1); };

  if (k < 0)
    return (
      <Stack align="center" gap="sm" py="lg">
        <Text ta="center">A situation appears. You have ten seconds to pick the little word that belongs to the verb, and whether the noun after it takes <b>den</b> (target form) or <b>dem</b> (with / at form). With die-words the target form stays <i>die</i> and the dem-form is <i>der</i>. Faster answers score more; three in a row multiplies points by 1.5, five in a row by 2.</Text>
        <Button size="md" onClick={() => ask(0)}>Start {n} rounds</Button>
      </Stack>
    );
  if (!v)
    return (
      <Stack gap="sm">
        <Text size="xl" fw={700}>{right.current} of {items.length} correct · {score} points</Text>
        <Text c="dimmed">The chunks you missed are in the verb list under Look up.</Text>
        <Group>
          <Button variant="default" onClick={restart}>Play again</Button>
          {onDone && <Button rightSection={<IconArrowRight size={18} />} onClick={onDone}>Continue</Button>}
        </Group>
      </Stack>
    );
  const correct = `${v[1]} ${v[2]}`;
  const done = picked !== undefined;
  return (
    <Stack gap="md">
      <Group justify="space-between">
        <Text size="sm" c="dimmed">Round {k + 1} of {items.length}</Text>
        <Text size="sm" ff="monospace">Score {score} · streak {streak}</Text>
      </Group>
      <Progress value={left * 100} color={left < 0.3 ? "red" : "yellow"} transitionDuration={100} />
      <Text size="xl">{v[4]}</Text>
      <SimpleGrid cols={{ base: 1, xs: 2 }}>
        {options.map((o) => {
          const st = !done ? "default" : o === correct ? "ok" : o === picked ? "no" : "default";
          const [prep, cas] = o.split(" ");
          return (
            <Button key={o} size="md" ff="monospace" variant={st === "default" ? "default" : "light"} color={st === "ok" ? "green" : st === "no" ? "red" : undefined}
              onClick={() => !done && answer(o)} className={st === "default" ? undefined : cas === "Akk" ? "akk" : "dat"} styles={{ label: { whiteSpace: "normal" }, root: { height: "auto", minHeight: 42, padding: "8px 12px" } }}>{v[0]} {prep} + {FORM[cas]}</Button>
          );
        })}
      </SimpleGrid>
      {done && (
        <Group justify="space-between" align="flex-start">
          <div>
            <Text fw={600} c={picked === correct ? "green" : "red"}>
              {picked === correct ? (streak === 3 ? "Richtig. Three in a row: ×1.5." : streak === 5 ? "Richtig. Five in a row: ×2." : "Richtig.") : picked === null ? `Too slow. It is ${v[0]} ${v[1]} + ${FORM[v[2]]}.` : `It is ${v[0]} ${v[1]} + ${FORM[v[2]]}.`}
            </Text>
            <Group gap="xs" wrap="nowrap" align="center">
              {PREP_BY_WORD[v[1]] && <PrepPic kind={PREP_BY_WORD[v[1]].pic} size={40} />}
              <De>{v[3]}</De>
            </Group>
          </div>
          <Button rightSection={<IconArrowRight size={18} />} onClick={() => ask(k + 1)}>{k + 1 >= items.length ? "Result" : "Next"}</Button>
        </Group>
      )}
    </Stack>
  );
}
