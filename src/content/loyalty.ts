// The Bekenntnis and Loyalitätserklärung every applicant signs, point by point.
// Structure taken from the declaration as published by a German naturalization office;
// the official phrases are given in their usual wording, which can differ slightly on your own form.
// For each point: the official phrase, what it means in plain English, and one way to say it
// in simple German. Being able to explain each line is the preparation learners recommend.
export interface Point { part: string; official: string; plain: string; own: string; words: [string, string][] }

const A = "I commit to the free democratic basic order. In particular I recognize …";
const B = "I commit to Germany's special historical responsibility …";
const C = "I declare that I do not pursue or support …";

export const LOYALTY: Point[] = [
  { part: A, official: "das Recht des Volkes, die Staatsgewalt in Wahlen und Abstimmungen auszuüben",
    plain: "The people hold the power of the state and use it through elections and votes.",
    own: "Das Volk entscheidet. Wir wählen das Parlament in freien und geheimen Wahlen.",
    words: [["die Staatsgewalt", "power of the state"], ["ausüben", "to exercise"], ["die Abstimmung", "vote, ballot"]] },
  { part: A, official: "die Bindung der Gesetzgebung an die verfassungsmäßige Ordnung und die Bindung der Verwaltung und der Rechtsprechung an Gesetz und Recht",
    plain: "Parliament is bound by the constitution; the administration and the courts are bound by the law.",
    own: "Auch der Staat muss sich an die Gesetze halten. Niemand steht über dem Gesetz.",
    words: [["die Bindung", "being bound"], ["die Gesetzgebung", "law-making"], ["die Rechtsprechung", "the courts' decisions"]] },
  { part: A, official: "das Recht auf Bildung und Ausübung einer parlamentarischen Opposition",
    plain: "There is a right to form an opposition in parliament and to act as one.",
    own: "Im Parlament gibt es eine Opposition. Sie darf die Regierung kritisieren und kontrollieren.",
    words: [["die Opposition", "opposition"], ["die Bildung", "here: forming"]] },
  { part: A, official: "die Ablösbarkeit der Regierung und ihre Verantwortlichkeit gegenüber der Volksvertretung",
    plain: "The government can be replaced, and it answers to parliament.",
    own: "Man kann die Regierung abwählen. Die Regierung ist dem Parlament verantwortlich.",
    words: [["die Ablösbarkeit", "being replaceable"], ["die Volksvertretung", "parliament (the people's representatives)"]] },
  { part: A, official: "die Unabhängigkeit der Gerichte",
    plain: "The courts are independent.",
    own: "Die Gerichte sind unabhängig. Die Regierung darf einem Richter nichts vorschreiben.",
    words: [["die Unabhängigkeit", "independence"], ["vorschreiben", "to dictate"]] },
  { part: A, official: "den Ausschluss jeder Gewalt- und Willkürherrschaft",
    plain: "No rule by force and no arbitrary rule: no dictatorship of any kind.",
    own: "Es darf keine Diktatur geben. Der Staat darf nicht willkürlich handeln.",
    words: [["der Ausschluss", "exclusion"], ["die Willkür", "arbitrariness"], ["die Herrschaft", "rule"]] },
  { part: A, official: "die im Grundgesetz konkretisierten Menschenrechte",
    plain: "The human rights set out in the Basic Law.",
    own: "Die Menschenrechte gelten für alle, zum Beispiel die Menschenwürde, die Meinungsfreiheit und die Religionsfreiheit.",
    words: [["die Menschenrechte", "human rights"], ["gelten für", "to apply to"]] },
  { part: A, official: "Antisemitische, rassistische und sonstige menschenverachtende Handlungen sind mit der Menschenwürde unvereinbar.",
    plain: "Antisemitic, racist and other acts of contempt for human beings are incompatible with human dignity.",
    own: "Hass gegen Juden, Rassismus und jede Verachtung von Menschen verletzen die Menschenwürde. Das akzeptiere ich nicht.",
    words: [["menschenverachtend", "contemptuous of human beings"], ["unvereinbar", "incompatible"], ["die Handlung", "act"]] },
  { part: B, official: "die besondere historische Verantwortung Deutschlands für die nationalsozialistische Unrechtsherrschaft und ihre Folgen, insbesondere für den Schutz jüdischen Lebens",
    plain: "Germany's special historical responsibility for Nazi rule and its consequences, above all for protecting Jewish life.",
    own: "Wegen der Verbrechen der Nationalsozialisten hat Deutschland eine besondere Verantwortung. Jüdisches Leben muss geschützt werden.",
    words: [["die Unrechtsherrschaft", "rule of injustice"], ["die Folgen", "consequences"], ["insbesondere", "in particular"]] },
  { part: B, official: "das friedliche Zusammenleben der Völker und das Verbot der Führung eines Angriffskrieges",
    plain: "Peoples living together in peace, and the ban on waging a war of aggression.",
    own: "Die Völker sollen friedlich zusammenleben. Deutschland darf keinen Angriffskrieg führen.",
    words: [["das Zusammenleben", "living together"], ["der Angriffskrieg", "war of aggression"], ["einen Krieg führen", "to wage a war"]] },
  { part: C, official: "Bestrebungen, die gegen die freiheitliche demokratische Grundordnung oder gegen den Bestand oder die Sicherheit des Bundes oder eines Landes gerichtet sind",
    plain: "No activities aimed against the democratic order, or against the existence or security of Germany or one of its states.",
    own: "Ich unterstütze keine Gruppe und keine Aktivität, die gegen die Demokratie oder gegen das Grundgesetz arbeitet.",
    words: [["die Bestrebungen", "efforts, activities"], ["der Bestand", "existence"], ["gerichtet gegen", "aimed against"]] },
];
