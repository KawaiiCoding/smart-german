// Colour-coding for German sentences, so the patterns are visible at a glance:
//   purple = verb parts (the bracket), orange = linking words,
//   red = the target of an action (den-form), green = receiver, companion or place (dem-form).
// It works from word lists, so an unknown verb form simply stays uncoloured.
import type { ReactNode } from "react";

const VERBS = new Set(`bin bist ist sind seid war waren gewesen sein habe hast hat haben hatte hatten
werde wird werden wurde wurden geworden muss müssen kann können könnte könnten will wollen wollte möchte möchten
darf dürfen soll sollen sollte würde würden mag mögen
heiße heißen heißt komme kommen kommt wohne wohnen wohnt spreche sprechen spricht lerne lernen lernt
verstehe verstehen arbeite arbeiten arbeitet mache machen macht lebe leben lebt brauche brauchen
trinke treffe frühstücke koche kochen gehe gehen geht fahre fahren fährt schlafe bleibe bleiben bleibt
finde finden helfen wiederholen warte warten mitbringen suche vergessen kündigen bezahle kenne glaube hoffe
weiß wissen klappt vereinbaren absagen verschieben dauert tut fühle nehmen schaffe versuche versuchen besprechen
kümmere freue feiern stören regnet zahle engagieren wählt wählen abwählen steht stehen beschließt führt
kontrollieren bestimmen schützt schützen sagen kritisieren gibt aufrufen gilt gelten passieren gehört erkennt
lieben entscheidet respektiere teile mitbestimmen bedeutet entscheiden formulieren meinen fällt erkläre fange
lassen überlegen unterschreiben bekomme halten rauchen liegt sehe sage lesen rufe fülle hole fängt bringen
funktioniert anrufen ausfüllen spielt endet hängt herrscht errichtet anerkennt bekenne bekennt setze setzt
verstößt besteht interessiere beschwere denke erinnere gewöhne entschieden gefreut gewartet teilgenommen
gekommen gemacht gefunden gearbeitet gefahren verstanden bekommen gelernt studiert geblieben angerufen
integriert ermordet benachteiligt verletzt verteilt geschützt gegangen gesagt gesehen gesprochen`.split(/\s+/));
const SPLIT_OFF = new Set(["an", "aus", "ab", "auf", "ein", "mit", "vor", "zu", "weh", "teil", "weiter", "zurück", "los", "statt"]);
const CONNECT = new Set(["weil", "dass", "obwohl", "wenn", "ob", "deshalb", "trotzdem", "außerdem", "allerdings", "aber", "zwar", "einerseits", "andererseits", "denn", "sondern", "damit"]);
const AKK = new Set(["den", "einen", "keinen", "meinen", "ihren", "ins"]);
const DAT = new Set(["dem", "einem", "meinem", "zum", "zur", "beim", "vom", "im", "am"]);
// After these the dem-form is certain. After the two-way words (in, an, auf …) only "der" is
// unambiguous: "den" or "meinen" there is the target form (warten auf den Bus).
const ALWAYS_DAT = new Set(["mit", "bei", "von", "zu", "aus", "nach", "seit"]);
const TWO_WAY = new Set(["in", "an", "auf", "neben", "vor", "über", "unter", "hinter", "zwischen"]);
const DAT_AFTER_PREP = new Set(["der", "meiner", "einer", "meinen", "den"]);
const DAT_AFTER_TWO_WAY = new Set(["der", "meiner", "einer"]);

export type Tone = "vb" | "ka" | "akk" | "dat" | null;
const bare = (t: string) => t.replace(/^[„“"(]+|[.,;:!?…“”")]+$/g, "");

/** One colour class (or none) per space-separated token. */
export function tones(text: string): Tone[] {
  const raw = text.split(" ");
  return raw.map((tok, i) => {
    const w = bare(tok);
    const low = w.toLowerCase();
    const prev = i > 0 ? bare(raw[i - 1]).toLowerCase() : "";
    const sentenceStart = i === 0 || /[.!?:]$/.test(raw[i - 1]);
    if (ALWAYS_DAT.has(prev) && DAT_AFTER_PREP.has(low)) return "dat";
    if (TWO_WAY.has(prev) && DAT_AFTER_TWO_WAY.has(low)) return "dat";
    // "meinen" is also a verb: "Wie meinen Sie das?"
    const next = i + 1 < raw.length ? bare(raw[i + 1]) : "";
    if (low === "meinen" && (next === "Sie" || next === "wir")) return "vb";
    if (AKK.has(low)) return "akk";
    if (DAT.has(low)) return "dat";
    if (CONNECT.has(low)) return "ka";
    // nouns are capitalised, so only lower-case words (or the first word) can be verbs
    if (VERBS.has(w) || (sentenceStart && VERBS.has(low))) return "vb";
    const endsClause = i === raw.length - 1 || /[.,!?]$/.test(tok);
    if (endsClause && SPLIT_OFF.has(w) && i > 1) return "vb";
    return null;
  });
}

export function Colored({ text }: { text: string }): ReactNode {
  const t = tones(text);
  return text.split(" ").map((tok, i) => (
    <span key={i}>{i > 0 && " "}{t[i] ? <span className={t[i]!}>{tok}</span> : tok}</span>
  ));
}

// Plain-language names. "den" marks the target of an action, "dem" the receiver, companion or place.
export const LEGEND: [Tone, string][] = [["vb", "verb"], ["ka", "linking word"], ["akk", "target of the action (den)"], ["dat", "receiver or place (dem)"]];

/** The concrete word form a learner hears, instead of the grammar term. */
export const FORM: Record<string, string> = { Akk: "den", Dat: "dem" };
