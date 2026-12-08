// Static reference pages carried over from the first single-file version.
export const OS_HTML = `

  <div class="card keep">
    <h3>A · Sentence architecture: the verb bracket (<i>Satzklammer</i>)</h3>
    <div class="scroll">
    <table class="arch">
      <tr><th>Position 1<br>one element, your choice</th><th>V2<br>conjugated verb</th><th>Middle field<br>(subject) · <span class="te">Te</span> · <span class="ka">Ka</span> · <span class="mo">Mo</span> · <span class="lo">Lo</span> · objects</th><th>End<br>rest of the verb</th><th>Pattern</th></tr>
      <tr><td>Ich</td><td>muss</td><td><span class="te">morgen</span> <span class="ka">wegen des Antrags</span> <span class="mo">mit der U-Bahn</span> <span class="lo">zum Amt</span></td><td>fahren.</td><td>modal + infinitive</td></tr>
      <tr><td><span class="te">Morgen</span></td><td>fahre</td><td>ich <span class="ka">wegen des Antrags</span> <span class="mo">mit der U-Bahn</span> <span class="lo">zum Amt</span>.</td><td>—</td><td>time moved to front → subject hops behind the verb</td></tr>
      <tr><td>In Deutschland</td><td>hat</td><td>das Volk das Parlament <span class="mo">frei</span></td><td>gewählt.</td><td>Perfekt: haben/sein + participle</td></tr>
      <tr><td>Der Bundestag</td><td>stimmt</td><td><span class="te">heute</span> über das Gesetz</td><td>ab.</td><td>separable verb: prefix closes the bracket</td></tr>
      <tr><td>…, weil</td><td>∅ →</td><td>die Gerichte unabhängig</td><td>sind.</td><td>sub-clause (weil, dass, obwohl, wenn): conjugated verb goes last</td></tr>
      <tr><td>Das bedeutet, dass</td><td>∅ →</td><td>sich alle an die Gesetze</td><td>halten müssen.</td><td>two verbs in a sub-clause: the conjugated one is the very last word</td></tr>
    </table>
    </div>
    <div class="grid2" style="margin-top:8px">
      <ul>
        <li><b>V2:</b> in a statement the conjugated verb is the <i>second element</i>, always. Position 1 holds exactly one element: subject, time, place, or a whole sub-clause (<span class="de" lang="de">Weil ich hier lebe, möchte ich wählen.</span>).</li>
        <li><b>Bracket:</b> everything else that is verbal (infinitive, participle, separable prefix) goes to the very end. Listeners wait for it; so can you.</li>
        <li><b>Verb first</b> only for yes/no questions and commands: <span class="de" lang="de">Haben Sie die Frage verstanden?</span></li>
      </ul>
      <ul>
        <li><b>TeKaMoLo</b> is the default order of the middle: <span class="te">when</span> → <span class="ka">why</span> → <span class="mo">how</span> → <span class="lo">where</span>. It is a default, not a law; whatever you want to stress goes to position 1.</li>
        <li><b>Sub-clause trigger words:</b> weil, dass, obwohl, wenn, ob, damit. Hear one, park the verb at the end.</li>
        <li><b>Speaking hack:</b> say position 1, say the verb, and you have bought the whole middle field as thinking time. If a sub-clause collapses mid-air, stop and restart with a main clause. Nobody minds.</li>
      </ul>
    </div>
  </div>

  <div class="grid2">
    <div class="card keep">
      <h3>B · Three roles, three forms of “the”</h3>
      <p>English marks who does what with word forms: <b>he</b> sees <b>him</b>, with <b>him</b>. German does the same on the word for <i>the</i>. There are three roles: the <span class="nom">doer</span>, the <span class="akk">target</span> of the action, and the <span class="dat">receiver, companion or place</span>.</p>
      <table class="case">
        <tr><th></th><th>masc.</th><th>neut.</th><th>fem.</th><th>plural</th></tr>
        <tr class="rn"><td>Doer: who does it <small>(Nominativ)</small></td><td>der / ein</td><td>das / ein</td><td>die / eine</td><td>die</td></tr>
        <tr class="ra"><td>Target: what it is done to <small>(Akkusativ)</small></td><td><span class="chg">den / einen</span></td><td>das / ein</td><td>die / eine</td><td>die</td></tr>
        <tr class="rd"><td>Receiver, companion, place <small>(Dativ)</small></td><td><span class="chg">dem / einem</span></td><td><span class="chg">dem / einem</span></td><td><span class="chg">der / einer</span></td><td><span class="chg">den + -n</span></td></tr>
      </table>
      <p class="s" style="margin-top:6px">Marked = the only cells that differ from the doer form. The target form changes <b>one</b> thing (der → den). The receiver form: <b>-m, -m, -r, -n</b>, and plural nouns add -n (<span class="de dat" lang="de">mit den Nachbarn</span>). <i>mein, kein, Ihr</i> take the same endings as <i>ein</i>.</p>
      <p class="s"><span class="nom">ich du er sie wir Sie</span> → <span class="akk">mich dich ihn sie uns Sie</span> → <span class="dat">mir dir ihm ihr uns Ihnen</span></p>
      <h4>Decision order (first match wins)</h4>
      <ol class="flow">
        <li><b>Fixed verb chunk?</b> Its form comes with the chunk and has nothing to do with movement: <span class="akk">warten auf + den</span>, <span class="akk">denken an + den</span>, <span class="dat">teilnehmen an + dem</span>.</li>
        <li><b>Otherwise, a preposition decides.</b><br>
          <span class="akk">Always the target form (den):</span> für, um, durch, ohne, gegen, bis<br>
          <span class="dat">Always the dem-form:</span> aus, bei, mit, nach, seit, von, zu, gegenüber<br>
          Two-way, for real places only (in, an, auf, über, unter, vor, hinter, neben, zwischen): <span class="akk">heading there → den</span> (<span class="de" lang="de">Ich gehe ins Amt</span>), <span class="dat">at a place → dem</span> (<span class="de" lang="de">Ich bin im Amt</span>).</li>
        <li><b>Verb of helping, thanking, answering?</b> <span class="dat">helfen, danken, gefallen, gehören, antworten, zustimmen, widersprechen</span> → dem-form (<span class="de" lang="de">Da stimme ich Ihnen zu.</span>).</li>
        <li><b>Otherwise:</b> doer = <span class="nom">der</span>, target = <span class="akk">den</span>, receiver = <span class="dat">dem</span> (<span class="de" lang="de">Ich gebe der Sachbearbeiterin den Antrag</span>).</li>
      </ol>
      <p class="s">Fusions you will hear constantly: im, am, zum, zur, vom, beim, ins. The formal form after <i>wegen</i> (des Termins) is optional in speech (<i>wegen dem Termin</i> is fine). A wrong gender costs zero comprehension; keep talking.</p>
    </div>

    <div class="card keep">
      <h3>C · Prefix &amp; compound decoding</h3>
      <h4>Separable · stressed · prefix flies to the end · participle with -ge-</h4>
      <p><b>an-</b> on / at / start: anrufen, anfangen, anmelden, annehmen · <b>aus-</b> out / off / to completion: ausfüllen, ausführen, ausschließen · <b>ein-</b> into: einreichen, einbürgern, einziehen, sich einsetzen · <b>ab-</b> off / away: abgeben, absagen, abwählen, abstimmen · <b>mit-</b> along: mitbringen, mitbestimmen</p>
      <h4>Inseparable · unstressed · never splits · no -ge-</h4>
      <p><b>ver-</b> change, away, or gone wrong: verlängern, verpassen, verbieten, verletzen, verfolgen · <b>be-</b> aims the verb at an object: Antrag → beantragen, schließen → beschließen, bestimmen, sich bekennen · <b>er-</b> result reached: erhalten, erklären, erinnern, erlauben · <b>ent-</b> away / un-: entscheiden, entschuldigen, entrechten</p>
      <h4>um- is both</h4>
      <p>Separable = change: <span class="de" lang="de">Ich ziehe um</span> (move house), umsteigen, ummelden. Inseparable = around: umarmen, umgehen (circumvent). Test: stress on the prefix → it separates. <span class="de" lang="de">Ich habe abgestimmt</span> vs. <span class="de" lang="de">Der Bundestag hat das beschlossen</span>.</p>
      <h4>Civic compounds: read from the right</h4>
      <p class="s">The last part is the thing itself and sets the gender; everything before it only describes. -s- and -en- between parts are glue. Endings -ung, -heit, -keit, -schaft are always <i>die</i>.</p>
      <p><span class="split">Mensch<i>·en·</i><b>würde</b></span> — Mensch human + Würde dignity = <b>die</b> human dignity</p>
      <p><span class="split">Recht<i>·s·</i><b>staat</b></span> — Recht law + Staat state = <b>der</b> state bound by law</p>
      <p><span class="split">Gewalt<i>·en·</i><b>teilung</b></span> — Gewalten powers + teilen divide = <b>die</b> separation of powers</p>
      <p><span class="split">Meinung<i>·s·</i><b>freiheit</b></span> — Meinung opinion + frei free = <b>die</b> freedom of expression</p>
      <p><span class="split">Existenz·<b>recht</b></span> — Existenz existence + Recht right = <b>das</b> right to exist</p>
      <p><span class="split">Ein·bürger·ung<i>·s·</i><b>antrag</b></span> — Bürger citizen → einbürgern make into a citizen + Antrag application = <b>der</b> naturalization application</p>
      <p><span class="split">Aufenthalt<i>·s·</i><b>titel</b></span> — Aufenthalt stay + Titel title = <b>der</b> residence permit</p>
      <p><span class="split">Termin·<b>vereinbarung</b></span> — Termin appointment + vereinbaren agree on = <b>die</b> appointment booking</p>
      <p><span class="split">ver·antwort·<b>ung</b></span> — Antwort answer → verantworten answer for = <b>die</b> responsibility (literally answer-ability)</p>
    </div>
  </div>
`;

