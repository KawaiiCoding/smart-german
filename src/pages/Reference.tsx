import { Button, Group, Stack, Tabs, Text, Title } from "@mantine/core";
import { IconPrinter } from "@tabler/icons-react";
import { OS_HTML, TOOLKIT_HTML } from "../content/referenceHtml";
import { BANK, QA, TARZAN, VERBS } from "../content/interview";
import { say } from "../lib/speech";
import { FORM } from "../lib/colorize";
import { tx } from "../lib/tx";
import { QuestionCard } from "../exercises/QuestionCard";
import { Simulator } from "../exercises/Simulator";
import { Lego, LegoTable } from "../exercises/Lego";
import { SpeedDecider } from "../exercises/SpeedDecider";
import { ZeroFreeze, PHASES, RULES, RESCUE } from "../exercises/ZeroFreeze";
import { Conversation } from "../exercises/Conversation";
import { Appointment } from "../exercises/Appointment";
import { LOYALTY } from "../content/loyalty";
import { PrepReference } from "../exercises/PrepCards";
import { Diagram, PatternGallery } from "../exercises/Diagram";
import { ANNOUNCED_TOPICS, BRING, DECLARATION, DECLARATION_EN } from "../content/appointment";
import { Tarzan } from "../exercises/Tarzan";
import { De } from "../exercises/common";

// Static pages: a click on any German phrase reads it aloud.
const speakOnClick = (e: React.MouseEvent) => {
  const el = (e.target as HTMLElement).closest(".de");
  if (el?.textContent) say(el.textContent);
};
const Html = ({ html }: { html: string }) => <div className="ref" onClick={speakOnClick} dangerouslySetInnerHTML={{ __html: html }} />;

const VerbList = () => (
  <div className="card"><h3>20 power verbs + their little word + den or dem</h3>
    <p className="s"><span className="akk">den</span> = the form for the target of an action · <span className="dat">dem</span> = the form for a receiver, companion or place. der-words show the difference most clearly: der → den → dem. With die-words the target form stays <i>die</i> and the dem-form is <i>der</i> (an die Gesetze, an der Wahl), so an example can look different from its label.</p><div className="cols2">
    {VERBS.map((v) => (
      <div className="item" key={v[0] + v[1]}>
        <span className="k">{v[0]} <span className={v[2] === "Akk" ? "akk" : "dat"}>{v[1]} + {FORM[v[2]]}</span></span>
        <De>{v[3]}</De><span className="en">{v[4]}</span>
      </div>
    ))}
  </div></div>
);
const TermBank = () => (
  <>
    {BANK.map(([name, list]) => (
      <div className="card" key={name}>
        <h3>{name}</h3>
        <Text size="sm">{list.split("|").map((p) => p.split("=")).map(([de, en], i) => <span key={de}>{i > 0 && " · "}<De>{de}</De> <Text span c="dimmed" inherit>{en}</Text></span>)}</Text>
      </div>
    ))}
  </>
);

/** TeKaMoLo in plain words: the usual order of the extra information in a sentence. */
function Tekamolo() {
  return (
    <div className="card">
      <h3>TeKaMoLo: the order of the extras</h3>
      <p>When a sentence says <b>when</b>, <b>why</b>, <b>how</b> and <b>where</b> something happens, German usually puts them in exactly that order, after the verb. The word is a memory aid made from four German grammar words:</p>
      <table>
        <tbody>
          <tr><td>⏰</td><td className="te">Te</td><td>temporal</td><td><b>when?</b></td><td className="te">morgen</td><td>tomorrow</td></tr>
          <tr><td>❓</td><td className="ka">Ka</td><td>kausal</td><td><b>why?</b></td><td className="ka">wegen des Termins</td><td>because of the appointment</td></tr>
          <tr><td>🚌</td><td className="mo">Mo</td><td>modal</td><td><b>how?</b></td><td className="mo">mit dem Bus</td><td>by bus</td></tr>
          <tr><td>📍</td><td className="lo">Lo</td><td>lokal</td><td><b>where?</b></td><td className="lo">zum Amt</td><td>to the office</td></tr>
        </tbody>
      </table>
      <p style={{ marginTop: 8 }}>
        <span className="de" lang="de">Ich fahre <span className="te">morgen</span> <span className="ka">wegen des Termins</span> <span className="mo">mit dem Bus</span> <span className="lo">zum Amt</span>.</span>
        <br /><span className="en">English runs almost the other way round: I am going <b>to the office</b> <b>by bus</b> <b>tomorrow</b>.</span>
      </p>
      <p className="s">You rarely need all four. With two, the order still holds: when before where (<span className="de" lang="de">Ich bin <span className="te">heute</span> <span className="lo">im Büro</span>.</span>). It is a default, not a law: whatever you want to stress can move to the front, and then the verb follows it (<span className="de" lang="de"><span className="te">Morgen</span> fahre ich zum Amt.</span>).</p>
    </div>
  );
}

