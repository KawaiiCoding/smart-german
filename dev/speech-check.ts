// Development check: runs the app's own speech code in a real browser, silently, and reports
// which calls actually started speaking. Open /dev/speech-check.html with the dev server running.
import { say, unlockSpeechOnFirstTouch, soundCheck, GAP_MS } from "../src/lib/speech";

const out: string[] = [];
const log = (m: string) => { out.push(m); document.getElementById("out")!.textContent = out.join("\n"); };
const S = window.speechSynthesis;
const started: string[] = [];
const real = S.speak.bind(S);
// same calls as the app makes, but inaudible, and with a note of every utterance that starts
S.speak = (u: SpeechSynthesisUtterance) => { u.volume = 0; const prev = u.onstart; u.onstart = (e) => { started.push(u.text); prev?.call(u, e); }; real(u); };
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
const expectStart = async (label: string, text: string) => { await wait(1500); log(`${label}: ${started.includes(text) ? "STARTED" : "SILENT"}`); };

(async () => {
  await wait(800);
  log(`gap ${GAP_MS} ms · run ${new URLSearchParams(location.search).get("r")}`);
  say("eins"); await expectStart("say() from idle", "eins");
  // the case that matters most in the app: a new sentence while the previous one is still playing
  for (const delay of [100, 150, 150, 160, 140, 250, 400, 700, 150, 30, 60, 900, 150, 200, 120, 150, 300, 500, 150, 80]) {
    const word = "stopp" + started.length + delay;
    say("zwei drei vier fünf sechs sieben acht neun zehn elf zwölf"); await wait(delay);
    say(word); await expectStart(`interrupt after ${delay} ms`, word);
  }
  unlockSpeechOnFirstTouch();
  window.dispatchEvent(new Event("touchend")); // the first tap: unlock runs, then the tapped control speaks
  say("hallo"); await expectStart("say() in the same tap as the unlock", "hallo");
  const c = await soundCheck();
  log(`soundCheck: ${c.result}, voice ${c.voice}, german voices ${c.german}`);
  S.cancel();
  fetch("http://localhost:5210/", { method: "POST", body: out.join("\n") }).catch(() => {});
})();