export const TOOLKIT_HTML = `

  

  <div class="card">
    <h3>15 connectors &amp; thinking-time fillers — sorted by what they do to the verb</h3>
    <div class="cols2">
      <div class="grp"><h4>Position 1 → verb comes next</h4>
        <div class="item"><span class="k">deshalb</span> <span class="en">that's why</span> <span class="de" lang="de">Ich arbeite hier, deshalb möchte ich auch hier wählen.</span></div>
        <div class="item"><span class="k">trotzdem</span> <span class="en">still, nevertheless</span> <span class="de" lang="de">Die Bürokratie nervt. Trotzdem lebe ich gern hier.</span></div>
        <div class="item"><span class="k">allerdings</span> <span class="en">however, mind you</span> <span class="de" lang="de">Man darf fast alles sagen, allerdings gibt es Grenzen.</span></div>
        <div class="item"><span class="k">außerdem</span> <span class="en">besides</span> <span class="de" lang="de">Außerdem teile ich die Werte des Grundgesetzes.</span></div>
        <div class="item"><span class="k">eigentlich</span> <span class="en">actually (softens)</span> <span class="de" lang="de">Eigentlich ist das ganz einfach.</span></div>
        <div class="item"><span class="k">meiner Meinung nach</span> <span class="en">in my opinion</span> <span class="de" lang="de">Meiner Meinung nach ist das der wichtigste Artikel.</span></div>
      </div>
      <div class="grp"><h4>Verb goes to the end</h4>
        <div class="item"><span class="k">weil</span> <span class="en">because</span> <span class="de" lang="de">Das ist mir wichtig, weil ich hier zu Hause bin.</span></div>
        <div class="item"><span class="k">obwohl</span> <span class="en">although</span> <span class="de" lang="de">Obwohl ich Steuern zahle, darf ich nicht wählen.</span></div>
        <div class="item"><span class="k">das bedeutet, dass …</span> <span class="en">that means that … (the explainer's best friend)</span> <span class="de" lang="de">Das bedeutet, dass niemand über dem Gesetz steht.</span></div>
      </div>
      <div class="grp"><h4>Two-part frames</h4>
        <div class="item"><span class="k">zwar … aber</span> <span class="en">admittedly … but</span> <span class="de" lang="de">Die Mehrheit entscheidet zwar, aber Minderheiten haben Rechte.</span></div>
        <div class="item"><span class="k">einerseits … andererseits</span> <span class="en">on one hand … on the other</span> <span class="de" lang="de">Einerseits gibt es Meinungsfreiheit, andererseits muss man die Würde anderer achten.</span></div>
      </div>
      <div class="grp"><h4>Thinking-time fillers: legal ways to buy three seconds</h4>
        <div class="item"><span class="k">Also, …</span> <span class="en">so, well (the universal starter)</span> <span class="de" lang="de">Also, für mich bedeutet das vor allem …</span></div>
        <div class="item"><span class="k">Gute Frage.</span> <span class="en">signals thought, not panic</span> <span class="de" lang="de">Gute Frage. Lassen Sie mich kurz überlegen.</span></div>
        <div class="item"><span class="k">Wie soll ich sagen …</span> <span class="en">how shall I put it</span> <span class="de" lang="de">Das ist, wie soll ich sagen, eine Frage des Respekts.</span></div>
        <div class="item"><span class="k">zum Beispiel</span> <span class="en">for example (examples prove you understood)</span> <span class="de" lang="de">Zum Beispiel darf ich die Regierung offen kritisieren.</span></div>
      </div>
    </div>
  </div>

  <div class="card">
    <h3>Everyday Berlin scripts — templates, swap the nouns</h3>
    <div class="cols2">
      <div class="grp"><h4>Bürgeramt / Einbürgerungsbehörde</h4><ul>
        <li><span class="de" lang="de">Guten Tag, ich habe um zehn Uhr einen Termin zur Einbürgerung.</span> <span class="en">Hello, I have a 10 o'clock naturalization appointment.</span></li>
        <li><span class="de" lang="de">Welche Unterlagen fehlen noch?</span> <span class="en">Which documents are still missing?</span></li>
        <li><span class="de" lang="de">Wie lange dauert die Bearbeitung ungefähr?</span> <span class="en">Roughly how long does processing take?</span></li>
        <li><span class="de" lang="de">Könnten Sie die Frage bitte wiederholen?</span> <span class="en">Could you repeat the question, please?</span></li>
        <li><span class="de" lang="de">Meinen Sie damit, dass …?</span> <span class="en">Do you mean that …? (checks the question and buys time)</span></li>
        <li><span class="de" lang="de">Können Sie mir das bitte schriftlich geben?</span> <span class="en">Can I have that in writing, please?</span></li>
      </ul></div>
      <div class="grp"><h4>Neighbors</h4><ul>
        <li><span class="de" lang="de">Na, alles gut bei Ihnen?</span> <span class="en">So, everything all right with you?</span></li>
        <li><span class="de" lang="de">Könnten Sie vielleicht ein Paket für mich annehmen?</span> <span class="en">Could you possibly take in a parcel for me?</span></li>
        <li><span class="de" lang="de">Ich will mich eigentlich nicht beschweren, aber es ist nachts ziemlich laut.</span> <span class="en">I don't really want to complain, but it's quite loud at night.</span></li>
        <li><span class="de" lang="de">Wir feiern am Samstag ein bisschen. Sagen Sie Bescheid, wenn es zu laut wird.</span> <span class="en">We're having a small party on Saturday. Tell us if it gets too loud.</span></li>
      </ul></div>
      <div class="grp"><h4>Colleagues</h4><ul>
        <li><span class="de" lang="de">Hast du kurz Zeit? Ich habe eine Frage zu dem Projekt.</span> <span class="en">Got a minute? I have a question about the project.</span></li>
        <li><span class="de" lang="de">Das schaffe ich leider nicht bis Freitag. Ginge auch Montag?</span> <span class="en">I won't manage that by Friday, I'm afraid. Would Monday work?</span></li>
        <li><span class="de" lang="de">Da bin ich anderer Meinung, und zwar aus folgendem Grund: …</span> <span class="en">I see that differently, for the following reason: …</span></li>
        <li><span class="de" lang="de">Ich bin mir nicht sicher, ob ich das richtig verstanden habe.</span> <span class="en">I'm not sure I understood that correctly.</span></li>
        <li><span class="de" lang="de">Schönen Feierabend!</span> <span class="en">Enjoy your evening off!</span></li>
      </ul></div>
      <div class="grp"><h4>Doctor</h4><ul>
        <li><span class="de" lang="de">Ich habe seit drei Tagen Halsschmerzen und Fieber.</span> <span class="en">I've had a sore throat and fever for three days.</span></li>
        <li><span class="de" lang="de">Ich brauche eine Krankschreibung für meinen Arbeitgeber.</span> <span class="en">I need a sick note for my employer.</span></li>
        <li><span class="de" lang="de">Wie oft soll ich das Medikament nehmen?</span> <span class="en">How often should I take the medication?</span></li>
        <li><span class="de" lang="de">Ich möchte den Termin gern verschieben. Haben Sie nächste Woche etwas frei?</span> <span class="en">I'd like to move the appointment. Is anything free next week?</span></li>
      </ul></div>
    </div>
  </div>
`;
