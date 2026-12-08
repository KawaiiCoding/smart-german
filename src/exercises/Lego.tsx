import { useState } from "react";
import { Button, Group, Stack, Text } from "@mantine/core";
import { IconDice5, IconVolume } from "@tabler/icons-react";
import { LEGO } from "../content/interview";
import { say } from "../lib/speech";

type Slot = "start" | "open" | "te" | "ka" | "mo" | "lo" | "chunk";
const SLOTS: Slot[] = ["start", "open", "te", "ka", "mo", "lo", "chunk"];
const roll = () => Object.fromEntries(SLOTS.map((k) => [k, Math.floor(Math.random() * 6)])) as Record<Slot, number>;
const LABEL: Partial<Record<Slot, string>> = { te: "WHEN", ka: "WHY", mo: "HOW", lo: "WHERE" };

/** Every combination is a grammatical sentence. The two purple bricks are the verb bracket. */
export function Lego({ onDone }: { onDone?: () => void }) {
  const [st, setSt] = useState(roll);
  const [tr, setTr] = useState(false);
  const [n, setN] = useState(1);
  const o = LEGO.open[st.open], c = LEGO.chunk[st.chunk];
  const end = o[2] === "part" ? c.part : c.inf;
  const mid = (["te", "ka", "mo", "lo"] as const).map((k) => LEGO[k][st[k]]);
  const de = `${LEGO.start[st.start][0]} ${o[0]} ich ${c.r ? "mich " : ""}${mid.map((m) => m[0]).join(" ")} ${c.o} ${end}.`;
  const en = `${LEGO.start[st.start][1]} ${o[1]} ${o[2] === "part" ? c.past : c.en} ${mid[2][1]} ${mid[3][1]} ${mid[0][1]}, ${mid[1][1]}.`;
  const bump = (k: Slot) => { setSt({ ...st, [k]: (st[k] + 1) % 6 }); setTr(false); };
  const brick = (k: Slot, label: string, cls: string, text: string) => (
    <span key={k + label} className={`brick ${cls}`} onClick={() => bump(k)}><small>{label}</small>{text}</span>
  );
  return (
    <Stack gap="md">
      <Group gap={6}>
        {brick("start", "SLOT 1", "", LEGO.start[st.start][0])}
        {brick("open", "VERB · SLOT 2", "vb", o[0])}
        <span className="brick" style={{ opacity: 0.6, cursor: "default" }}><small>WHO</small>ich{c.r ? " mich" : ""}</span>
        {(["te", "ka", "mo", "lo"] as const).map((k, i) => brick(k, LABEL[k]!, k, mid[i][0]))}
        {brick("chunk", "CHUNK", "", c.o)}
        {brick("chunk", "VERB · END", "vb", end)}
      </Group>
      <Text size="xl" fw={700} lang="de">{de}</Text>
      <Text c="dimmed" mih={24}>{tr ? en : ""}</Text>
      <Group>
        <Button leftSection={<IconDice5 size={18} />} onClick={() => { setSt(roll()); setTr(true); setN(n + 1); }}>Randomize &amp; Translate</Button>
        <Button variant="default" onClick={() => setTr(!tr)}>{tr ? "Hide translation" : "Show translation"}</Button>
        <Button variant="default" leftSection={<IconVolume size={18} />} onClick={() => say(de)}>Hear it</Button>
        {onDone && n >= 5 && <Button variant="light" onClick={onDone}>Continue</Button>}
      </Group>
      <Text size="xs" c="dimmed">Say each sentence aloud. Tap a brick to change only that part.{onDone && n < 5 ? ` Sentence ${n} of 5.` : ""}</Text>
    </Stack>
  );
}

/** Paper mode: roll one die per column, read across, speak. */
export function LegoTable() {
  return (
    <div className="scroll">
      <table className="dice">
        <thead><tr><th>Die</th><th>Starter</th><th className="vb">Verb + ich</th><th className="te">When</th><th className="ka">Why</th><th className="mo">How</th><th className="lo">Where</th><th>Chunk → <span className="vb">end verb</span></th></tr></thead>
        <tbody>
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const c = LEGO.chunk[i];
            return (
              <tr key={i}>
                <td>{i + 1}</td><td>{LEGO.start[i][0]}</td><td className="vb">{LEGO.open[i][0]} ich</td>
                <td>{LEGO.te[i][0]}</td><td>{LEGO.ka[i][0]}</td><td>{LEGO.mo[i][0]}</td><td>{LEGO.lo[i][0]}</td>
                <td>{c.r ? "(mich) " : ""}{c.o} <span className="vb">{c.inf}</span> <small>({c.part})</small></td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p className="s">Starter + verb + ich (+ mich if the chunk has one) + when + why + how + where + chunk + end verb. With <b>habe</b>, use the ge-form in brackets.</p>
    </div>
  );
}
