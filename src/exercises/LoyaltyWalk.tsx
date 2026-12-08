import { useEffect, useState } from "react";
import { Button, Group, Stack, Text } from "@mantine/core";
import { IconArrowRight } from "@tabler/icons-react";
import { LOYALTY } from "../content/loyalty";
import { say } from "../lib/speech";
import { auto, De } from "./common";

/**
 * The declaration you sign, one line at a time: hear the official phrase, see what it means,
 * then say it in your own simple German before revealing one possible wording.
 */
export function LoyaltyWalk({ points, onDone }: { points: number[]; onDone?: () => void }) {
  const [k, setK] = useState(0);
  const [show, setShow] = useState(false);
  const p = LOYALTY[points[k]];
  useEffect(() => { auto(p.official); }, [p]);
  const next = () => { setShow(false); window.scrollTo(0, 0); k + 1 < points.length ? setK(k + 1) : onDone?.(); };
  const last = k + 1 >= points.length;
  return (
    <Stack gap="md">
      <Text size="sm" c="dimmed">Line {k + 1} of {points.length} · {p.part}</Text>
      <div>
        <Text size="xs" c="dimmed" tt="uppercase">On the form</Text>
        <De>{p.official}</De>
      </div>
      <div>
        <Text size="xs" c="dimmed" tt="uppercase">What it means</Text>
        <Text size="lg">{p.plain}</Text>
      </div>
      <Text size="sm">
        {p.words.map(([de, en], i) => <span key={de}>{i > 0 && " · "}<span className="de" lang="de" onClick={() => say(de)}>{de}</span> <Text span c="dimmed" inherit>{en}</Text></span>)}
      </Text>
      <Text fw={600}>Now say it in your own simple German, aloud.</Text>
      {show && <div><Text size="xs" c="dimmed" tt="uppercase">One way to say it</Text><De big>{p.own}</De></div>}
      <Group justify="space-between">
        {!show ? <Button variant="default" onClick={() => { setShow(true); auto(p.own); }}>Show one way to say it</Button> : <span />}
        {(!last || onDone) && <Button rightSection={<IconArrowRight size={18} />} onClick={next}>{last ? "Continue" : "Next line"}</Button>}
      </Group>
    </Stack>
  );
}
