import { useMemo, useRef } from "react";
import { Text } from "@mantine/core";
import type { Word } from "../content/words";
import type { Pair } from "../content/days";
import { answerWord } from "../engine/store";
import { FlipDeck } from "./FlipDeck";
import { De } from "./common";
import { WORD_PIC } from "../content/wordPics";

// For a new word the picture appears with the meaning, so it cannot give the answer away;
// in reviews it is part of the prompt.
const pic = (id: string) => (WORD_PIC[id] ? <span style={{ fontSize: 44, lineHeight: 1.1 }} aria-hidden>{WORD_PIC[id]}</span> : null);

/**
 * Vocabulary. New words are met receptively (German, then meaning). Reviews run in the productive
 * direction (meaning, then say the German), which is harder and is the direction that builds
 * usable speaking vocabulary (Webb, 2009; Nakata). Every first answer feeds the memory model.
 */
export function WordDeck({ words, productive, onDone }: { words: Word[]; productive?: boolean; onDone: (known: number, total: number) => void }) {
  const known = useRef(0);
  const items = useMemo(() => words.map((w) => productive
    ? { key: w.id, sayBack: w.de, front: <>{pic(w.id)}<Text size="xl">{w.en}</Text><Text size="sm" c="dimmed">Say the German, aloud.</Text></>, back: <De big>{w.de}</De> }
    : { key: w.id, sayFront: w.de, front: <De big>{w.de}</De>, back: <>{pic(w.id)}<Text size="xl">{w.en}</Text></> }), [words, productive]);
  return (
    <FlipDeck items={items} revealLabel={productive ? "Check" : "Show meaning"} okLabel="Knew it"
      onFirst={(id, ok) => { if (ok) known.current++; answerWord(id, ok); }}
      onDone={() => onDone(known.current, words.length)} />
  );
}

/** Speaking: English prompt, say the German aloud, then check yourself. */
export function SpeakDeck({ sentences, onDone }: { sentences: Pair[]; onDone: (missed: Pair[]) => void }) {
  const missed = useRef<Pair[]>([]);
  const items = useMemo(() => sentences.map(([de, en]) => ({
    key: de, sayBack: de,
    front: <><Text size="xl">{en}</Text><Text size="sm" c="dimmed">Say it in German, aloud.</Text></>,
    back: <De big>{de}</De>,
  })), [sentences]);
  return (
    <FlipDeck items={items} revealLabel="Check" okLabel="Got it"
      onFirst={(de, ok) => { if (!ok) missed.current.push(sentences.find((s) => s[0] === de)!); }}
      onDone={() => onDone(missed.current)} />
  );
}
