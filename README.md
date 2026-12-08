# Deutsch OS

A 30-lesson spoken-German course for everyday Berlin and the in-person naturalization conversation.
Static React app: no server, no account, works offline after the first load, progress stays in the browser.

## Run

    npm install
    npm run dev        # develop at http://localhost:5173
    npm test           # engine tests + an end-to-end smoke test of the app
    npm run build      # static site in dist/
    npm run preview    # serve dist/ locally

## Publish on GitHub Pages

Push to a GitHub repository, then in Settings → Pages set Source to "GitHub Actions".
`.github/workflows/deploy.yml` tests, builds and deploys on every push to `main`.
Asset paths are relative, so any repository name works.

## Layout

    src/content/    lessons, vocabulary, interview questions, placement items (data only)
    src/engine/     memory model, pacing, level estimate, placement, session planning (pure functions, tested)
    src/exercises/  one component per exercise type
    src/pages/      Placement, Home, Session, Progress, Reference
    legacy/         the two earlier single-file HTML versions

To add or change a lesson, edit `src/content/days.ts`; every lesson has the same shape and the
session order is derived from it in `src/engine/plan.ts`.

## How the engine decides

- Memory: each word has a stability in days; recall probability is 0.9^(elapsed / stability).
  A word is due once 90% of its stability interval has passed. A timely success multiplies stability
  by 2.5 (up to 3.25 when the review came late), a miss cuts it to 30%. At most 60 reviews per session;
  every due card beyond that takes one new word out of the next session, so reviews stay ahead.
- Pace: 25 / 45 / 60 new words per session, steered to hold session accuracy between 80% and 90%
  (one step slower below 80%, one step faster from 90%).
- Placement: a one-up / one-down staircase over five tiers, at most 12 questions.
- Course stage: 40% vocabulary, 35% structure, 25% speaking, shown with a Wilson range. Only lessons
  worked through with scored answers count; speaking is self-rated. It is a transparent heuristic
  from in-app answers, not an exam score or a certified level.

## Evidence behind the design

- Rules are inferred from examples before they are explained: inductive presentation favours
  high-aptitude learners (Erlam 2005; Hwu et al. 2014, as reported in Wen, Biedroń & Skehan 2017).
- Support is withdrawn as competence rises (starters on request after week 1, drills end after
  five first-try answers): the expertise reversal effect (Kalyuga et al. 2003).
- Pace targets about 85% accuracy (Wilson et al. 2019; derived for two-choice tasks, used as a heuristic).
- Earlier sentences are mixed into Build and Speak: interleaving (Pan et al. 2019).
- Free talk repeats the same talk three times in shrinking time: 4/3/2 (de Jong & Perfetti 2011).
- Reviews ask for the German from the meaning: productive retrieval (Webb 2009; Nakata).
- Pictures are used only where they show the meaning: sentence patterns, place words, roles,
  state structure, and concrete vocabulary. This follows the general finding that a picture plus
  a word is remembered better than the word alone for things that can be pictured; no source was
  checked for this project, and abstract words deliberately get no picture.
- Word families are taught as sets, not as a decoding skill: morphological training helps taught
  words (d ≈ .34, Goodwin & Ahn 2013) but shows almost no transfer to untaught words in a reanalysis.

## Checking screens on a phone

With the dev server running, `/dev/shots.html` opens one screen directly with sample progress:
`?v=home`, `?v=placement`, `?v=progress`, `?v=ref`, `?v=session&day=3&step=5`.
It is a development aid and is not part of the build.
