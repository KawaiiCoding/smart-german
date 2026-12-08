import { useState } from "react";
import { Button, Group, Stack, Text, Title } from "@mantine/core";
import { QA } from "../content/interview";
import { De } from "./common";
import { tx } from "../lib/tx";

/** One interview question: vocabulary, sentence starters, follow-ups, and a model answer on request. */
export function QuestionCard({ q, onDone, open }: { q: number; onDone?: () => void; open?: boolean }) {
  const [show, setShow] = useState(!!open);
  const o = QA[q];
  return (
    <Stack gap="sm">
      <Text size="xs" c="dimmed" tt="uppercase">Question {q + 1} · {o.g}</Text>
      <Title order={3}><De>{o.q}</De></Title>
      <div>
        <Text size="sm" fw={700} c="dimmed">Sentence starters — finish them your own way</Text>
        {o.b.map((b) => <div key={b}><De>{b}</De></div>)}
      </div>
      <div>
        <Text size="sm" fw={700} c="dimmed">Vocabulary</Text>
        <Text size="sm">
          {o.v.split("|").map((p) => p.split("=")).map(([de, en], i) => (
            <span key={de}>{i > 0 && " · "}<span className="de" lang="de">{de}</span> <Text span c="dimmed" inherit>{en}</Text></span>
          ))}
        </Text>
      </div>
      <div>
        <Text size="sm" fw={700} c="dimmed">Likely follow-up questions</Text>
        {o.p.map(([pq, pa]) => (
          <div key={pq} style={{ marginBottom: 6 }}>
            <De>{pq}</De>
            {show && <Text size="sm" c="dimmed" lang="de">→ {tx(pa)}</Text>}
          </div>
        ))}
      </div>
      {show && (
        <div>
          <Text size="sm" fw={700} c="dimmed">One model answer — take the structure, not the wording</Text>
          <De>{o.m}</De>
        </div>
      )}
      <Group justify="space-between">
        <Button variant="default" onClick={() => setShow(!show)}>{show ? "Hide model answers" : "Show model answers"}</Button>
        {onDone && <Button onClick={onDone}>Continue</Button>}
      </Group>
      {!show && <Text size="xs" c="dimmed">Answer the question aloud once before you open the model.</Text>}
    </Stack>
  );
}