/** The declaration every applicant signs, each line with its plain meaning and a simple way to say it. */
function LoyaltyTable() {
  return (
    <div className="card">
      <h3>Bekenntnis und Loyalitätserklärung, line by line</h3>
      <p className="s">You sign this and may be asked what it means. The official phrases are given in their usual wording; your own form can differ slightly, so read yours too. For each line: what it means, and one simple way to say it.</p>
      {LOYALTY.map((p, i) => (
        <div className="item" key={i}>
          <span className="en">{i + 1}. On the form:</span>
          <De>{p.official}</De>
          <span>{p.plain}</span>
          <De>{p.own}</De>
        </div>
      ))}
    </div>
  );
}

/** What happens at the appointment, what to bring, and the declaration to read aloud. */
function AppointmentGuide() {
  return (
    <>
      <div className="card">
        <h3>How the appointment runs</h3>
        <p className="s">From one applicant's first-hand report (2025). The whole appointment took 15 to 20 minutes. Your office may do it differently; your invitation letter is the authority.</p>
        <ol>
          <li><b>Before:</b> the office sends an information sheet (<De>das Merkblatt</De>) and the <De>Loyalitätserklärung</De>. Later it sends an appointment and may name topics to prepare. Go through your own Merkblatt line by line: it is the best guide to what will be asked.</li>
          <li><b>Documents:</b> the official checks the originals.</li>
          <li><b>Conversation:</b> questions on the announced topics. It is a conversation, not a quiz: the official interrupts and steers, and watches whether you can pick up. It checks your German and your understanding at the same time.</li>
          <li><b>Signing:</b> you sign the forms and read the solemn declaration aloud.</li>
          <li><b>Certificate:</b> your residence permit is taken and you receive the <De>Einbürgerungsurkunde</De>.</li>
        </ol>
      </div>
      <div className="card">
        <h3>Two pictures worth having in your head</h3>
        <Stack gap="sm"><Diagram id="powers" /><Diagram id="elect" /></Stack>
      </div>
      <div className="card">
        <h3>Topics named in that report</h3>
        <p>{ANNOUNCED_TOPICS.map((q, i) => <span key={q}>{i > 0 && " · "}{QA[q].g.split(/[;,(]/)[0]}</span>)}</p>
        <p className="s">Lessons 15 to 19 cover them; each has its own conversation practice.</p>
      </div>
      <div className="card">
        <h3>Bring in the original</h3>
        {BRING.map(([de, en]) => <div className="item" key={de}><De>{de}</De><span className="en">{en}</span></div>)}
      </div>
      <div className="card">
        <h3>The solemn declaration, read aloud at the appointment</h3>
        <p><De>{DECLARATION}</De></p>
        <p className="s">{DECLARATION_EN}</p>
        <p className="s">Practise it until you can read it calmly without stumbling: achten = to respect, unterlassen = to refrain from, schaden = to harm.</p>
      </div>
    </>
  );
}

/** Everything on paper: one long page laid out for printing. */
function PrintPack() {
  return (
    <div className="ref printpack">
      <Group className="no-print" mb="md">
        <Button leftSection={<IconPrinter size={18} />} onClick={() => window.print()}>Print this pack</Button>
        <Text size="sm" c="dimmed">Blueprint, chunks, scripts, interview cards with model answers, paper games and the daily drill.</Text>
      </Group>
      <h2>1 · How German works</h2>
      <div className="card"><h3>Sentence patterns at a glance</h3><PatternGallery /></div>
      <div dangerouslySetInnerHTML={{ __html: OS_HTML }} />
      <Tekamolo />
      <h2>2 · Chunks, connectors, scripts</h2>
      <PrepReference />
      <VerbList />
      <div dangerouslySetInnerHTML={{ __html: TOOLKIT_HTML }} />
      <h2>3 · The eight interview questions</h2>
      {QA.map((_, i) => <div className="card" key={i}><QuestionCard q={i} open /></div>)}
      <h2>The appointment</h2>
      <AppointmentGuide />
      <LoyaltyTable />
      <h2>4 · Civic terms</h2>
      <TermBank />
      <h2>5 · Paper games</h2>
      <div className="card"><h3>Sentence Lego: roll one die per column, read across, speak</h3><LegoTable /></div>
      <div className="card">
        <h3>Speed-decider: cover section 2, ten seconds per line, say the sentence and write the little word + den or dem</h3>
        <div className="cols2">{VERBS.map((v, i) => <div className="item" key={i}>{i + 1}. {v[4]} <span className="k">{v[0]} ______ + ____</span></div>)}</div>
      </div>
      <div className="card">
        <h3>Tarzan to B1: say it properly with the two connectors, then check the model</h3>
        {TARZAN.map((t, i) => (
          <div className="item" key={i}><i>“{t.t}”</i> → <b>{t.use.join(" + ")}</b><span className="en" lang="de">{tx(t.m)}</span></div>
        ))}
      </div>
      <h2>6 · Zero-Freeze: five minutes a day</h2>
      <div className="card">
        <ol>{PHASES.map((p) => <li key={p.name}><b>{p.name} ({p.secs} s).</b> {p.what}</li>)}</ol>
        <h4>Rules</h4>
        <ul>{RULES.map(([h, t]) => <li key={h}><b>{h}</b> {t}</li>)}</ul>
        <h4>Rescue lines</h4>
        <p lang="de">{RESCUE.join(" · ")}</p>
      </div>
    </div>
  );
}

export function Reference() {
  return (
    <Stack maw={980} mx="auto" gap="sm">
      <Title order={2} className="no-print">Look things up</Title>
      <Text c="dimmed" className="no-print">Nothing here has to be studied in order. The daily sessions bring each piece in when you need it.</Text>
      <Tabs defaultValue="os" keepMounted={false}>
        <Tabs.List>
          <Tabs.Tab value="os">How German works</Tabs.Tab>
          <Tabs.Tab value="preps">Little words (in, an, auf …)</Tabs.Tab>
          <Tabs.Tab value="chunks">Verb chunks</Tabs.Tab>
          <Tabs.Tab value="toolkit">Connectors &amp; scripts</Tabs.Tab>
          <Tabs.Tab value="interview">Interview questions</Tabs.Tab>
          <Tabs.Tab value="appointment">The appointment</Tabs.Tab>
          <Tabs.Tab value="loyalty">The declaration</Tabs.Tab>
          <Tabs.Tab value="terms">Civic terms</Tabs.Tab>
          <Tabs.Tab value="practice">Free practice</Tabs.Tab>
          <Tabs.Tab value="freeze">Zero-Freeze drill</Tabs.Tab>
          <Tabs.Tab value="print">Print</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="os" pt="md"><div className="ref"><div className="card"><h3>Sentence patterns at a glance</h3><PatternGallery /></div><Tekamolo /></div><Html html={OS_HTML} /></Tabs.Panel>
        <Tabs.Panel value="preps" pt="md"><PrepReference /></Tabs.Panel>
        <Tabs.Panel value="chunks" pt="md"><div className="ref"><VerbList /></div></Tabs.Panel>
        <Tabs.Panel value="toolkit" pt="md"><Html html={TOOLKIT_HTML} /></Tabs.Panel>
        <Tabs.Panel value="interview" pt="md">
          <Text size="sm" c="dimmed">Offices differ, and the invitation letter tells you what applies to you. This course follows one applicant's first-hand report (2025): the letter named topics to prepare, and at the certificate appointment the official held a short conversation on them, interrupting and steering to see whether the applicant could follow. Other offices have reported no content questions as a standard step. There is no official question list; these eight cover the announced topics plus the personal questions that show your real level.</Text>
          <div className="ref">{QA.map((_, i) => <div className="card" key={i}><QuestionCard q={i} /></div>)}</div>
        </Tabs.Panel>
        <Tabs.Panel value="appointment" pt="md"><div className="ref"><AppointmentGuide /></div></Tabs.Panel>
        <Tabs.Panel value="loyalty" pt="md"><div className="ref"><LoyaltyTable /></div></Tabs.Panel>
        <Tabs.Panel value="terms" pt="md"><div className="ref"><TermBank /></div></Tabs.Panel>
        <Tabs.Panel value="practice" pt="md">
          <div className="ref">
            <div className="card"><h3>The whole appointment</h3><Appointment /></div>
            <div className="card"><h3>Conversation with interruptions (the four announced topics)</h3><Conversation topics={ANNOUNCED_TOPICS} /></div>
            <div className="card"><h3>Caseworker simulator</h3><Simulator /></div>
            <div className="card"><h3>Preposition &amp; case speed-decider</h3><SpeedDecider /></div>
            <div className="card"><h3>Sentence Lego</h3><Lego /></div>
            <div className="card"><h3>Upgrade a blunt thought</h3><Tarzan /></div>
          </div>
        </Tabs.Panel>
        <Tabs.Panel value="freeze" pt="md"><div className="ref"><div className="card"><ZeroFreeze /></div></div></Tabs.Panel>
        <Tabs.Panel value="print" pt="md"><PrintPack /></Tabs.Panel>
      </Tabs>
    </Stack>
  );
}
