// The little words that say where, where to, with whom and since when.
// Each has a picture kind (drawn in PrepPic), the form that follows it, and a spoken example.
// "den" = the target form, "dem" = the with / at form. See lessons 7 and 8.
export interface Prep { w: string; en: string; pic: string; ex: string; exEn: string; pic2?: string; ex2?: string; ex2En?: string }

/** A place (dem) or a destination (den): the same word, two pictures. */
export const PLACE: Prep[] = [
  { w: "in", en: "in / into", pic: "in", ex: "Ich bin im Büro.", exEn: "I am in the office.", pic2: "in_to", ex2: "Ich gehe ins Büro.", ex2En: "I go into the office." },
  { w: "an", en: "at, touching / up to", pic: "an", ex: "Das Bild hängt an der Wand.", exEn: "The picture hangs on the wall.", pic2: "an_to", ex2: "Ich gehe an die Tür.", ex2En: "I go to the door." },
  { w: "auf", en: "on top of / onto", pic: "auf", ex: "Der Pass liegt auf dem Tisch.", exEn: "The passport is on the table.", pic2: "auf_to", ex2: "Ich lege den Pass auf den Tisch.", ex2En: "I put the passport on the table." },
  { w: "über", en: "above / across", pic: "ueber", ex: "Die Lampe hängt über dem Tisch.", exEn: "The lamp hangs above the table.", pic2: "ueber_to", ex2: "Ich gehe über die Straße.", ex2En: "I walk across the street." },
  { w: "unter", en: "under", pic: "unter", ex: "Die Tasche steht unter dem Tisch.", exEn: "The bag is under the table.", pic2: "unter_to", ex2: "Ich stelle die Tasche unter den Tisch.", ex2En: "I put the bag under the table." },
  { w: "vor", en: "in front of", pic: "vor", ex: "Ich warte vor dem Amt.", exEn: "I am waiting in front of the office.", pic2: "vor_to", ex2: "Ich stelle mich vor die Tür.", ex2En: "I go and stand in front of the door." },
  { w: "hinter", en: "behind", pic: "hinter", ex: "Der Hof ist hinter dem Haus.", exEn: "The courtyard is behind the house.", pic2: "hinter_to", ex2: "Ich gehe hinter das Haus.", ex2En: "I go behind the house." },
  { w: "neben", en: "next to", pic: "neben", ex: "Die Apotheke ist neben dem Supermarkt.", exEn: "The pharmacy is next to the supermarket.", pic2: "neben_to", ex2: "Ich setze mich neben den Kollegen.", ex2En: "I sit down next to my colleague." },
  { w: "zwischen", en: "between", pic: "zwischen", ex: "Die Bank ist zwischen dem Bäcker und der Post.", exEn: "The bank is between the bakery and the post office.", pic2: "zwischen_to", ex2: "Ich stelle den Stuhl zwischen die Tische.", ex2En: "I put the chair between the tables." },
];

/** Always followed by the dem-form. */
export const ALWAYS_DEM: Prep[] = [
  { w: "aus", en: "out of, from (origin)", pic: "aus", ex: "Ich komme aus dem Büro.", exEn: "I am coming out of the office." },
  { w: "bei", en: "at someone's place, near", pic: "bei", ex: "Ich bin beim Arzt.", exEn: "I am at the doctor's." },
  { w: "mit", en: "with, by (transport)", pic: "mit", ex: "Ich fahre mit dem Bus.", exEn: "I go by bus." },
  { w: "nach", en: "to (cities, countries), after", pic: "nach", ex: "Ich fahre nach Hamburg.", exEn: "I am going to Hamburg." },
  { w: "seit", en: "since, for (still going on)", pic: "seit", ex: "Ich lerne seit einem Jahr Deutsch.", exEn: "I have been learning German for a year." },
  { w: "von", en: "from, of", pic: "von", ex: "Ich komme vom Arzt.", exEn: "I am coming from the doctor's." },
  { w: "zu", en: "to (people, buildings)", pic: "zu", ex: "Ich gehe zum Amt.", exEn: "I am going to the office." },
  { w: "gegenüber", en: "opposite", pic: "gegenueber", ex: "Das Amt ist gegenüber dem Bahnhof.", exEn: "The office is opposite the station." },
];

/** Always followed by the den-form. */
export const ALWAYS_DEN: Prep[] = [
  { w: "durch", en: "through", pic: "durch", ex: "Ich gehe durch den Park.", exEn: "I walk through the park." },
  { w: "für", en: "for", pic: "fuer", ex: "Das ist für den Chef.", exEn: "That is for the boss." },
  { w: "gegen", en: "against", pic: "gegen", ex: "Ich bin gegen den Plan.", exEn: "I am against the plan." },
  { w: "ohne", en: "without", pic: "ohne", ex: "Ich komme ohne den Hund.", exEn: "I am coming without the dog." },
  { w: "um", en: "around, at (clock time)", pic: "um", ex: "Wir gehen um den See.", exEn: "We walk around the lake." },
  { w: "bis", en: "until, as far as", pic: "bis", ex: "Ich bleibe bis nächsten Montag.", exEn: "I am staying until next Monday." },
];

export const PREP_GROUPS: { title: string; note: string; items: Prep[] }[] = [
  { title: "Place words: two pictures each", note: "Standing still at a place takes dem (green). Moving to it takes den (red). Ask yourself: is something travelling?", items: PLACE },
  { title: "Always dem", note: "No decision needed: after these, der and das become dem, die becomes der.", items: ALWAYS_DEM },
  { title: "Always den", note: "No decision needed: after these, der becomes den; die and das stay.", items: ALWAYS_DEN },
];
export const PREP_BY_WORD: Record<string, Prep> = Object.fromEntries([...PLACE, ...ALWAYS_DEM, ...ALWAYS_DEN].map((p) => [p.w, p]));
