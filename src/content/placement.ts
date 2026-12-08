// Placement items in five tiers. Each tier matches a block of lessons:
// 0 = first sentences, 1 = word order / modals / past, 2 = separable verbs / cases / weil,
// 3 = connectors and fixed verb chunks, 4 = civic vocabulary at B1.
export interface PlacementItem {
  tier: number;
  q: string; // instruction
  de?: string; // German text shown and spoken, when the task is about understanding it
  opts: string[];
  a: number; // index of the correct option
}

const M = "What does this mean?";
const C = "Which sentence is correct German?";

export const PLACEMENT: PlacementItem[] = [
  // tier 0
  { tier: 0, q: M, de: "Ich komme aus Kanada.", opts: ["I come from Canada.", "I am going to Canada.", "I like Canada."], a: 0 },
  { tier: 0, q: M, de: "Ich wohne in Berlin.", opts: ["I work in Berlin.", "I live in Berlin.", "I was in Berlin."], a: 1 },
  { tier: 0, q: M, de: "Wie heißen Sie?", opts: ["How are you?", "Where do you live?", "What is your name?"], a: 2 },
  { tier: 0, q: C, opts: ["Ich bin Sam.", "Ich bist Sam.", "Ich ist Sam."], a: 0 },
  { tier: 0, q: M, de: "Ich verstehe das nicht.", opts: ["I don't want that.", "I don't understand that.", "I don't have that."], a: 1 },
  { tier: 0, q: C, opts: ["Sie hat ein Kind.", "Sie haben ein Kind hat.", "Sie hast ein Kind."], a: 0 },
  { tier: 0, q: M, de: "Sprechen Sie Englisch?", opts: ["Are you English?", "Do you speak English?", "Do you learn English?"], a: 1 },
  // tier 1
  { tier: 1, q: C, opts: ["Heute ich arbeite zu Hause.", "Heute arbeite ich zu Hause.", "Heute zu Hause ich arbeite."], a: 1 },
  { tier: 1, q: C, opts: ["Ich muss morgen arbeiten.", "Ich muss arbeiten morgen.", "Ich morgen muss arbeiten."], a: 0 },
  { tier: 1, q: M, de: "Ich habe gestern lange gearbeitet.", opts: ["I will work late tomorrow.", "I worked for a long time yesterday.", "I have a long job."], a: 1 },
  { tier: 1, q: C, opts: ["Ich habe nach Berlin gekommen.", "Ich bin nach Berlin gekommen.", "Ich bin nach Berlin kommen."], a: 1 },
  { tier: 1, q: M, de: "Könnten Sie das bitte wiederholen?", opts: ["Could you repeat that, please?", "Could you write that down, please?", "Can you come back, please?"], a: 0 },
  { tier: 1, q: M, de: "Darf ich hier warten?", opts: ["Do I have to wait here?", "May I wait here?", "Where can I wait?"], a: 1 },
  { tier: 1, q: C, opts: ["Ich möchte machen einen Termin.", "Ich möchte einen Termin machen.", "Ich einen Termin möchte machen."], a: 1 },
  // tier 2
  { tier: 2, q: C, opts: ["Ich anrufe Sie morgen.", "Ich rufe Sie morgen an.", "Ich rufe an Sie morgen."], a: 1 },
  { tier: 2, q: C, opts: ["Ich lerne Deutsch, weil ich lebe hier.", "Ich lerne Deutsch, weil ich hier lebe.", "Ich lerne Deutsch, weil lebe ich hier."], a: 1 },
  { tier: 2, q: C, opts: ["Ich habe der Schlüssel vergessen.", "Ich habe dem Schlüssel vergessen.", "Ich habe den Schlüssel vergessen."], a: 2 },
  { tier: 2, q: C, opts: ["Ich fahre mit dem Bus.", "Ich fahre mit den Bus.", "Ich fahre mit der Bus."], a: 0 },
  { tier: 2, q: M, de: "Ich habe leider keinen Termin bekommen.", opts: ["Luckily I got an appointment.", "Unfortunately I didn't get an appointment.", "I forgot my appointment."], a: 1 },
  { tier: 2, q: M, de: "Ich glaube, dass das nicht möglich ist.", opts: ["I believe that is not possible.", "I hope that is possible.", "I know that is not allowed."], a: 0 },
  { tier: 2, q: C, opts: ["Ich bin im Büro.", "Ich bin ins Büro.", "Ich bin in Büro."], a: 0 },
  // tier 3
  { tier: 3, q: C, opts: ["Ich bin krank, deshalb ich bleibe zu Hause.", "Ich bin krank, deshalb bleibe ich zu Hause.", "Ich bin krank, deshalb ich zu Hause bleibe."], a: 1 },
  { tier: 3, q: C, opts: ["Ich warte für den Bus.", "Ich warte auf den Bus.", "Ich warte den Bus."], a: 1 },
  { tier: 3, q: M, de: "Die Wohnung ist zwar klein, aber sehr hell.", opts: ["The flat is small and dark.", "The flat is small, admittedly, but very bright.", "The flat is neither small nor bright."], a: 1 },
  { tier: 3, q: C, opts: ["Obwohl es regnet, ich gehe spazieren.", "Obwohl es regnet, gehe ich spazieren.", "Obwohl regnet es, gehe ich spazieren."], a: 1 },
  { tier: 3, q: M, de: "Das hängt von der Sachbearbeiterin ab.", opts: ["That hangs in the caseworker's office.", "That depends on the caseworker.", "The caseworker is away."], a: 1 },
  { tier: 3, q: M, de: "Ich kümmere mich morgen um die Unterlagen.", opts: ["I will take care of the documents tomorrow.", "I am worried about the documents.", "I will forget the documents tomorrow."], a: 0 },
  { tier: 3, q: C, opts: ["Ich freue mich auf das Wochenende.", "Ich freue mich für das Wochenende.", "Ich freue mir auf das Wochenende."], a: 0 },
  // tier 4
  { tier: 4, q: M, de: "Die Würde des Menschen ist unantastbar.", opts: ["Human dignity is inviolable.", "Human rights are unknown.", "The value of people is unequal."], a: 0 },
  { tier: 4, q: M, de: "Die Gerichte sind unabhängig.", opts: ["The courts are overloaded.", "The courts are independent.", "The dishes are unusual."], a: 1 },
  { tier: 4, q: M, de: "Volksverhetzung ist strafbar.", opts: ["Referendums are possible.", "Incitement to hatred is punishable.", "Public transport is expensive."], a: 1 },
  { tier: 4, q: "What does 'Gewaltenteilung' mean?", opts: ["Domestic violence", "Separation of powers", "Use of force by the police"], a: 1 },
  { tier: 4, q: M, de: "Das Volk kann die Regierung abwählen.", opts: ["The people can vote the government out.", "The people must obey the government.", "The government chooses the people."], a: 0 },
  { tier: 4, q: "What does 'Gleichberechtigung' mean?", opts: ["Equal rights", "Justification", "Legal advice"], a: 0 },
  { tier: 4, q: "What does 'Meinungsfreiheit' mean?", opts: ["Freedom of expression", "Majority opinion", "Free elections"], a: 0 },
  { tier: 4, q: M, de: "Ich bekenne mich zum Grundgesetz.", opts: ["I am familiar with property law.", "I commit to the Basic Law.", "I have read the constitution."], a: 1 },
];
