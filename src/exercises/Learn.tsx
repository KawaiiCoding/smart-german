import { useState } from "react";
import { Button, Group, Stack, Text, Title } from "@mantine/core";
import { IconArrowRight } from "@tabler/icons-react";
import type { Idea } from "../content/days";
import { De, Legend, Speaker } from "./common";
import { tx } from "../lib/tx";

export function Learn({ ideas, onDone }: { ideas: Idea[]; onDone: () => void }) {
  const [k, setK] = useState(0);
  const idea = ideas[k];
  const last = k === ideas.length - 1;
  return (
    <Stack gap="md">
      {ideas.length > 1 && <Text size="sm" c="dimmed">Idea {k + 1} of {ideas.length}</Text>}
      <Title order={3}>{tx(idea.h)}</Title>
      <Text dangerouslySetInnerHTML={{ __html: tx(idea.html) }} />
      <Stack gap="xs">
        {idea.ex.map(([de, en]) => (
          <Group key={de} gap="xs" wrap="nowrap" align="flex-start">
            <Speaker text={de} />
            <div><De>{de}</De><Text size="sm" c="dimmed">{tx(en)}</Text></div>
          </Group>
        ))}
      </Stack>
      <Legend />
      <Text size="sm" c="dimmed">Say each example aloud once before you go on.</Text>
      <Group justify="flex-end">
        <Button rightSection={<IconArrowRight size={18} />} onClick={() => { window.scrollTo(0, 0); last ? onDone() : setK(k + 1); }}>
          {last ? "Got it" : "Next idea"}
        </Button>
      </Group>
    </Stack>
  );
}
