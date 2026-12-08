import { useEffect, useMemo, useState } from "react";
import { Button, Group, Stack, Text } from "@mantine/core";
import { IconArrowRight } from "@tabler/icons-react";
import { ANNOUNCED_TOPICS, ARRIVAL, CLOSING, type Line } from "../content/appointment";
import { say, shuffle } from "../lib/speech";
import { auto, De } from "./common";
import { Conversation } from "./Conversation";

/** The caseworker speaks; the learner answers aloud; a possible reply can be revealed. */
function Lines({ lines, onDone }: { lines: Line[]; onDone: () => void }) {
  const [k, setK] = useState(0);
  const [show, setShow] = useState(false);
  const line = lines[k];
  useEffect(() => { auto(line.cw); }, [line]);
  const next = () => { setShow(false); k + 1 < lines.length ? setK(k + 1) : onDone(); };
  return (
    <Stack gap="md">
      <Text size="sm" c="dimmed">The caseworker says ({k + 1} of {lines.length}):</Text>
      <De big>{line.cw}</De>
      <Text size="sm" c="dimmed">{line.en}</Text>
      <Text>Answer aloud.</Text>
      {show && <div><Text size="sm" c="dimmed">A possible reply:</Text><De>{line.reply}</De></div>}
      <Group justify="space-between">
        <Group>
          <Button variant="default" onClick={() => say(line.cw)}>Hear it again</Button>
          {!show && <Button variant="subtle" onClick={() => setShow(true)}>Show a possible reply</Button>}
        </Group>
        <Button rightSection={<IconArrowRight size={18} />} onClick={next}>Next</Button>
      </Group>
    </Stack>
  );
}

/** The whole appointment in order: documents, the conversation on three topics, signing, the declaration. */
export function Appointment({ onDone }: { onDone?: () => void }) {
  const [stage, setStage] = useState(0);
  const topics = useMemo(() => shuffle(ANNOUNCED_TOPICS).slice(0, 3), []);
  const names = ["1 · Documents", "2 · Conversation", "3 · Signing and declaration"];
  return (
    <Stack gap="md">
      <Text size="sm" fw={700} c="dimmed">{names[Math.min(stage, 2)]}</Text>
      {stage === 0 && <Lines lines={ARRIVAL} onDone={() => setStage(1)} />}
      {stage === 1 && <Conversation topics={topics} onDone={() => setStage(2)} />}
      {stage === 2 && <Lines lines={CLOSING} onDone={() => setStage(3)} />}
      {stage === 3 && (
        <Stack gap="sm" align="flex-start">
          <Text fw={600}>That is the whole appointment.</Text>
          <Text c="dimmed">In the report this is modelled on, it took 15 to 20 minutes in total.</Text>
          <Group>
            <Button variant="default" onClick={() => setStage(0)}>Run it again</Button>
            {onDone && <Button onClick={onDone}>Continue</Button>}
          </Group>
        </Stack>
      )}
    </Stack>
  );
}
