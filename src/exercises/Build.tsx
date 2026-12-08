import { useEffect, useMemo, useRef, useState } from "react";
import { Button, Group, Stack, Text } from "@mantine/core";
import { IconArrowRight } from "@tabler/icons-react";
import type { Pair } from "../content/days";
import { shuffle } from "../lib/speech";
import { tones } from "../lib/colorize";
import { auto, De, EarlyExit, EARLY_EXIT } from "./common";

const scramble = (n: number): number[] => {
  const idx = Array.from({ length: n }, (_, i) => i);
  if (n < 2) return idx;
  let out = shuffle(idx);
  while (out.every((v, i) => v === i)) out = shuffle(idx);
  return out;
};

/** Put the words in order. Scored on the first complete attempt. */
export function Build({ sentences, onDone }: { sentences: Pair[]; onDone: (firstTry: number, total: number) => void }) {
  const items = useMemo(() => shuffle(sentences), [sentences]);
  const [k, setK] = useState(0);
  const [de, en] = items[k];
  const words = useMemo(() => de.replace(/[.?!]$/, "").split(" "), [de]);
  const [pool, setPool] = useState<number[]>(() => scramble(words.length));
  const [ans, setAns] = useState<number[]>([]);
  const [tries, setTries] = useState(0);
  const [solved, setSolved] = useState<"no" | "yes" | "shown">("no");
  const firstTry = useRef(0);
  const streak = useRef(0);
  const [early, setEarly] = useState(false);

  useEffect(() => { setPool(scramble(words.length)); setAns([]); setTries(0); setSolved("no"); }, [words]);

  const move = (i: number) => {
    if (solved !== "no") return;
    if (pool.includes(i)) {
      const p = pool.filter((x) => x !== i), a = [...ans, i];
      setPool(p); setAns(a);
      if (!p.length) {
        if (a.map((x) => words[x]).join(" ") === words.join(" ")) {
          if (tries === 0) { firstTry.current++; streak.current++; } else streak.current = 0;
          setSolved("yes"); auto(de);
        } else setTries(tries + 1);
      }
    } else { setAns(ans.filter((x) => x !== i)); setPool([...pool, i]); }
  };
  const reveal = () => { streak.current = 0; setAns(words.map((_, i) => i)); setPool([]); setSolved("shown"); auto(de); };
  const next = () => {
    if (k + 1 >= items.length) return onDone(firstTry.current, items.length);
    if (streak.current >= EARLY_EXIT) return setEarly(true);
    setK(k + 1);
  };
  const tone = solved !== "no" ? tones(words.join(" ")) : [];
  const tile = (i: number) => <span key={i} className={`tile ${tone[i] ?? ""}`} lang="de" onClick={() => move(i)}>{(words[i] ?? "").replace(/,$/, "")}</span>; // commas would give the clause boundary away; ?? covers the one render before the tiles reset
  const wrong = solved === "no" && !pool.length;

  if (early) return <EarlyExit left={items.length - k - 1} onDone={() => onDone(firstTry.current, k + 1)} />;
  return (
    <Stack gap="md">
      <Text size="sm" c="dimmed">Sentence {k + 1} of {items.length}</Text>
      <Text size="xl">{en}</Text>
      <div className="tiles ans">{ans.map(tile)}</div>
      <div className="tiles">{pool.map(tile)}</div>
      {wrong && (
        <Group justify="space-between">
          <Text c="red" fw={600}>Not yet. Tap a word to take it back. Check where the verb is.</Text>
          {tries >= 2 && <Button variant="default" onClick={reveal}>Show answer</Button>}
        </Group>
      )}
      {solved !== "no" && (
        <Group justify="space-between">
          <div>
            {solved === "yes" && <Text c="green" fw={600}>Richtig.</Text>}
            <De>{de}</De>
            <Text size="sm" c="dimmed">Say it aloud once.</Text>
          </div>
          <Button rightSection={<IconArrowRight size={18} />} onClick={next}>Next</Button>
        </Group>
      )}
    </Stack>
  );
}
