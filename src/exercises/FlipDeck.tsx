import { useEffect, useRef, useState, type ReactNode } from "react";
import { Button, Group, Progress, Stack, Text } from "@mantine/core";
import { IconCheck, IconRotate } from "@tabler/icons-react";
import { auto } from "./common";

export interface FlipItem {
  key: string;
  front: ReactNode;
  back: ReactNode;
  sayFront?: string;
  sayBack?: string;
}

/**
 * One card at a time: look, answer aloud, reveal, rate yourself.
 * A missed card returns a few cards later until it is answered correctly.
 * Only the first answer per card is reported, so repeats inside a session cannot inflate the score.
 */
export function FlipDeck({ items, okLabel, revealLabel, onFirst, onDone }: {
  items: FlipItem[];
  okLabel: string;
  revealLabel: string;
  onFirst: (key: string, ok: boolean) => void;
  onDone: () => void;
}) {
  const [queue, setQueue] = useState(items);
  const [open, setOpen] = useState(false);
  const seen = useRef(new Set<string>());
  const cur = queue[0];
  const cleared = items.length - new Set(queue.map((q) => q.key)).size;

  useEffect(() => { if (cur?.sayFront) auto(cur.sayFront); }, [cur?.key, queue.length]); // eslint-disable-line
  useEffect(() => { if (!cur) onDone(); }, [cur]); // eslint-disable-line

  const reveal = () => { setOpen(true); if (cur.sayBack) auto(cur.sayBack); };
  const rate = (ok: boolean) => {
    if (!seen.current.has(cur.key)) { seen.current.add(cur.key); onFirst(cur.key, ok); }
    const rest = queue.slice(1);
    if (!ok) rest.splice(Math.min(rest.length, 4), 0, cur);
    setOpen(false);
    setQueue(rest);
  };

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (!cur) return;
      // a focused button handles its own Space / Enter; do not also rate the card
      if ((e.target as HTMLElement | null)?.closest?.("button, a, input, select, textarea")) return;
      if (e.key === " " || e.key === "Enter") { e.preventDefault(); open ? rate(true) : reveal(); }
      else if (open && e.key === "1") rate(false);
      else if (open && e.key === "2") rate(true);
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  });

  if (!cur) return null;
  return (
    <Stack gap="lg">
      <Group gap="sm" wrap="nowrap">
        <Progress value={(cleared / items.length) * 100} style={{ flex: 1 }} />
        <Text size="sm" c="dimmed">{cleared} / {items.length}</Text>
      </Group>
      <Stack align="center" gap="sm" mih={190} justify="center" ta="center">
        {cur.front}
        {open && cur.back}
      </Stack>
      <Group justify="center">
        {!open ? (
          <Button size="md" onClick={reveal}>{revealLabel}</Button>
        ) : (
          <>
            <Button size="md" variant="default" leftSection={<IconRotate size={18} />} onClick={() => rate(false)}>Again</Button>
            <Button size="md" leftSection={<IconCheck size={18} />} onClick={() => rate(true)}>{okLabel}</Button>
          </>
        )}
      </Group>
      <Text size="xs" c="dimmed" ta="center" className="keys-only">Keyboard: Space to reveal or confirm, 1 = again, 2 = {okLabel.toLowerCase()}.</Text>
    </Stack>
  );
}
