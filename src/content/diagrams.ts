// Small diagrams that show a pattern at a glance. Sentence diagrams are rows of slots;
// the tone colours a cell (vb = verb part, ka = linking word, akk / dat = den / dem form).
export type Tone = "vb" | "ka" | "akk" | "dat" | "nom" | null;
export interface Row { cells: [text: string, tone?: Tone][]; bracket?: boolean; note?: string }
export interface SlotDiagram { kind: "slots"; head?: string[]; rows: Row[]; caption: string }
export interface SpecialDiagram { kind: "roles" | "time" | "powers" | "elect" | "speech"; caption: string }
export type Diagram = SlotDiagram | SpecialDiagram;

export const DIAGRAMS: Record<string, Diagram> = {
  v2: { kind: "slots", head: ["slot 1", "slot 2", "rest"], caption: "Whatever comes first, the verb is second.",
    rows: [
      { cells: [["Ich"], ["komme", "vb"], ["aus {country}."]] },
      { cells: [["Ich"], ["wohne", "vb"], ["in {city}."]] },
      { cells: [["Heute"], ["lerne", "vb"], ["ich Deutsch."]] },
    ] },
  question: { kind: "slots", caption: "A question word keeps the verb second. A yes/no question puts the verb first.",
    rows: [
      { cells: [["Wo"], ["wohnen", "vb"], ["Sie?"]], note: "W-question" },
      { cells: [["Wohnen", "vb"], ["Sie"], ["in {city}?"]], note: "yes / no" },
    ] },
  swap: { kind: "slots", head: ["slot 1", "slot 2", "rest"], caption: "The time word moves to the front, the verb stays put, so ich moves behind it.",
    rows: [
      { cells: [["Ich"], ["arbeite", "vb"], ["heute."]] },
      { cells: [["Heute"], ["arbeite", "vb"], ["ich."]] },
    ] },
  bracket: { kind: "slots", caption: "Two verb parts hold the sentence like a bracket: one in slot 2, one at the very end.",
    rows: [
      { cells: [["Ich"], ["muss", "vb"], ["morgen zum Amt"], ["gehen.", "vb"]], bracket: true },
      { cells: [["Ich"], ["möchte", "vb"], ["einen Termin"], ["machen.", "vb"]], bracket: true },
    ] },
  past: { kind: "slots", caption: "The past uses the same bracket: haben or sein in slot 2, the ge-form at the end.",
    rows: [
      { cells: [["Ich"], ["habe", "vb"], ["Deutsch"], ["gelernt.", "vb"]], bracket: true },
      { cells: [["Ich"], ["bin", "vb"], ["nach {city}"], ["gekommen.", "vb"]], bracket: true },
    ] },
  split: { kind: "slots", caption: "an·rufen: the front part breaks off and closes the bracket.",
    rows: [
      { cells: [["an", "vb"], ["rufen", "vb"]], note: "one word in the dictionary" },
      { cells: [["Ich"], ["rufe", "vb"], ["Sie morgen"], ["an.", "vb"]], bracket: true },
    ] },
  weil: { kind: "slots", caption: "After weil, dass, obwohl the verb leaves slot 2 and goes to the end.",
    rows: [
      { cells: [["Ich"], ["lebe", "vb"], ["hier."]], note: "normal" },
      { cells: [["…, weil", "ka"], ["ich"], ["hier"], ["lebe.", "vb"]], note: "after weil" },
    ] },
  connector: { kind: "slots", head: ["slot 1", "slot 2", "rest"], caption: "deshalb, trotzdem, außerdem fill slot 1, so the verb comes straight after them.",
    rows: [
      { cells: [["Deshalb", "ka"], ["bleibe", "vb"], ["ich zu Hause."]] },
      { cells: [["Trotzdem", "ka"], ["versuche", "vb"], ["ich es."]] },
    ] },
  roles: { kind: "roles", caption: "Three roles, three forms of “the”: who does it, what it is done to, who receives it." },
  time: { kind: "time", caption: "um for the clock, am for a day or date, im for a month or season." },
  powers: { kind: "powers", caption: "Three powers that keep one another in check, so nobody holds all of it." },
  elect: { kind: "elect", caption: "The people elect parliament; parliament elects the chancellor." },
  speech: { kind: "speech", caption: "The line runs between attacking an idea and attacking people." },
};

/** Which idea of which lesson gets which diagram: [lesson index, idea index] -> key. */
export const IDEA_PIC: Record<string, string> = {
  "0-0": "v2", "1-1": "question", "2-0": "swap", "3-0": "bracket", "4-0": "past", "5-0": "split",
  "6-0": "roles", "8-0": "weil", "9-0": "time", "11-0": "connector", "14-0": "elect", "16-0": "powers", "17-1": "speech",
};
