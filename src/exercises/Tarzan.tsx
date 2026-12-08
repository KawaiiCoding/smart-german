import { useState } from "react";
import { Badge, Button, Group, Stack, Text } from "@mantine/core";
import { TARZAN } from "../content/interview";
import { De } from "./common";
import { getState, update } from "../engine/store";

/** A blunt thought to be rebuilt aloud in proper German with two connectors. */
export function Tarzan({ onDone }: { onDone?: () => void }) {
  const [start] = useState(() => getState().tarzan); // continue where the last session stopped
  const [seen, setSeen] = useState(0);
  const i = start + seen;
  const [hint, setHint] = useState(0);
  const [model, setModel] = useState(false);
  const o = TARZAN[i % TARZAN.length];
  const next = () => { setSeen(seen + 1); setHint(0); setModel(false); update((s) => ({ ...s, tarzan: (i + 1) % TARZAN.length })); };
  return (
    <Stack gap="md">
      <Text size="sm" c="dimmed">Thought {(i % TARZAN.length) + 1} of {TARZAN.length}</Text>
      <Text size="xl" fs="italic" fw={600}>“{o.t}”</Text>
      <Group gap="xs">
        <Text size="sm" c="dimmed">Say it properly, using:</Text>
        {o.use.map((u) => <Badge key={u} variant="light" size="lg" style={{ textTransform: "none" }}>{u}</Badge>)}
      </Group>
      {hint > 0 && o.h.slice(0, hint).map((h) => <Text key={h} size="sm">{h}</Text>)}
      {model && <De>{o.m}</De>}
      <Group>
        {hint < o.h.length && <Button variant="default" onClick={() => setHint(hint + 1)}>Hint</Button>}
        {!model && <Button variant="default" onClick={() => setModel(true)}>Model answer</Button>}
        <Button onClick={next}>Next thought</Button>
        {onDone && seen >= 2 && <Button variant="light" onClick={onDone}>Continue</Button>}
      </Group>
      {onDone && seen < 2 && <Text size="xs" c="dimmed">Do three, then continue.</Text>}
    </Stack>
  );
}
