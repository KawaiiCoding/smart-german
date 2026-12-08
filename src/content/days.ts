// The 30 lessons. Every lesson has the same shape so every session runs in the same order.
export type Pair = [de: string, en: string];

export interface Idea {
  h: string; // headline
  html: string; // short explanation (trusted, written here)
  ex: Pair[]; // spoken examples
}

export type Extra =
  | { k: "lego" }
  | { k: "tarzan" }
  | { k: "speed"; n: number } // preposition & case speed-decider
  | { k: "card"; q: number } // study one interview question card
  | { k: "sim"; n: number; only?: number[]; mode?: "all" | "main" | "probe" }
  | { k: "talk"; topics: number[] } // steered conversation with interruptions
  | { k: "appointment" }
  | { k: "preps" } // the little place words with their pictures
  | { k: "loyalty"; points: number[] }; // the declaration you sign, line by line // the whole appointment, start to finish

export interface Lesson {
  t: string; // title
  g: string; // goal, in plain English
  learn: Idea[];
  s: Pair[]; // sentences for listen / build / speak
  mono: { prompt: string; secs: number; starters: string[] };
  x?: Extra[];
}

export const WEEKS = [
  "Week 1 · Foundations",
  "Week 2 · Everyday life",
  "Week 3 · The civic questions",
  "Week 4 · Interview rehearsal",
];
export const weekOf = (i: number) => (i < 7 ? 0 : i < 14 ? 1 : i < 21 ? 2 : 3);

const civicExtras = (q: number): Extra[] => [{ k: "card", q }, { k: "sim", only: [q], n: 4 }, { k: "talk", topics: [q] }];

