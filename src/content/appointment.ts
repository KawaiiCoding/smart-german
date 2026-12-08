// The certificate appointment, as learners describe it: documents are checked in the original,
// a short conversation on announced topics follows, then forms are signed and the solemn
// declaration is read aloud. Offices differ; the invitation letter says what applies to you.

/** The topics one applicant was told to prepare (2025), as indexes into QA. */
export const ANNOUNCED_TOPICS = [4, 1, 2, 0]; // historical responsibility, Menschenwürde, Gewaltenteilung, democracy

/** Wording of the solemn declaration in § 16 of the nationality act (Staatsangehörigkeitsgesetz). */
export const DECLARATION = "Ich erkläre feierlich, dass ich das Grundgesetz und die Gesetze der Bundesrepublik Deutschland achten und alles unterlassen werde, was ihr schaden könnte.";
export const DECLARATION_EN = "I solemnly declare that I will respect the Basic Law and the laws of the Federal Republic of Germany and refrain from anything that could harm it.";

export const BRING = [
  ["der Pass", "passport"],
  ["der Aufenthaltstitel", "residence permit (it is handed in at the appointment)"],
  ["das Sprachzertifikat", "language certificate"],
  ["der Test „Leben in Deutschland“ / der Einbürgerungstest", "the test certificate"],
  ["die Heiratsurkunde", "marriage certificate, if you are married"],
  ["die Einladung", "the invitation letter, and every original it lists"],
];

export interface Line { cw: string; en: string; reply: string }

/** Before the conversation. */
export const ARRIVAL: Line[] = [
  { cw: "Guten Tag. Nehmen Sie bitte Platz.", en: "Hello. Please take a seat.", reply: "Guten Tag. Vielen Dank." },
  { cw: "Haben Sie die Unterlagen im Original dabei?", en: "Do you have the original documents with you?", reply: "Ja, ich habe alles dabei. Hier, bitte." },
  { cw: "Ihren Pass und Ihren Aufenthaltstitel, bitte.", en: "Your passport and your residence permit, please.", reply: "Hier ist mein Pass, und hier ist mein Aufenthaltstitel." },
  { cw: "Und das Sprachzertifikat und den Test „Leben in Deutschland“?", en: "And the language certificate and the Leben in Deutschland test?", reply: "Hier sind beide." },
  { cw: "Gut. Dann habe ich jetzt ein paar Fragen an Sie.", en: "Good. Then I have a few questions for you now.", reply: "Gern." },
];

/** After the conversation. */
export const CLOSING: Line[] = [
  { cw: "Vielen Dank. Bitte lesen Sie die Loyalitätserklärung und unterschreiben Sie hier.", en: "Thank you. Please read the declaration of loyalty and sign here.", reply: "Gern. Wo genau soll ich unterschreiben?" },
  { cw: "Lesen Sie jetzt bitte die feierliche Erklärung laut vor.", en: "Now please read the solemn declaration aloud.", reply: DECLARATION },
  { cw: "Ich gratuliere Ihnen. Hier ist Ihre Einbürgerungsurkunde.", en: "Congratulations. Here is your naturalization certificate.", reply: "Vielen Dank. Das bedeutet mir sehr viel." },
  { cw: "Ihren Aufenthaltstitel behalte ich hier. Sie brauchen ihn nicht mehr.", en: "I am keeping your residence permit. You no longer need it.", reply: "In Ordnung. Wie beantrage ich jetzt den Personalausweis?" },
];
