import { useState } from "react";
import { Button, Group, SimpleGrid, Stack, Text } from "@mantine/core";
import { IconArrowRight } from "@tabler/icons-react";
import { PREP_GROUPS, type Prep } from "../content/prepositions";
import { De } from "./common";
import { PrepPic } from "./PrepPic";

function PrepCard({ p }: { p: Prep }) {
  return (
    <div style={{ border: "1px solid var(--mantine-color-default-border)", borderRadius: 10, padding: 10 }}>
      <Group gap="xs" wrap="nowrap" align="center">
        <Text fw={800} size="xl" lang="de">{p.w}</Text>
        <Text size="sm" c="dimmed">{p.en}</Text>
      </Group>
      <Group gap="sm" wrap="nowrap" align="center" mt={6}>
        <PrepPic kind={p.pic} />
        <div><De>{p.ex}</De><Text size="xs" c="dimmed">{p.exEn}</Text></div>
      </Group>
      {p.pic2 && p.ex2 && (
        <Group gap="sm" wrap="nowrap" align="center" mt={6}>
          <PrepPic kind={p.pic2} />
          <div><De>{p.ex2}</De><Text size="xs" c="dimmed">{p.ex2En}</Text></div>
        </Group>
      )}
    </div>
  );
}

export function PrepGroup({ g }: { g: (typeof PREP_GROUPS)[number] }) {
  return (
    <Stack gap="xs">
      <Text fw={700}>{g.title}</Text>
      <Text size="sm" c="dimmed">{g.note}</Text>
      <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="xs">{g.items.map((p) => <PrepCard key={p.w} p={p} />)}</SimpleGrid>
    </Stack>
  );
}

/** All three groups, for Look up. */
export function PrepReference() {
  return (
    <Stack gap="lg">
      <Text size="sm">One box, one ball. <span className="dat">Green</span>: the ball is there (dem). <span className="akk">Red</span>: the ball is travelling there (den). Tap a sentence to hear it.</Text>
      {PREP_GROUPS.map((g) => <PrepGroup key={g.title} g={g} />)}
    </Stack>
  );
}

/** The same pictures as a lesson step: one group at a time. */
export function PrepWalk({ onDone }: { onDone: () => void }) {
  const [k, setK] = useState(0);
  const last = k === PREP_GROUPS.length - 1;
  return (
    <Stack gap="md">
      <Text size="sm" c="dimmed">Group {k + 1} of {PREP_GROUPS.length} · green = it is there (dem) · red = it travels there (den)</Text>
      <PrepGroup g={PREP_GROUPS[k]} />
      <Text size="sm" c="dimmed">Say each sentence aloud while looking at its picture.</Text>
      <Group justify="flex-end">
        <Button rightSection={<IconArrowRight size={18} />} onClick={() => { window.scrollTo(0, 0); last ? onDone() : setK(k + 1); }}>{last ? "Continue" : "Next group"}</Button>
      </Group>
    </Stack>
  );
}