export const LESSONS: Lesson[] = [
  // ---------------- WEEK 1 ----------------
  {
    t: "Ich bin …",
    g: "Introduce yourself in six true sentences.",
    learn: [
      { h: "The one rule", html: "German sentences are built around one fixed point: <b>the verb sits in slot 2</b>. Slot 1 is usually the person. Learn these verbs with <i>ich</i> and you can already introduce yourself.",
        ex: [["Ich bin {name}.", "I am {name}."], ["Ich komme aus {country}.", "I come from {countryEn}."], ["Ich wohne in {city}.", "I live in {city}."]] },
      { h: "sein and haben", html: "The two most used verbs are irregular. Say them until they are automatic: <b>ich bin · Sie sind · er/sie ist · wir sind</b> and <b>ich habe · Sie haben · er/sie hat · wir haben</b>. Use <i>Sie</i> (formal you) with officials and strangers. In the first weeks some sentences contain forms that are explained later (<i>seit {yearsDe}</i>, <i>mit dem Bus</i>); learn those as whole chunks for now.",
        ex: [["Ich bin seit {yearsDe} hier.", "I have been here for {yearsEn}."], ["Ich habe eine Wohnung in {city}.", "I have a flat in {city}."], ["Sind Sie Frau Schmidt?", "Are you Ms Schmidt?"]] },
    ],
    s: [
      ["Ich heiße {name}.", "My name is {name}."],
      ["Ich komme aus {country}.", "I come from {countryEn}."],
      ["Ich wohne in {city}.", "I live in {city}."],
      ["Ich bin seit {yearsDe} hier.", "I have been here for {yearsEn}."],
      ["Ich spreche ein bisschen Deutsch.", "I speak a little German."],
      ["Ich lerne jetzt Deutsch.", "I am learning German now."],
      ["Ich habe eine Wohnung in {city}.", "I have a flat in {city}."],
      ["Ich verstehe das nicht.", "I don't understand that."],
    ],
    mono: { prompt: "Introduce yourself with your own facts: name, origin, where you live, how long, languages.", secs: 45, starters: ["Ich heiße …", "Ich komme aus …", "Ich wohne in …", "Ich bin seit … hier."] },
  },
  {
    t: "Fragen und Antworten",
    g: "Ask and answer basic questions using the formal Sie.",
    learn: [
      { h: "Verb endings", html: "Cut -en off the verb (arbeit-en) and add: <b>ich -e · du -st · er/sie -t · wir/Sie -en</b>. <i>arbeiten</i>: ich arbeite, Sie arbeiten, er arbeitet. With <i>Sie</i> the verb keeps the form you learned it in (arbeiten), so the formal you is the easy one.",
        ex: [["Ich arbeite in {city}.", "I work in {city}."], ["Sie arbeiten viel.", "You work a lot."], ["Er arbeitet bei Siemens.", "He works at Siemens."]] },
      { h: "Two kinds of questions", html: "<b>W-question:</b> question word in slot 1, verb still in slot 2. <b>Yes/no question:</b> the verb jumps to slot 1.",
        ex: [["Wo wohnen Sie?", "Where do you live?"], ["Was machen Sie beruflich?", "What do you do for a living?"], ["Sprechen Sie Englisch?", "Do you speak English?"]] },
    ],
    s: [
      ["Was machen Sie beruflich?", "What do you do for a living?"],
      ["Ich arbeite als {job}.", "I work as {jobEn}."],
      ["Wo wohnen Sie?", "Where do you live?"],
      ["Wie lange leben Sie schon hier?", "How long have you lived here?"],
      ["Sprechen Sie Englisch?", "Do you speak English?"],
      ["Ich habe eine Frage.", "I have a question."],
      ["Ich brauche Hilfe.", "I need help."],
      ["Woher kommen Sie?", "Where do you come from?"],
    ],
    mono: { prompt: "Ask five questions aloud to an imaginary new colleague, then answer each one yourself.", secs: 60, starters: ["Woher kommen Sie?", "Was machen Sie …?", "Wie lange …?", "Ich arbeite als …"] },
  },
  {
    t: "Das Verb auf Platz zwei",
    g: "Start a sentence with a time or place without breaking it.",
    learn: [
      { h: "Slot 1 is flexible, slot 2 is not", html: "You may start with the time or the place instead of the person. The verb stays in slot 2, so the person moves behind it. This swap is the single most German thing you can do.",
        ex: [["Ich arbeite heute.", "I am working today."], ["Heute arbeite ich.", "Today I am working."], ["Am Wochenende schlafe ich lange.", "At the weekend I sleep late."]] },
      { h: "In the middle: when before where", html: "After the verb, say <b>when</b> before <b>where</b>.",
        ex: [["Ich fahre morgen nach Hamburg.", "I am going to Hamburg tomorrow."], ["Ich bin abends zu Hause.", "I am at home in the evenings."]] },
    ],
    s: [
      ["Heute arbeite ich zu Hause.", "Today I am working at home."],
      ["Morgens trinke ich Kaffee.", "In the morning I drink coffee."],
      ["Am Wochenende treffe ich Freunde.", "At the weekend I meet friends."],
      ["Normalerweise frühstücke ich um sieben.", "Normally I have breakfast at seven."],
      ["Abends koche ich meistens.", "In the evening I mostly cook."],
      ["Dann gehe ich nach Hause.", "Then I go home."],
      ["Jetzt lerne ich Deutsch.", "Now I am learning German."],
      ["Manchmal bin ich sehr müde.", "Sometimes I am very tired."],
    ],
    mono: { prompt: "Describe a normal day. Start every sentence with a time word.", secs: 60, starters: ["Morgens …", "Dann …", "Mittags …", "Abends …"] },
  },
  {
    t: "Müssen, können, möchten",
    g: "Say what you must, can and want to do.",
    learn: [
      { h: "Two verbs: one in slot 2, one at the end", html: "Words like muss, kann, will, möchte, darf, soll take slot 2. The action verb goes to the <b>very end</b>, unchanged. Everything else sits between the two.",
        ex: [["Ich muss morgen zum Bürgeramt gehen.", "I have to go to the citizens' office tomorrow."], ["Ich kann gut kochen.", "I can cook well."], ["Ich möchte einen Termin machen.", "I would like to make an appointment."]] },
      { h: "Forms worth knowing", html: "<b>ich muss · kann · will · möchte · darf · soll</b>. With <i>Sie</i> and <i>wir</i>: müssen, können, wollen, möchten, dürfen, sollen. <i>Könnten Sie …?</i> is the polite request.",
        ex: [["Können Sie mir helfen?", "Can you help me?"], ["Könnten Sie das bitte wiederholen?", "Could you repeat that, please?"], ["Hier darf man nicht rauchen.", "You are not allowed to smoke here."]] },
    ],
    s: [
      ["Ich muss heute arbeiten.", "I have to work today."],
      ["Ich möchte einen Termin machen.", "I would like to make an appointment."],
      ["Können Sie mir bitte helfen?", "Can you help me, please?"],
      ["Könnten Sie das bitte wiederholen?", "Could you repeat that, please?"],
      ["Ich kann das Formular nicht finden.", "I can't find the form."],
      ["Ich will in Deutschland bleiben.", "I want to stay in Germany."],
      ["Muss ich die Unterlagen mitbringen?", "Do I have to bring the documents?"],
      ["Darf ich hier warten?", "May I wait here?"],
    ],
    mono: { prompt: "Three things you must do this week, three you would like to do, three you can do well.", secs: 60, starters: ["Ich muss …", "Ich möchte …", "Ich kann gut …"] },
  },
  {
    t: "Gestern: über die Vergangenheit sprechen",
    g: "Talk about the past and tell how you came to Germany.",
    learn: [
      { h: "Past = haben + ge-word at the end", html: "For the past, spoken German uses two parts, the same shape as yesterday: <b>haben</b> in slot 2 and the ge-form of the verb (ge-…-t or ge-…-en) at the end. (Grammar books call this the Perfekt.) No <i>ge-</i> for verbs ending in -ieren (studiert) or starting with be-, ver-, er-, ent- (bekommen, verstanden).",
        ex: [["Ich habe in {country} studiert.", "I studied in {countryEn}."], ["Ich habe Deutsch gelernt.", "I learned German."], ["Was haben Sie gestern gemacht?", "What did you do yesterday?"]] },
      { h: "Movement and change take sein", html: "Verbs of going somewhere or changing state use <b>sein</b>: gegangen, gefahren, gekommen, geworden. Two exceptions join them: <i>bleiben</i> and <i>sein</i> itself (geblieben, gewesen). For <i>sein</i> and <i>haben</i> themselves, just say <b>ich war</b> and <b>ich hatte</b>.",
        ex: [["Ich bin {year} nach {city} gekommen.", "I came to {city} in {year}."], ["Ich bin zu Hause geblieben.", "I stayed at home."], ["Ich war gestern krank.", "I was ill yesterday."]] },
    ],
    s: [
      ["Ich bin {year} nach Deutschland gekommen.", "I came to Germany in {year}."],
      ["Ich habe einen Sprachkurs gemacht.", "I took a language course."],
      ["Ich habe in {city} Arbeit gefunden.", "I found work in {city}."],
      ["Gestern habe ich lange gearbeitet.", "Yesterday I worked for a long time."],
      ["Ich bin mit dem Bus gefahren.", "I went by bus."],
      ["Ich habe das nicht verstanden.", "I didn't understand that."],
      ["Am Wochenende war ich zu Hause.", "At the weekend I was at home."],
      ["Haben Sie den Brief bekommen?", "Did you get the letter?"],
    ],
    mono: { prompt: "Tell your story: when you came, what you did first, what has happened since.", secs: 60, starters: ["Ich bin … gekommen.", "Zuerst habe ich …", "Dann habe ich …", "Jetzt arbeite ich …"] },
  },
  {
    t: "Anrufen, ausfüllen, Nein sagen",
    g: "Use verbs that split, and say no correctly.",
    learn: [
      { h: "Verbs that split", html: "Many verbs have a front part (an-, auf-, aus-, ein-, mit-, ab-). In a simple sentence that front part breaks off and goes to the end. After muss / kann / möchte the verb stays whole at the end; in the past, <i>ge</i> goes in the middle (an-ge-rufen).",
        ex: [["Ich rufe Sie morgen an.", "I will call you tomorrow."], ["Ich muss das Formular ausfüllen.", "I have to fill in the form."], ["Ich habe Sie angerufen.", "I called you."]] },
      { h: "nicht and kein", html: "Use <b>kein</b> in front of a thing, where English says <i>no</i> or <i>not a</i>. Use <b>nicht</b> for everything else; it usually stands late in the sentence.",
        ex: [["Ich habe keine Zeit.", "I have no time."], ["Ich habe keinen Termin.", "I don't have an appointment."], ["Das funktioniert nicht.", "That doesn't work."]] },
    ],
    s: [
      ["Ich rufe Sie morgen an.", "I will call you tomorrow."],
      ["Ich fülle das Formular aus.", "I am filling in the form."],
      ["Ich hole das Paket morgen ab.", "I will pick up the parcel tomorrow."],
      ["Wann fängt der Kurs an?", "When does the course start?"],
      ["Ich habe leider keine Zeit.", "Unfortunately I have no time."],
      ["Ich habe keinen Termin.", "I don't have an appointment."],
      ["Die Webseite funktioniert nicht.", "The website doesn't work."],
      ["Bringen Sie bitte Ihren Pass mit.", "Please bring your passport."],
    ],
    mono: { prompt: "Leave a voicemail: who you are, what your question is, when you will call again.", secs: 45, starters: ["Guten Tag, hier ist …", "Ich habe eine Frage zu …", "Ich rufe morgen noch einmal an."] },
  },
  {
    t: "Der, den, einen",
    g: "Handle der / die / das and the one change that matters most. Week 1 checkpoint.",
    learn: [
      { h: "Who does it, and what gets it", html: "English marks roles with word forms: <b>he</b> sees <b>him</b>, never <i>him sees he</i>. German does the same, but on the word for <i>the</i>. Every noun is <b>der</b>, <b>die</b> or <b>das</b>. The <b>doer</b> keeps its form. The <b>target</b> of the action, the thing you have, see, need or want, changes for masculine nouns only: <b>der becomes den</b>, <b>ein becomes einen</b>, and likewise kein → keinen, mein → meinen. Die and das stay the same. (Grammar books call the target form <i>Akkusativ</i>; you do not need the term.)",
        ex: [["Der Termin ist morgen.", "The appointment is tomorrow. (doer)"], ["Ich habe den Termin vergessen.", "I forgot the appointment. (target)"], ["Ich brauche einen Stuhl.", "I need a chair. (target)"]] },
      { h: "Do not let articles stop you", html: "A wrong article never blocks understanding. Guess and keep talking. Useful odds: words ending in -ung, -heit, -keit, -ion are <i>die</i>; most words ending in -e are <i>die</i>; -chen is <i>das</i>.",
        ex: [["Ich suche eine Wohnung.", "I am looking for a flat."], ["Ich habe das Formular.", "I have the form."], ["Ich kenne den Vermieter nicht.", "I don't know the landlord."]] },
    ],
    s: [
      ["Ich suche eine neue Wohnung.", "I am looking for a new flat."],
      ["Ich brauche einen Termin.", "I need an appointment."],
      ["Ich habe den Schlüssel vergessen.", "I forgot the key."],
      ["Die Miete ist sehr teuer.", "The rent is very expensive."],
      ["Ich möchte den Vertrag kündigen.", "I would like to cancel the contract."],
      ["Haben Sie einen Ausweis?", "Do you have an ID?"],
      ["Die Heizung ist kaputt.", "The heating is broken."],
      ["Ich bezahle die Rechnung morgen.", "I will pay the bill tomorrow."],
    ],
    mono: { prompt: "Week 1 checkpoint. Talk about yourself for 90 seconds: who you are, your past, your flat, this week. Record it on your phone and keep the recording.", secs: 90, starters: ["Ich heiße …", "Ich bin … gekommen.", "Ich wohne in …", "Diese Woche muss ich …"] },
  },
  // ---------------- WEEK 2 ----------------
  {
    t: "Mit dem, bei der, zum",
    g: "Say where you are, where you are going and who you are with.",
    learn: [
      { h: "With whom, at whose place, from where: the dem-form", html: "A third role: the person or thing you are <b>with</b>, <b>at</b> or coming <b>from</b>, and whoever <b>receives</b> something. English shows it only in pronouns: with <b>him</b>, from <b>her</b>. German shows it on <i>the</i>. After <b>mit, bei, zu, von, aus, nach, seit</b>: <b>der and das become dem, die becomes der</b>; the same endings go on ein, mein, kein (einem / einer, meinem / meiner). Plural: die becomes den and the noun adds -n (seit {yearsDe}). Fused forms are standard: zu dem = <b>zum</b>, zu der = <b>zur</b>, bei dem = <b>beim</b>, von dem = <b>vom</b>. (Grammar books call this form <i>Dativ</i>.)",
        ex: [["Ich fahre mit dem Bus.", "I go by bus."], ["Ich bin beim Arzt.", "I am at the doctor's."], ["Ich gehe zur Arbeit.", "I am going to work."]] },
      { h: "At a place, or heading there?", html: "With <i>in, an, auf</i> and a real place, German asks one question: are you <b>at</b> it, or <b>heading to</b> it? <b>At a place</b> takes the dem-form (in dem = <b>im</b>). <b>Heading there</b> takes the target form (in das = <b>ins</b>). This test is for places only; fixed chunks such as <i>warten auf</i> keep their own form.",
        ex: [["Ich bin im Büro.", "I am in the office. (at a place)"], ["Ich gehe ins Büro.", "I am going to the office. (heading there)"], ["Ich wohne in der Nähe.", "I live nearby. (at a place)"]] },
    ],
    s: [
      ["Ich fahre mit der U-Bahn zur Arbeit.", "I take the underground to work."],
      ["Ich wohne bei meiner Schwester.", "I live at my sister's."],
      ["Ich habe einen Termin beim Arzt.", "I have an appointment at the doctor's."],
      ["Die Apotheke ist neben dem Supermarkt.", "The pharmacy is next to the supermarket."],
      ["Ich komme gerade von der Arbeit.", "I am just coming from work."],
      ["Am Samstag gehe ich zum Markt.", "On Saturday I go to the market."],
      ["Ich spreche mit meinem Chef.", "I am talking to my boss."],
      ["Ich bin seit einem Jahr in der Firma.", "I have been at the company for a year."],
    ],
    mono: { prompt: "Describe your way to work and where things are in your neighbourhood.", secs: 60, starters: ["Ich fahre mit …", "Ich gehe zum / zur …", "… ist neben …", "In der Nähe gibt es …"] },
    x: [{ k: "preps" }],
  },
  {
    t: "Weil und dass",
    g: "Give reasons and opinions. This is the structure every interview answer needs.",
    learn: [
      { h: "Reasons: weil sends the verb to the end", html: "After <b>weil</b> (because) the verb goes to the very end of that part of the sentence. You will need this more than anything else in the interview, because every answer needs a reason.",
        ex: [["Ich lerne Deutsch, weil ich hier lebe.", "I am learning German because I live here."], ["Ich bleibe zu Hause, weil ich krank bin.", "I am staying at home because I am ill."], ["Ich bin müde, weil ich viel gearbeitet habe.", "I am tired because I worked a lot."]] },
      { h: "Opinions: dass does the same", html: "<b>dass</b> (that) works exactly like weil. <i>Ich finde, dass …</i> and <i>Ich glaube, dass …</i> turn any statement into an opinion. If the sentence collapses halfway, stop and use two short sentences instead.",
        ex: [["Ich finde, dass {city} interessant ist.", "I think that {city} is interesting."], ["Ich glaube, dass das richtig ist.", "I believe that is right."], ["Ich hoffe, dass es klappt.", "I hope it works out."]] },
    ],
    s: [
      ["Ich lerne Deutsch, weil ich hier lebe.", "I am learning German because I live here."],
      ["Ich bin müde, weil ich viel arbeite.", "I am tired because I work a lot."],
      ["Ich finde, dass {city} interessant ist.", "I think that {city} is interesting."],
      ["Ich glaube, dass das richtig ist.", "I believe that is right."],
      ["Ich bin froh, dass ich hier bin.", "I am glad that I am here."],
      ["Ich komme nicht, weil ich krank bin.", "I am not coming because I am ill."],
      ["Ich hoffe, dass Sie mich verstehen.", "I hope that you understand me."],
      ["Ich weiß nicht, ob das möglich ist.", "I don't know whether that is possible."],
    ],
    mono: { prompt: "Three things you like about {city} and three you do not, each with a reason.", secs: 75, starters: ["Ich mag …, weil …", "Ich finde, dass …", "Mir gefällt nicht, dass …"] },
    x: [{ k: "lego" }],
  },
  {
    t: "Termine",
    g: "Book, confirm and move an appointment, with dates and times.",
    learn: [
      { h: "Time expressions", html: "<b>um</b> + clock time, <b>am</b> + day or date, <b>im</b> + month or season. Dates are said as ordinal numbers: am dritten Mai, am zwanzigsten Juni.",
        ex: [["Um zehn Uhr.", "At ten o'clock."], ["Am Montag um halb neun.", "On Monday at half past eight."], ["Im Januar habe ich Urlaub.", "In January I am on holiday."]] },
      { h: "The appointment script", html: "Three moves cover almost every call: ask for a slot, confirm it, change it. Careful: <i>halb neun</i> means 8:30, half <i>to</i> nine.",
        ex: [["Ich möchte einen Termin vereinbaren.", "I would like to arrange an appointment."], ["Haben Sie nächste Woche etwas frei?", "Do you have anything free next week?"], ["Ich muss den Termin leider absagen.", "Unfortunately I have to cancel the appointment."]] },
    ],
    s: [
      ["Ich möchte einen Termin vereinbaren.", "I would like to arrange an appointment."],
      ["Haben Sie nächste Woche etwas frei?", "Do you have anything free next week?"],
      ["Ich habe am Montag einen Termin.", "I have an appointment on Monday."],
      ["Der Termin ist um halb neun.", "The appointment is at half past eight."],
      ["Ich muss den Termin leider absagen.", "Unfortunately I have to cancel the appointment."],
      ["Können wir den Termin verschieben?", "Can we postpone the appointment?"],
      ["Wie lange dauert das ungefähr?", "Roughly how long does it take?"],
      ["Ich komme pünktlich um zehn Uhr.", "I will come on time at ten o'clock."],
    ],
    mono: { prompt: "Phone call: book an appointment at the Bürgeramt, then call back and move it.", secs: 60, starters: ["Guten Tag, ich möchte …", "Geht es auch am …?", "Vielen Dank, bis dann."] },
    x: [{ k: "lego" }],
  },
  {
    t: "Beim Arzt",
    g: "Explain what is wrong, since when, and what you need.",
    learn: [
      { h: "Saying what is wrong", html: "Two patterns cover it: <b>Ich habe …schmerzen</b> and <b>Mein / Meine … tut weh</b> (several: <i>Meine Füße tun weh</i>). For how long, use <b>seit</b> with the normal now-form of the verb, where English says <i>have had</i>.",
        ex: [["Ich habe Kopfschmerzen.", "I have a headache."], ["Mein Rücken tut weh.", "My back hurts."], ["Ich habe seit drei Tagen Fieber.", "I have had a fever for three days."]] },
      { h: "Asking for what you need", html: "Use <i>Ich brauche …</i> for the essentials and <i>Wie oft soll ich …?</i> for instructions.",
        ex: [["Ich brauche eine Krankschreibung.", "I need a sick note."], ["Wie oft soll ich die Tabletten nehmen?", "How often should I take the pills?"], ["Ich bin gegen Penicillin allergisch.", "I am allergic to penicillin."]] },
    ],
    s: [
      ["Ich habe seit gestern Kopfschmerzen.", "I have had a headache since yesterday."],
      ["Mein Hals tut weh.", "My throat hurts."],
      ["Ich habe Fieber und Husten.", "I have a fever and a cough."],
      ["Ich brauche eine Krankschreibung.", "I need a sick note."],
      ["Ich fühle mich nicht gut.", "I don't feel well."],
      ["Wie oft soll ich das Medikament nehmen?", "How often should I take the medication?"],
      ["Ich habe meine Versichertenkarte dabei.", "I have my insurance card with me."],
      ["Muss ich noch einmal kommen?", "Do I have to come again?"],
    ],
    mono: { prompt: "Explain to a doctor what is wrong, since when, and what you need.", secs: 60, starters: ["Ich habe seit …", "… tut weh.", "Ich brauche …", "Muss ich …?"] },
  },
  {
    t: "Bei der Arbeit",
    g: "Link sentences with connectors so you sound like an adult with opinions.",
    learn: [
      { h: "Connectors that take slot 1", html: "<b>deshalb</b> (that's why), <b>trotzdem</b> (nevertheless), <b>außerdem</b> (besides) and <b>allerdings</b> (however) each fill slot 1, so the verb comes straight after them. They turn two short sentences into one thought.",
        ex: [["Ich habe viel Arbeit, deshalb komme ich später.", "I have a lot of work, so I will come later."], ["Es ist schwierig. Trotzdem versuche ich es.", "It is difficult. Nevertheless I will try."], ["Außerdem habe ich morgen einen Termin.", "Besides, I have an appointment tomorrow."]] },
      { h: "Giving an opinion politely", html: "<b>Meiner Meinung nach</b> also takes slot 1. <b>Einerseits … andererseits</b> shows two sides, which is exactly what an interviewer wants to hear.",
        ex: [["Meiner Meinung nach ist das eine gute Idee.", "In my opinion that is a good idea."], ["Da bin ich anderer Meinung.", "I see that differently."], ["Einerseits ist es teuer, andererseits ist es wichtig.", "On the one hand it is expensive, on the other it is important."]] },
    ],
    s: [
      ["Das schaffe ich leider nicht bis Freitag.", "Unfortunately I won't manage that by Friday."],
      ["Ich habe viel Arbeit, deshalb komme ich später.", "I have a lot of work, so I will come later."],
      ["Meiner Meinung nach ist das eine gute Idee.", "In my opinion that is a good idea."],
      ["Trotzdem möchte ich es versuchen.", "Nevertheless I would like to try it."],
      ["Können wir das kurz besprechen?", "Can we discuss this briefly?"],
      ["Ich habe einen Vorschlag.", "I have a suggestion."],
      ["Außerdem brauche ich mehr Zeit.", "Besides, I need more time."],
      ["Ich bin nächste Woche im Urlaub.", "I am on holiday next week."],
    ],
    mono: { prompt: "Describe your job: what you do, what is good, what is difficult. Use deshalb, trotzdem and außerdem once each.", secs: 75, starters: ["Ich arbeite als …", "Meiner Meinung nach …", "…, deshalb …", "Trotzdem …"] },
    x: [{ k: "tarzan" }],
  },
  {
    t: "Nachbarn und Small Talk",
    g: "Chat in the stairwell, make a polite request, and use fixed verb chunks.",
    learn: [
      { h: "Verbs that bring their own little word", html: "Some verbs always come with one fixed little word (auf, um, an). <i>sich</i> means oneself; with ich it becomes mich. Learn each as one block: <b>warten auf</b>, <b>sich kümmern um</b>, <b>sich freuen auf</b>, <b>teilnehmen an</b>, <b>sprechen über</b>. The full list is under <i>Look things up</i>.",
        ex: [["Ich warte auf den Bus.", "I am waiting for the bus."], ["Ich kümmere mich um den Antrag.", "I am taking care of the application."], ["Ich freue mich auf das Wochenende.", "I am looking forward to the weekend."]] },
      { h: "Conceding: zwar … aber, obwohl", html: "<b>zwar … aber</b> admits one thing and then turns. <b>obwohl</b> (although) sends the verb to the end, like weil.",
        ex: [["{city} ist zwar laut, aber ich wohne gern hier.", "{city} is loud, admittedly, but I like living here."], ["Obwohl es regnet, gehe ich spazieren.", "Although it is raining, I am going for a walk."], ["Na, alles gut bei Ihnen?", "So, everything all right with you?"]] },
    ],
    s: [
      ["Schönes Wetter heute, oder?", "Nice weather today, isn't it?"],
      ["Könnten Sie bitte etwas leiser sein?", "Could you please be a bit quieter?"],
      ["Ich warte auf ein Paket.", "I am waiting for a parcel."],
      ["Ich freue mich auf das Wochenende.", "I am looking forward to the weekend."],
      ["Entschuldigung, ich wollte Sie nicht stören.", "Sorry, I didn't want to disturb you."],
      ["Ich kümmere mich um den Müll.", "I will take care of the rubbish."],
      ["Wir feiern am Samstag ein kleines Fest.", "We are having a small party on Saturday."],
      ["Die Nachbarn sind zwar laut, aber nett.", "The neighbours are loud, admittedly, but nice."],
    ],
    mono: { prompt: "Small talk in the stairwell: weather, weekend, one small request. Keep it going for a minute.", secs: 60, starters: ["Na, alles gut?", "Schönes Wetter heute …", "Könnten Sie vielleicht …?", "Schönen Tag noch!"] },
    x: [{ k: "speed", n: 10 }, { k: "tarzan" }],
  },
  {
    t: "Mein Leben hier",
    g: "Halfway checkpoint: combine everything into two minutes about your life here.",
    learn: [
      { h: "Halfway: what you can already do", html: "You have now met the core system: verb in slot 2, two-part verbs, the past, reasons with weil, and linking words. From tomorrow the topics change to politics and history, but the grammar does not. Today you only combine. The interview question <i>Wie sieht Ihr Alltag in {city} aus?</i> is a natural warm-up question, and you can already answer it.",
        ex: [["Ich lebe seit {yearsDe} hier, deshalb ist {city} mein Zuhause.", "I have lived here for {yearsEn}, so {city} is my home."], ["Ich arbeite hier und zahle Steuern.", "I work here and pay taxes."]] },
    ],
    s: [
      ["Ich lebe gern in Deutschland.", "I like living in Germany."],
      ["Hier habe ich Arbeit und Freunde gefunden.", "Here I have found work and friends."],
      ["Die Regeln sind für alle gleich.", "The rules are the same for everyone."],
      ["Ich zahle hier Steuern.", "I pay taxes here."],
      ["Ich möchte mich mehr engagieren.", "I would like to get more involved."],
      ["Sicherheit und Freiheit sind mir wichtig.", "Security and freedom are important to me."],
      ["Ich habe mich gut integriert.", "I have integrated well."],
      ["{city} ist meine Heimat geworden.", "{city} has become my home."],
    ],
    mono: { prompt: "Checkpoint: \"Mein Alltag in {city}\". Two minutes, recorded. Then listen to your day-7 recording and note what changed.", secs: 120, starters: ["Normalerweise …", "Ich arbeite als …", "Am Wochenende …", "An {city} gefällt mir, dass …"] },
    x: [{ k: "card", q: 7 }, { k: "sim", only: [7], n: 3 }],
  },
  // ---------------- WEEK 3 ----------------
  {
    t: "Demokratie und Rechtsstaat",
    g: "Explain the free democratic basic order in three plain points.",
    learn: [
      { h: "The idea in plain English", html: "The <i>freiheitlich-demokratische Grundordnung</i> is the short list of principles nobody may abolish: human dignity comes first, the people choose and can remove their government, and the state itself must obey the law, checked by independent courts. You are asked to commit to this, so you must be able to say it simply.",
        ex: [["Deutschland ist eine Demokratie.", "Germany is a democracy."], ["Das Volk wählt das Parlament.", "The people elect the parliament."], ["Auch die Regierung muss sich an die Gesetze halten.", "The government also has to obey the law."]] },
      { h: "How to answer: three points", html: "Do not recite. Name three things and explain each in one sentence: <b>Menschenwürde, Demokratie, Rechtsstaat</b>. Then add why it matters to you.",
        ex: [["Erstens: Die Würde des Menschen ist geschützt.", "First: human dignity is protected."], ["Zweitens: Wir können die Regierung abwählen.", "Second: we can vote the government out."], ["Drittens: Die Gerichte sind unabhängig.", "Third: the courts are independent."]] },
    ],
    s: [
      ["Deutschland ist eine Demokratie.", "Germany is a democracy."],
      ["Das Volk wählt das Parlament.", "The people elect the parliament."],
      ["Die Wahlen sind frei und geheim.", "The elections are free and secret."],
      ["Wir können die Regierung abwählen.", "We can vote the government out."],
      ["Deutschland ist ein Rechtsstaat.", "Germany is a state under the rule of law."],
      ["Die Gerichte sind unabhängig.", "The courts are independent."],
      ["Niemand steht über dem Gesetz.", "Nobody is above the law."],
      ["Auch Minderheiten haben Rechte.", "Minorities have rights too."],
    ],
    mono: { prompt: "Answer aloud: Was bedeutet für Sie die freiheitlich-demokratische Grundordnung?", secs: 60, starters: ["Für mich bedeutet das vor allem drei Dinge.", "Erstens …", "Das bedeutet, dass …", "Das ist mir wichtig, weil …"] },
    x: [{ k: "loyalty", points: [0, 1, 2, 3, 4, 5] }, ...civicExtras(0)],
  },
  {
    t: "Artikel 1: die Menschenwürde",
    g: "Say what Article 1 means and give an everyday example.",
    learn: [
      { h: "The idea", html: "Article 1 says: human dignity is inviolable, and the state must respect and protect it. In practice every person has the same worth, whatever their origin, religion, gender or income. Nobody may be humiliated, tortured or treated as worth less. It stands first because the Nazi state did the opposite.",
        ex: [["Die Würde des Menschen ist unantastbar.", "Human dignity is inviolable."], ["Jeder Mensch hat den gleichen Wert.", "Every person has the same worth."], ["Der Staat muss die Würde schützen.", "The state must protect dignity."]] },
      { h: "Make it everyday", html: "An example from daily life shows that you understood. Have two ready: work, flat hunting, school, the office. Note the split: Article 1 is dignity; equality before the law is Article 3, which follows from it.",
        ex: [["Niemand darf wegen seiner Herkunft benachteiligt werden.", "Nobody may be disadvantaged because of their origin."], ["Vor dem Gesetz sind alle Menschen gleich.", "All people are equal before the law. (Article 3)"]] },
    ],
    s: [
      ["Die Würde des Menschen ist unantastbar.", "Human dignity is inviolable."],
      ["Jeder Mensch hat den gleichen Wert.", "Every person has the same worth."],
      ["Der Staat muss die Würde schützen.", "The state must protect dignity."],
      ["Vor dem Gesetz sind alle gleich.", "Everyone is equal before the law. (Article 3)"],
      ["Diskriminierung ist verboten.", "Discrimination is forbidden."],
      ["Das gilt für alle Menschen.", "That applies to all people."],
      ["Folter ist immer verboten.", "Torture is always forbidden."],
      ["Die Herkunft spielt keine Rolle.", "Origin plays no role."],
    ],
    mono: { prompt: "Answer aloud: Was steht in Artikel 1 des Grundgesetzes, und was heißt das im Alltag?", secs: 60, starters: ["In Artikel 1 steht: …", "Das heißt für mich: …", "Im Alltag bedeutet das zum Beispiel, dass …"] },
    x: [{ k: "loyalty", points: [6, 7] }, ...civicExtras(1)],
  },
  {
    t: "Gewaltenteilung",
    g: "Explain the three powers and why power is divided.",
    learn: [
      { h: "The idea", html: "State power is split into three parts so that nobody holds all of it. Parliament (the Bundestag) makes the laws. The government and administration carry them out. Independent courts check both. The three keep one another in check. The Bundesrat, which represents the federal states, takes part in making laws.",
        ex: [["Der Bundestag beschließt die Gesetze.", "The Bundestag passes the laws."], ["Die Regierung führt die Gesetze aus.", "The government implements the laws."], ["Die Gerichte kontrollieren die Regierung.", "The courts check the government."]] },
      { h: "The three words", html: "<b>Legislative, Exekutive, Judikative.</b> If the Latin words escape you, the plain version is just as good: Parlament, Regierung, Gerichte.",
        ex: [["Die Macht ist auf drei Bereiche verteilt.", "Power is divided into three areas."], ["So kann niemand allein alles bestimmen.", "That way nobody can decide everything alone."]] },
    ],
    s: [
      ["Die Macht ist auf drei Bereiche verteilt.", "Power is divided into three areas."],
      ["Der Bundestag beschließt die Gesetze.", "The Bundestag passes the laws."],
      ["Die Regierung führt die Gesetze aus.", "The government implements the laws."],
      ["Die Gerichte kontrollieren die Regierung.", "The courts check the government."],
      ["Die Richter sind unabhängig.", "The judges are independent."],
      ["Der Bundestag wählt den Bundeskanzler.", "The Bundestag elects the chancellor."],
      ["Niemand kann allein alles bestimmen.", "Nobody can decide everything alone."],
      ["Das schützt uns vor Machtmissbrauch.", "That protects us from abuse of power."],
    ],
    mono: { prompt: "Answer aloud: Wie funktioniert die Gewaltenteilung in Deutschland?", secs: 60, starters: ["Die Macht ist auf drei Bereiche verteilt.", "Der Bundestag …", "Die Regierung …", "Der Grund dafür ist, dass …"] },
    x: civicExtras(2),
  },
  {
    t: "Meinungsfreiheit und ihre Grenzen",
    g: "Say what you may say in Germany and where the line is.",
    learn: [
      { h: "The idea", html: "You may say almost anything in Germany, including sharp criticism of the government. The limit is other people's dignity and safety: inciting hatred against a group (<i>Volksverhetzung</i>), calling for violence, insulting people, publicly denying the Holocaust and showing Nazi symbols are crimes.",
        ex: [["Jeder darf seine Meinung frei sagen.", "Everyone may express their opinion freely."], ["Ich darf die Regierung kritisieren.", "I am allowed to criticize the government."], ["Volksverhetzung ist strafbar.", "Incitement to hatred is punishable."]] },
      { h: "The line: opinions versus people", html: "Criticism targets an idea, a decision or a policy. Incitement targets people. Feeling hatred is not a crime; stirring up hatred or calling for violence against a group is. That distinction answers most follow-up questions.",
        ex: [["Kritik ist erlaubt, Hetze ist verboten.", "Criticism is allowed, incitement is forbidden."], ["Die Freiheit endet dort, wo die Würde anderer verletzt wird.", "Freedom ends where the dignity of others is violated."]] },
    ],
    s: [
      ["Jeder darf seine Meinung frei sagen.", "Everyone may express their opinion freely."],
      ["Ich darf die Regierung kritisieren.", "I am allowed to criticize the government."],
      ["Allerdings gibt es Grenzen.", "However, there are limits."],
      ["Volksverhetzung ist strafbar.", "Incitement to hatred is punishable."],
      ["Man darf nicht zu Gewalt aufrufen.", "You may not call for violence."],
      ["Nazi-Symbole sind verboten.", "Nazi symbols are forbidden."],
      ["Kritik ist erlaubt, Hetze ist verboten.", "Criticism is allowed, incitement is forbidden."],
      ["Das gilt auch im Internet.", "That also applies on the internet."],
    ],
    mono: { prompt: "Answer aloud: Wo liegen die Grenzen der Meinungsfreiheit in Deutschland?", secs: 60, starters: ["Grundsätzlich darf jeder …", "Allerdings gibt es Grenzen: …", "Strafbar ist zum Beispiel …", "Der Unterschied ist: …"] },
    x: civicExtras(3),
  },
  {
    t: "Historische Verantwortung",
    g: "State the facts of the Holocaust and what responsibility means today, in your own words.",
    learn: [
      { h: "The facts", html: "From 1933 to 1945 the National Socialists ruled Germany as a dictatorship. They persecuted and murdered about six million Jews across Europe: the Holocaust, in Hebrew the Shoa. They also murdered Sinti and Roma, disabled people, political opponents and others, and started the Second World War.",
        ex: [["Die Nationalsozialisten haben etwa sechs Millionen Juden ermordet.", "The National Socialists murdered about six million Jews."], ["Das war der Holocaust.", "That was the Holocaust."], ["Das darf nie wieder passieren.", "That must never happen again."]] },
      { h: "What follows today", html: "The naturalization law asks every applicant to commit to Germany's special historical responsibility for the Nazi dictatorship and its consequences, in particular for protecting Jewish life, and to the peaceful coexistence of peoples. This is about responsibility for the future, not personal guilt. Recognizing Israel's right to exist is long-standing German state policy; it is not written in the naturalization law itself, but authorities treat denying it as incompatible with that commitment. Peaceful criticism of any government's policy is free speech; incitement against Jews is not criticism.",
        ex: [["Deutschland hat eine besondere Verantwortung.", "Germany has a special responsibility."], ["Jüdisches Leben muss in Deutschland sicher sein.", "Jewish life must be safe in Germany."], ["Es geht um Verantwortung, nicht um Schuld.", "It is about responsibility, not guilt."]] },
    ],
    s: [
      ["Deutschland hat eine besondere Verantwortung.", "Germany has a special responsibility."],
      ["Der Grund ist die deutsche Geschichte.", "The reason is German history."],
      ["Das war der Holocaust.", "That was the Holocaust."],
      ["Das darf nie wieder passieren.", "That must never happen again."],
      ["Jüdisches Leben gehört zu Deutschland.", "Jewish life is part of Germany."],
      ["Antisemitismus hat hier keinen Platz.", "Antisemitism has no place here."],
      ["Deutschland erkennt das Existenzrecht Israels an.", "Germany recognizes Israel's right to exist."],
      ["Es geht um Verantwortung, nicht um Schuld.", "It is about responsibility, not guilt."],
    ],
    mono: { prompt: "Answer aloud: Warum hat Deutschland eine besondere historische Verantwortung gegenüber jüdischem Leben und dem Staat Israel?", secs: 75, starters: ["Der Grund liegt in der deutschen Geschichte.", "Deshalb hat Deutschland bis heute …", "„Nie wieder“ bedeutet für mich, dass …", "Man muss unterscheiden zwischen … und …"] },
    x: [{ k: "loyalty", points: [8, 9, 10] }, ...civicExtras(4)],
  },
  {
    t: "Gleichberechtigung und Vielfalt",
    g: "State your position on equal rights, religious freedom and diversity.",
    learn: [
      { h: "The idea", html: "Men and women have equal rights (Article 3). Everyone may practise their religion or have none (Article 4). Everyone may love and marry whom they choose; same-sex marriage has been legal since 2017. When a religious or family rule conflicts with the law, the law applies.",
        ex: [["Männer und Frauen haben die gleichen Rechte.", "Men and women have the same rights."], ["Jeder darf seine Religion frei leben.", "Everyone may practise their religion freely."], ["Jeder darf lieben, wen er möchte.", "Everyone may love whom they want."]] },
      { h: "Respect is not agreement", html: "You do not have to share every way of life. You have to respect it, and you may expect the same respect in return. Say that plainly; it is an honest and strong answer.",
        ex: [["Ich respektiere andere Lebensweisen.", "I respect other ways of life."], ["Die Gesetze gelten für alle.", "The laws apply to everyone."]] },
    ],
    s: [
      ["Männer und Frauen haben die gleichen Rechte.", "Men and women have the same rights."],
      ["Jeder darf seine Religion frei leben.", "Everyone may practise their religion freely."],
      ["Niemand muss eine Religion haben.", "Nobody has to have a religion."],
      ["Jeder darf lieben, wen er möchte.", "Everyone may love whom they want."],
      ["Jede Frau entscheidet selbst über ihr Leben.", "Every woman decides about her own life herself."],
      ["Die Gesetze gelten für alle.", "The laws apply to everyone."],
      ["Ich respektiere andere Lebensweisen.", "I respect other ways of life."],
      ["Für mich ist das selbstverständlich.", "For me that goes without saying."],
    ],
    mono: { prompt: "Answer aloud: Wie stehen Sie zur Gleichberechtigung von Mann und Frau und zu religiöser Vielfalt?", secs: 60, starters: ["Für mich ist das selbstverständlich, weil …", "Vor dem Gesetz sind alle gleich.", "Ich muss nicht …, aber ich respektiere …"] },
    x: civicExtras(5),
  },
  {
    t: "Warum ich Deutsche:r werden möchte",
    g: "Build your own true answer to the motivation question.",
    learn: [
      { h: "Your answer, not a template", html: "This is the one question only you can answer. Collect true facts: how long you have lived here, your work, your people, what you cannot do without citizenship (vote), and what you want to give back. Three true sentences beat one beautiful borrowed one.",
        ex: [["Mein Lebensmittelpunkt ist hier.", "The centre of my life is here."], ["Ich möchte wählen und mitbestimmen.", "I want to vote and have a say."], ["Ich fühle mich in Deutschland zu Hause.", "I feel at home in Germany."]] },
    ],
    s: [
      ["Ich lebe seit {yearsDe} in {city}.", "I have lived in {city} for {yearsEn}."],
      ["Mein Lebensmittelpunkt ist hier.", "The centre of my life is here."],
      ["Ich fühle mich hier zu Hause.", "I feel at home here."],
      ["Ich möchte wählen und mitbestimmen.", "I want to vote and have a say."],
      ["Ich teile die Werte des Grundgesetzes.", "I share the values of the Basic Law."],
      ["Das ist eine bewusste Entscheidung.", "That is a conscious decision."],
      ["Ich habe Rechte und Pflichten.", "I have rights and duties."],
      ["Ich möchte dauerhaft hier bleiben.", "I want to stay here permanently."],
    ],
    mono: { prompt: "Answer aloud with your own facts: Warum möchten Sie die deutsche Staatsangehörigkeit annehmen?", secs: 60, starters: ["Ich lebe seit … in {city} und arbeite als …", "Ich zahle zwar Steuern, aber …", "Ich möchte …, weil …", "Für mich ist das eine Entscheidung für …"] },
    x: [...civicExtras(6), { k: "speed", n: 10 }, { k: "tarzan" }],
  },
  // ---------------- WEEK 4 ----------------
  {
    t: "Die acht Kernfragen",
    g: "Answer all eight core questions without notes.",
    learn: [
      { h: "From now on: no new material", html: "Week 4 has one goal: keep talking when the question is unexpected. Use the same four moves every time: <b>claim → Das bedeutet, dass … → Zum Beispiel … → Das ist mir wichtig, weil …</b>",
        ex: [["Für mich bedeutet das vor allem …", "For me that means above all …"], ["Das bedeutet, dass …", "That means that …"], ["Zum Beispiel …", "For example …"], ["Das ist mir wichtig, weil …", "That matters to me because …"]] },
    ],
    s: [],
    mono: { prompt: "Take the question that went worst and answer it again, slowly, with the four moves.", secs: 60, starters: ["Für mich bedeutet das …", "Das bedeutet, dass …", "Zum Beispiel …", "Das ist mir wichtig, weil …"] },
    x: [{ k: "sim", mode: "main", n: 8 }, { k: "talk", topics: [0, 1] }],
  },
  {
    t: "Nachfragen",
    g: "Handle follow-up questions you did not prepare for.",
    learn: [
      { h: "It is a conversation, not a recital", html: "Learners report that the official interrupts, steers the talk and watches whether you can pick up from there. A follow-up question shows whether you understood or memorized. Short and true beats long and borrowed. If you need time, take it openly.",
        ex: [["Gute Frage. Lassen Sie mich kurz überlegen.", "Good question. Let me think for a moment."], ["Also, ich würde sagen …", "Well, I would say …"]] },
    ],
    s: [],
    mono: { prompt: "Pick one follow-up that surprised you and answer it three times with different words.", secs: 75, starters: ["Also, …", "Ich würde sagen, dass …", "Zum Beispiel …"] },
    x: [{ k: "sim", mode: "probe", n: 12 }, { k: "talk", topics: [2, 4] }],
  },
  {
    t: "Einfach erklären",
    g: "Explain every concept in two short sentences and one example.",
    learn: [
      { h: "Simple is proof", html: "If you can explain an idea in two short sentences and one example, you own it. Today, strip every answer down to that.",
        ex: [["Demokratie bedeutet: Das Volk entscheidet.", "Democracy means: the people decide."], ["Zum Beispiel wählen wir alle vier Jahre den Bundestag.", "For example, we elect the Bundestag every four years."]] },
    ],
    s: [
      ["Das Volk wählt das Parlament.", "The people elect the parliament."],
      ["Wir können die Regierung abwählen.", "We can vote the government out."],
      ["Jeder Mensch hat den gleichen Wert.", "Every person has the same worth."],
      ["Die Gerichte sind unabhängig.", "The courts are independent."],
      ["Kritik ist erlaubt, Hetze ist verboten.", "Criticism is allowed, incitement is forbidden."],
      ["Das darf nie wieder passieren.", "That must never happen again."],
      ["Die Gesetze gelten für alle.", "The laws apply to everyone."],
      ["Ich möchte wählen und mitbestimmen.", "I want to vote and have a say."],
    ],
    mono: { prompt: "Explain democracy, human dignity and the separation of powers as if to a ten-year-old.", secs: 90, starters: ["Demokratie bedeutet: …", "Menschenwürde heißt: …", "Gewaltenteilung bedeutet, dass …"] },
    x: [{ k: "sim", n: 6 }],
  },
  {
    t: "Rettungssätze",
    g: "Recover smoothly when you lose a word or miss the question.",
    learn: [
      { h: "When you lose the thread", html: "It will happen. Having a sentence ready for that moment is what stops a blank from turning into a freeze. Learn these until they come without thought.",
        ex: [["Könnten Sie die Frage bitte wiederholen?", "Could you repeat the question, please?"], ["Mir fällt das Wort gerade nicht ein, ich erkläre es anders.", "The word escapes me right now, I will explain it differently."], ["Moment, ich fange noch einmal an.", "One moment, I will start again."]] },
    ],
    s: [
      ["Könnten Sie die Frage bitte wiederholen?", "Could you repeat the question, please?"],
      ["Könnten Sie das bitte anders formulieren?", "Could you put that differently, please?"],
      ["Wie meinen Sie das genau?", "What exactly do you mean by that?"],
      ["Mir fällt das Wort gerade nicht ein.", "The word escapes me right now."],
      ["Ich erkläre es anders.", "I will explain it differently."],
      ["Moment, ich fange noch einmal an.", "One moment, I will start again."],
      ["Das ist eine gute Frage.", "That is a good question."],
      ["Lassen Sie mich kurz überlegen.", "Let me think for a moment."],
    ],
    mono: { prompt: "Describe three objects in the room without using their names. If you get stuck, use a rescue sentence and continue.", secs: 75, starters: ["Das ist ein Ding, mit dem man …", "Man benutzt es, wenn …", "Mir fällt das Wort nicht ein, aber …"] },
    x: [{ k: "sim", n: 8 }, { k: "talk", topics: [4, 1, 2, 0] }],
  },
  {
    t: "Schwachstellen",
    g: "Work only on the questions that still make you hesitate.",
    learn: [
      { h: "Hunt your weak spots", html: "The progress page shows, for each interview question, how often you kept talking; the simulator asks the weakest ones first. Answer each one three times, with different words each time, so the idea stays and the script goes.",
        ex: [["Ich sage es noch einmal anders.", "I will say it again differently."]] },
    ],
    s: [],
    mono: { prompt: "Your weakest question, three complete answers in a row.", secs: 120, starters: ["Erste Antwort: …", "Noch einmal anders: …", "Und ganz einfach: …"] },
    x: [{ k: "speed", n: 10 }, { k: "sim", n: 10 }, { k: "tarzan" }],
  },
  {
    t: "Probe-Interview",
    g: "Run the whole appointment: documents, conversation, signing, declaration.",
    learn: [
      { h: "The appointment, start to finish", html: "Today you run the whole appointment the way learners describe it: documents are checked, a short conversation follows on the announced topics, with interruptions, then you sign and read the declaration aloud. Stand up. Use <i>Sie</i>. Record the whole round on your phone. Do not stop the recording when you stumble; recover and continue, exactly as you would in the room.",
        ex: [["Guten Tag. Ja, gern.", "Hello. Yes, gladly."], ["Darf ich kurz überlegen?", "May I think for a moment?"]] },
    ],
    s: [],
    mono: { prompt: "Close the mock interview: why you want German citizenship, in full, as if it were the last question.", secs: 90, starters: ["Ich lebe seit …", "Mein Lebensmittelpunkt ist hier.", "Ich möchte …, weil …"] },
    x: [{ k: "appointment" }, { k: "sim", n: 8 }],
  },
  {
    t: "Auswerten",
    g: "Review yesterday's recording and fix your three most frequent problems.",
    learn: [
      { h: "Review like a coach", html: "Listen to yesterday's recording once. Write down only your three most frequent problems. Fix those and ignore the rest. Then run a second round.",
        ex: [["Was habe ich gut gemacht?", "What did I do well?"], ["Was sage ich beim nächsten Mal anders?", "What will I say differently next time?"]] },
    ],
    s: [],
    mono: { prompt: "Say your three corrected sentences, then use each one in a full answer.", secs: 90, starters: ["Richtig heißt es: …", "Zum Beispiel: …"] },
    x: [{ k: "appointment" }],
  },
  {
    t: "Leichter Tag",
    g: "Practise arriving: the first two minutes in the office.",
    learn: [
      { h: "Light day", html: "Logistics only. You know the content; today you practise walking in, greeting, handing over the original documents and reading the declaration aloud. Check your invitation letter once more for the documents and topics it lists.",
        ex: [["Guten Tag, ich habe einen Termin zur Einbürgerung.", "Hello, I have an appointment for naturalization."], ["Hier sind meine Unterlagen.", "Here are my documents."]] },
    ],
    s: [
      ["Guten Tag, ich habe einen Termin zur Einbürgerung.", "Hello, I have an appointment for naturalization."],
      ["Hier sind meine Unterlagen.", "Here are my documents."],
      ["Hier ist mein Pass.", "Here is my passport."],
      ["Ich habe alle Kopien dabei.", "I have all the copies with me."],
      ["Wo muss ich unterschreiben?", "Where do I have to sign?"],
      ["Wie geht es jetzt weiter?", "What happens next?"],
      ["Wann bekomme ich die Urkunde?", "When do I get the certificate?"],
      ["Vielen Dank für Ihre Hilfe.", "Thank you very much for your help."],
    ],
    mono: { prompt: "Act out the first two minutes: greet, say why you are there, hand over documents, make small talk about your way to the office.", secs: 75, starters: ["Guten Tag, ich habe einen Termin …", "Hier sind …", "Ich bin mit der U-Bahn gekommen."] },
    x: [{ k: "loyalty", points: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10] }, { k: "sim", only: [6, 7], n: 5 }, { k: "appointment" }],
  },
  {
    t: "Generalprobe",
    g: "One last round, then stop.",
    learn: [
      { h: "Dress rehearsal", html: "One round, then stop. Nothing new today. Short sentences, verb in second place, an example for everything. Then rest.",
        ex: [["Ich bin bereit.", "I am ready."]] },
    ],
    s: [],
    mono: { prompt: "One minute: who you are and why you belong here.", secs: 60, starters: ["Ich heiße …", "Ich lebe seit …", "Ich möchte Deutsche:r werden, weil …"] },
    x: [{ k: "appointment" }],
  },
];
