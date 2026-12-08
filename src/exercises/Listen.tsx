import { useEffect, useMemo, useRef, useState } from "react";
import { Button, Group, Stack, Text } from "@mantine/core";
import { IconPlayerPlay, IconArrowRight } from "@tabler/icons-react";
import type { Pair } from "../content/days";
import { say, shuffle } from "../lib/speech";
import { auto, De, EarlyExit, EARLY_EXIT } from "./common";

export function Listen({ sentences, onDone }: { sentences: Pair[]; onDone: (correct: number, total: number) => void }) {
  const items = useMemo(() => shuffle(sentences), [sentences]);
  const [k, setK] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [showText, setShowText] = useState(false);
  const right = useRef(0);
  const streak = useRef(0);
  const [early, setEarly] = useState(false);
  const [de, en] = items[k];
  const options = useMemo(
    () => shuffle([en, ...shuffle(sentences.filter((s) => s[1] !== en)).slice(0, 2).map((s) => s[1])]),
    [k], // eslint-disable-line
  );
  useEffect(() => { auto(de); }, [de]);

  const pick = (o: string) => { if (picked) return; setPicked(o); if (o === en) { right.current++; streak.current++; } else streak.current = 0; };
  const next = () => {
    if (k + 1 >= items.length) return onDone(right.current, items.length);
    if (streak.current >= EARLY_EXIT) return setEarly(true);
    setPicked(null); setShowText(false); setK(k + 1);
  };
  if (early) return <EarlyExit left={items.length - k - 1} onDone={() => onDone(right.current, k + 1)} />;
  return (
    <Stack gap="md">
      <Text size="sm" c="dimmed">Sentence {k + 1} of {items.length}</Text>
      <Group>
        <Button leftSection={<IconPlayerPlay size={18} />} onClick={() => say(de)}>Play</Button>
        {!picked && !showText && <Button variant="subtle" onClick={() => setShowText(true)}>No sound? Show the text</Button>}
      </Group>
      {(picked || showText) && <De>{de}</De>}
      <Stack gap="xs">
        {options.map((o) => {
          const state = !picked ? "default" : o === en ? "ok" : o === picked ? "no" : "default";
          return (
            <Button key={o} variant={state === "default" ? "default" : "light"} color={state === "ok" ? "green" : state === "no" ? "red" : undefined}
              justify="flex-start" fullWidth onClick={() => pick(o)} styles={{ label: { whiteSpace: "normal", textAlign: "left" }, root: { height: "auto", padding: "10px 14px" } }}>
              {o}
            </Button>
          );
        })}
      </Stack>
      {picked && (
        <Group justify="space-between">
          <Text fw={600} c={picked === en ? "green" : "red"}>{picked === en ? "Richtig." : "Not this time."}</Text>
          <Button rightSection={<IconArrowRight size={18} />} onClick={next}>Next</Button>
        </Group>
      )}
    </Stack>
  );
}
