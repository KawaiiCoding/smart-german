import { useMemo, useState } from "react";
import { Button, Group, Stack, Text } from "@mantine/core";
import { IconArrowRight } from "@tabler/icons-react";
import type { Spot as SpotData } from "../content/spot";
import { shuffle } from "../lib/speech";
import { De, Legend, Speaker } from "./common";
import { tx } from "../lib/tx";

/** Examples first, rule second: the learner infers the pattern before it is explained. */
export function Spot({ spot, onDone }: { spot: SpotData; onDone: () => void }) {
  const options = useMemo(() => shuffle(spot.opts.map((o, i) => ({ o, ok: i === spot.a }))), [spot]);
  const [picked, setPicked] = useState<string | null>(null);
  const right = options.find((x) => x.ok)!.o;
  return (
    <Stack gap="md">
      <Stack gap="xs">
        {spot.ex.map(([de, en]) => (
          <Group key={de} gap="xs" wrap="nowrap" align="flex-start">
            <Speaker text={tx(de).replace(/[→—·]/g, ",")} />
            <div><De>{de}</De><Text size="sm" c="dimmed">{tx(en)}</Text></div>
          </Group>
        ))}
      </Stack>
      <Legend />
      <Text fw={600}>{spot.q}</Text>
      <Stack gap="xs">
        {options.map(({ o, ok }) => {
          const st = !picked ? "default" : ok ? "ok" : o === picked ? "no" : "default";
          return (
            <Button key={o} variant={st === "default" ? "default" : "light"} color={st === "ok" ? "green" : st === "no" ? "red" : undefined}
              justify="flex-start" fullWidth onClick={() => !picked && setPicked(o)}
              styles={{ label: { whiteSpace: "normal", textAlign: "left" }, root: { height: "auto", padding: "10px 14px" } }}>{o}</Button>
          );
        })}
      </Stack>
      {picked && (
        <Group justify="space-between">
          <Text fw={600} c={picked === right ? "green" : "red"}>{picked === right ? "That is the pattern." : "Not this one. Look at the examples again with the green answer in mind."}</Text>
          <Button rightSection={<IconArrowRight size={18} />} onClick={onDone}>See the rule</Button>
        </Group>
      )}
    </Stack>
  );
}
