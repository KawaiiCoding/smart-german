# Deutsch OS — standing instructions

These are the owner's requirements, collected from their prompts. They are binding.
Before finishing any change, check it against this list. Never drop, weaken or replace a
requirement silently. If one cannot be met, or two conflict, say so explicitly and ask.

## Privacy (binding)

- Nothing that identifies the owner may appear in any committed file or in the built app: no name,
  email, city, office, region, country of origin, employer, dates, or links to posts they shared.
- Personal context for this project lives in `CLAUDE.local.md`, which is git-ignored. Read it;
  never copy its contents into tracked files, commit messages, or anything sent to outside services.
- In the app, personal details are settings stored only in the browser (`src/lib/profile.ts`).
  Content uses placeholders such as {name} and {city}; the published default is a neutral sample
  person. Never hard-code a real detail as a default.

## Learner and goal

- The learner's profile and timeline are in `CLAUDE.local.md`. In short: an adult with strong
  pattern recognition and low tolerance for slow or childish drills, who tends to overthink grammar
  before speaking and starts from very basic German.
- Goal: speak and understand German for everyday life, and pass the short oral check at the
  naturalization appointment, where an official checks real spoken German and understanding, in
  the learner's own words, of the freiheitlich-demokratische Grundordnung and Germany's historical
  responsibility.
- 100% focused on live spoken German and active oral production, not passive reading trivia.
- Never claim a level the evidence does not support.

## The appointment the course prepares for

Modelled on one applicant's first-hand report supplied by the owner:

- Before: the office sends a Merkblatt and the Loyalitätserklärung, then an appointment to collect
  the Einbürgerungsurkunde, with topics to study for a "mündliche Prüfung": Germany's historical
  responsibility for what the Nazis did, Menschenwürde, Gewaltenteilung, democracy.
- At the appointment (15 to 20 minutes in total): original documents are checked; then questions on
  the topics, run as a conversation, not a Q&A: the official interrupts, steers, and checks whether
  the applicant can pick up from there, testing German and knowledge together; then forms are
  signed, the Feierliche Erklärung is read aloud, the residence permit is taken and the
  certificate is issued.
- The applicant prepared by going through the Merkblatt line by line.
- The learner signs the Bekenntnis zur freiheitlichen demokratischen Grundordnung and the
  Loyalitätserklärung and must be able to explain each line in simple German;
  `src/content/loyalty.ts` holds it line by line.

Procedures differ between offices; never present this as what every office does.

## Teaching method

- Teach German as a logical system of patterns, not a textbook: let the learner infer rules from
  examples, decode words from parts, and reuse one structure in many places.
- No padding drills: when the learner has clearly got a pattern, end the drill early.
- Vocabulary is 80/20: the most used words first, taught as ready-to-speak chunks and word
  families. Target 900 everyday word families plus 180 civic, legal and historical terms.
- Anti-overthinking: everything pushes toward speaking aloud immediately.

## Content that must exist

1. 30-day roadmap in four weeks: (1) the German operating system plus glue words and
   verb-preposition chunks, (2) everyday Berlin conversation islands plus connectors,
   (3) civic concepts in the learner's own words, (4) live interview stress-testing with
   unscripted follow-ups.
2. German Operating System blueprint: V2, Satzklammer, subordinate clauses (weil, dass, obwohl),
   TeKaMoLo; colour-coded Nominativ / Akkusativ / Dativ matrix limited to shifts heard in speech;
   prefix decoding (an-, aus-, ein-, um-, ver-, be-) and compound decoding (Menschenwürde,
   Rechtsstaat, Gewaltenteilung, Meinungsfreiheit, Existenzrecht, Verantwortung,
   Einbürgerungsantrag, Aufenthaltstitel, Terminvereinbarung).
3. 20 power verbs with preposition and case, with natural spoken examples.
4. 15 connectors and thinking-time fillers.
5. Everyday Berlin scripts: neighbours, colleagues, doctor, Bürgeramt / LEA, and what to say in
   the office.
6. Interview module: the 8 core questions, each with exact vocabulary, flexible building blocks
   and likely caseworker follow-up probes.
7. Games: Sentence-Bracket Lego Builder with a "Randomize & Translate" button and a printable
   paper table; Preposition & Case Speed-Decider (10-second prompts, instant scoring, streak
   rewards); Live Caseworker Simulator (15-second oral blitz, vocabulary hints, model answer);
   Tarzan-to-B1 upgrade challenge (everyday and civic thoughts, two connectors, hints, models).
8. The 5-minute daily Zero-Freeze speaking protocol.
9. A clean print version for paper.

## Product and UX

- Easy, guided UI: step by step, in an order the brain can map; show only what the current
  exercise needs; never dump everything at once.
- Everything inside the app. No external links or outside resources. Works offline.
- Placement test at the start to assess accurately and choose the starting path.
- Adaptive engine built on explicit maths and logic: speed up or slow down from measured
  learning and accuracy, and predict the learner's level.
- Feedback is never deceiving, never discouraging and never over-encouraging: state measured
  numbers plainly.
- No grammar jargon without the plain idea first. The learner does not know terms such as
  Akkusativ or Dativ: explain the concept in simple words (who does it, what it is done to, who
  receives it, where it is), show the concrete word form (den, dem), and mention the grammar
  term at most once in small print.
- Pictures are part of the method where they carry meaning: sentence patterns, place words,
  roles, how the state is organised, and concrete vocabulary. Never add a picture as decoration,
  and never to an abstract word.
- Colour-coding is part of the method, not decoration: verb parts, connectors and case markers
  are coloured wherever German sentences are taught, so patterns are visible at a glance.
- Must work well on a small phone (375 pt wide, iOS Safari).
- Tone: sharp, direct, respectful of intelligence, slightly witty.

## Evidence base (requested by the owner: optimise from research, where research supports it)

Design choices that rest on published findings are listed in README.md under "Evidence behind
the design". Keep them unless better evidence is found. Research on this topic concerns language
aptitude, not IQ as such; do not present any of it as proven for a particular IQ score.

## Engineering

- Modular React app that deploys to GitHub Pages: Mantine for components, Tabler for icons.
  (Vite is used instead of Next.js because the app is fully static; the owner suggested either.)
- Content in `src/content`, logic in `src/engine` as tested pure functions, one component per
  exercise in `src/exercises`. Keep it easy to build, test and extend.
- `npm test` and `npm run build` must pass before work is reported as done.
