import { Card, Progress as Bar, Stack, Table, Text, Title } from "@mantine/core";
import { QA } from "../content/interview";
import { LESSONS } from "../content/days";
import { ALL_WORDS } from "../content/words";
import { expectedKnown } from "../engine/srs";
import { forecast, wilson } from "../engine/level";
import { NEW_WORDS } from "../engine/pace";
import { levelOf, lessonsWithEvidence, pct } from "../engine/insight";
import { useStore } from "../engine/store";

export function ProgressPage() {
  const s = useStore();
  const now = Date.now();
  const lv = levelOf(s, now);
  const finished = s.done.length;
  const left = LESSONS.length - new Set([...s.done, ...s.tested]).size;
  const withEvidence = lessonsWithEvidence(s);
  const fc = forecast(s.log.map((l) => l.date), left, now);
  const skill = (name: string, [k, n]: [number, number]) => {
    const [lo, hi] = wilson(k, n);
    return (
      <Table.Tr key={name}>
        <Table.Td>{name}</Table.Td>
        <Table.Td>{n ? `${k} of ${n} (${pct(k / n)})` : "no answers yet"}</Table.Td>
        <Table.Td c="dimmed">{n ? `likely true rate ${pct(lo)}–${pct(hi)}` : ""}</Table.Td>
      </Table.Tr>
    );
  };
  return (
    <Stack maw={720} mx="auto" gap="md">
      <Title order={2}>Progress</Title>
      <Card withBorder>
        <Text size="sm" c="dimmed">Course stage (an estimate)</Text>
        <Title order={3}>{lv.band}</Title>
        <Bar.Root size="xl" mt="sm">
          <Bar.Section value={lv.low * 100} />
          <Bar.Section value={Math.max(0, lv.high - lv.low) * 100} color="indigo.3" />
        </Bar.Root>
        <Text size="sm" mt={6}>{pct(lv.score)} of this course's target{lv.evidence ? `, plausible range ${pct(lv.low)}–${pct(lv.high)}` : ""}. Based on {lv.evidence} scored answers and {lv.selfRated} speaking rounds you rated yourself.</Text>
        <Text size="sm" c="dimmed" mt="xs">
          How it is calculated: 40% vocabulary (words you can probably recall ÷ {ALL_WORDS.length}), 35% sentence structure (lessons you worked through with scored answers × your listen and build accuracy), 25% speaking (interview questions practised × how often you said you kept talking). Lessons skipped by placement or by hand do not count. The stage names say which material you have practised; they are not a certified level. The app cannot hear you, so it cannot judge your spoken German, and it cannot promise an interview outcome.
        </Text>
        <Table mt="sm">
          <Table.Tbody>
            <Table.Tr><Table.Td>Vocabulary</Table.Td><Table.Td>{pct(lv.parts.vocabulary)}</Table.Td><Table.Td c="dimmed">{Math.round(expectedKnown(s.cards, now))} of {ALL_WORDS.length} words</Table.Td></Table.Tr>
            <Table.Tr><Table.Td>Structure</Table.Td><Table.Td>{pct(lv.parts.structure)}</Table.Td><Table.Td c="dimmed">{withEvidence} of {LESSONS.length} lessons worked through</Table.Td></Table.Tr>
            <Table.Tr><Table.Td>Speaking</Table.Td><Table.Td>{pct(lv.parts.speaking)}</Table.Td><Table.Td c="dimmed">self-rated in the simulator</Table.Td></Table.Tr>
          </Table.Tbody>
        </Table>
      </Card>

      <Card withBorder>
        <Text fw={600}>Accuracy</Text>
        <Table><Table.Tbody>{skill("Listening", s.skills.listen)}{skill("Building sentences", s.skills.build)}{skill("Verb + little word + den / dem", s.skills.chunks)}</Table.Tbody></Table>
      </Card>

      <Card withBorder>
        <Text fw={600}>Interview questions</Text>
        <Text size="sm" c="dimmed">Share of simulator rounds in which you kept talking for the full 15 seconds. Your own rating.</Text>
        <Table>
          <Table.Tbody>
            {QA.map((q, i) => {
              const [k, n] = s.sim[i] ?? [0, 0];
              return <Table.Tr key={i}><Table.Td>{i + 1}. {q.g}</Table.Td><Table.Td ta="right" style={{ whiteSpace: "nowrap" }}>{n ? `${k} of ${n}` : "not practised"}</Table.Td></Table.Tr>;
            })}
          </Table.Tbody>
        </Table>
      </Card>

      <Card withBorder>
        <Text fw={600}>Pace and forecast</Text>
        <Text size="sm">Current pace: {NEW_WORDS[s.pace]} new words per session. The pace aims to keep your accuracy between 80% and 90%: it goes one step slower below 80% and one step faster from 90%, between {NEW_WORDS.slow} and {NEW_WORDS.fast} words.</Text>
        <Text size="sm">
          {!fc ? "A finish date appears after two sessions, calculated from the days you actually studied."
            : fc.finish === null ? "No sessions in the last 7 days, so there is no rhythm to project a finish date from."
            : `You studied on ${fc.perWeek} of the last 7 days. At that rhythm the remaining ${left} lessons end around ${new Date(fc.finish).toLocaleDateString()}.`}
        </Text>
        {s.placement && s.placement.items > 0 && (
          <Text size="sm" c="dimmed">Placement test: {s.placement.correct} of {s.placement.items} correct, which suggested level {s.placement.level} of 4. You started at lesson {(s.placement.start ?? 0) + 1}.</Text>
        )}
      </Card>

    </Stack>
  );
}
