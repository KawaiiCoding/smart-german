import type { ReactNode } from "react";
import { Group, Stack, Text } from "@mantine/core";
import { IconArrowRight, IconArrowsExchange, IconBuildingBank, IconCalendar, IconCalendarMonth, IconClock, IconFileText, IconGavel, IconUser, IconUsers, IconUsersGroup } from "@tabler/icons-react";
import { DIAGRAMS, type Row, type Tone } from "../content/diagrams";
import { tx } from "../lib/tx";

const cellStyle = (tone?: Tone): React.CSSProperties => ({
  border: `2px solid ${tone ? `var(--${tone})` : "var(--mantine-color-default-border)"}`,
  color: tone ? `var(--${tone})` : undefined,
  borderRadius: 8, padding: "4px 7px", fontWeight: 700, fontSize: "0.95rem", textAlign: "center",
  // verb parts stay on one line; the stretch between them may wrap on a narrow screen
  whiteSpace: tone === "vb" ? "nowrap" : "normal",
});

function SlotRow({ row }: { row: Row }) {
  const n = row.cells.length;
  // with a bracket, a line runs under the row from the first verb part to the last
  const first = row.cells.findIndex((c) => c[1] === "vb");
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${n}, auto)`, justifyContent: "start", gap: "4px 5px", alignItems: "stretch" }} lang="de">
        {row.cells.map(([t, tone], i) => <div key={i} style={{ ...cellStyle(tone), display: "flex", alignItems: "center", justifyContent: "center" }}>{tx(t)}</div>)}
        {row.bracket && first >= 0 && (
          <div style={{ gridColumn: `${first + 1} / ${n + 1}`, height: 9, margin: "0 14px", border: "2.5px solid var(--vb)", borderTop: "none", borderRadius: "0 0 10px 10px" }} />
        )}
      </div>
      {row.note && <Text size="xs" c="dimmed">{row.note}</Text>}
    </div>
  );
}

const Tile = ({ icon, de, en, tone }: { icon: ReactNode; de: string; en: string; tone?: Tone }) => (
  <Stack gap={2} align="center" style={{ ...cellStyle(tone), whiteSpace: "normal", flex: "1 1 0", minWidth: 0, maxWidth: 130, padding: "5px 4px", fontWeight: 400, overflowWrap: "anywhere" }}>
    {icon}
    <Text fw={800} size="sm" lang="de" c="inherit">{de}</Text>
    <Text size="xs" c="dimmed">{en}</Text>
  </Stack>
);
const Arrow = ({ label }: { label?: string }) => (
  <Stack gap={0} align="center" justify="center" style={{ flexShrink: 0 }}><IconArrowRight size={14} />{label && <Text size="xs" c="dimmed" lang="de">{label}</Text>}</Stack>
);

function Special({ kind }: { kind: string }) {
  if (kind === "roles")
    return (
      <Stack gap={6}>
        <Group gap={3} wrap="nowrap" align="stretch">
          <Tile icon={<IconUser size={22} />} de="der Mann" en="does it" tone="nom" />
          <Arrow label="gibt" />
          <Tile icon={<IconFileText size={22} />} de="den Antrag" en="the thing" tone="akk" />
          <Arrow />
          <Tile icon={<IconUser size={22} />} de="dem Beamten" en="receives it" tone="dat" />
        </Group>
        <Text size="sm" lang="de"><span className="nom">Der Mann</span> gibt <span className="dat">dem Beamten</span> <span className="akk">den Antrag</span>.</Text>
      </Stack>
    );
  if (kind === "time")
    return (
      <Group gap={8} wrap="wrap">
        <Tile icon={<IconClock size={22} />} de="um zehn Uhr" en="clock time" />
        <Tile icon={<IconCalendar size={22} />} de="am Montag" en="day or date" />
        <Tile icon={<IconCalendarMonth size={22} />} de="im Mai" en="month, season" />
      </Group>
    );
  if (kind === "powers")
    return (
      <Stack gap={6} align="center">
        <Group gap={8} wrap="wrap" justify="center">
          <Tile icon={<IconUsersGroup size={22} />} de="Parlament" en="makes the laws" />
          <Tile icon={<IconBuildingBank size={22} />} de="Regierung" en="carries them out" />
          <Tile icon={<IconGavel size={22} />} de="Gerichte" en="check both" />
        </Group>
        <Group gap={6}><IconArrowsExchange size={18} /><Text size="sm">each keeps the others in check</Text></Group>
        <Text size="xs" c="dimmed" lang="de">Legislative · Exekutive · Judikative</Text>
      </Stack>
    );
  if (kind === "elect")
    return (
      <Group gap={3} wrap="nowrap" align="stretch">
        <Tile icon={<IconUsers size={22} />} de="das Volk" en="the people" />
        <Arrow label="wählt" />
        <Tile icon={<IconUsersGroup size={22} />} de="den Bundestag" en="parliament" />
        <Arrow label="wählt" />
        <Tile icon={<IconUser size={22} />} de="den Kanzler" en="the chancellor" />
      </Group>
    );
  if (kind === "speech")
    return (
      <Group gap={8} wrap="wrap" align="stretch">
        <Stack gap={2} style={{ ...cellStyle("dat"), whiteSpace: "normal", textAlign: "left", fontWeight: 400, flex: 1, minWidth: 130 }}>
          <Text fw={800} size="sm" c="inherit">Allowed</Text>
          <Text size="sm" c="var(--mantine-color-text)">criticizing an idea, a decision, a policy, the government</Text>
        </Stack>
        <Stack gap={2} style={{ ...cellStyle("akk"), whiteSpace: "normal", textAlign: "left", fontWeight: 400, flex: 1, minWidth: 130 }}>
          <Text fw={800} size="sm" c="inherit">A crime</Text>
          <Text size="sm" c="var(--mantine-color-text)">stirring up hatred against a group, calling for violence, insulting people, publicly denying the Holocaust</Text>
        </Stack>
      </Group>
    );
  return null;
}

/** One diagram by key, with its one-line caption. */
export function Diagram({ id }: { id: string }) {
  const d = DIAGRAMS[id];
  if (!d) return null;
  return (
    <Stack gap={6} p="sm" style={{ border: "1px dashed var(--mantine-color-default-border)", borderRadius: 10 }}>
      {d.kind === "slots" ? (
        <Stack gap={8}>
          {d.head && <Text size="xs" c="dimmed" ff="monospace">{d.head.join("  ·  ")}</Text>}
          {d.rows.map((r, i) => <SlotRow key={i} row={r} />)}
        </Stack>
      ) : <Special kind={d.kind} />}
      <Text size="sm" c="dimmed">{d.caption}</Text>
    </Stack>
  );
}

/** Every sentence pattern in one place, for Look up and print. */
export function PatternGallery() {
  return (
    <Stack gap="sm">
      {["v2", "swap", "question", "bracket", "past", "split", "weil", "connector", "roles", "time"].map((id) => <Diagram key={id} id={id} />)}
    </Stack>
  );
}
