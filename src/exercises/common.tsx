import { ActionIcon, Button, Stack, Text } from "@mantine/core";
import { IconVolume } from "@tabler/icons-react";
import { say } from "../lib/speech";
import { getState } from "../engine/store";
import { Colored, LEGEND } from "../lib/colorize";
import { tx } from "../lib/tx";

/** Speak automatically unless the learner switched sound off. */
export const auto = (text: string) => { if (!getState().mute) say(tx(text)); };

/** A German phrase: click it to hear it. */
export function De({ children, big }: { children: string; big?: boolean }) {
  const text = tx(children); // the learner's own name, city and so on
  return <span className={big ? "de big" : "de"} lang="de" onClick={() => say(text)}><Colored text={text} /></span>;
}

export function Speaker({ text }: { text: string }) {
  return (
    <ActionIcon variant="subtle" aria-label="Play audio" onClick={() => say(tx(text))}>
      <IconVolume size={18} />
    </ActionIcon>
  );
}

/** First-try answers in a row after which a drill stops: the pattern is clearly understood. */
export const EARLY_EXIT = 5;

export function EarlyExit({ left, onDone }: { left: number; onDone: () => void }) {
  return (
    <Stack gap="sm" align="flex-start">
      <Text fw={600}>{EARLY_EXIT} in a row on the first try.</Text>
      <Text c="dimmed">That is enough evidence for now, so the remaining {left} {left === 1 ? "item is" : "items are"} skipped. They are not counted as correct.</Text>
      <Button onClick={onDone}>Continue</Button>
    </Stack>
  );
}

/** What the colours mean. Shown wherever a new pattern is introduced. */
export function Legend() {
  return (
    <Text size="xs" c="dimmed">
      Colours: {LEGEND.map(([cls, name], i) => <span key={name}>{i > 0 && " · "}<span className={cls!}>{name}</span></span>)}
    </Text>
  );
}
