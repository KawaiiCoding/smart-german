// "Spot the pattern": the learner sees examples and infers the rule before it is explained.
// Keyed by lesson index. Not scored; it exists to make the explanation land.
export interface Spot { ex: [de: string, en: string][]; q: string; opts: string[]; a: number }

export const SPOT: Record<number, Spot> = {
  0: { ex: [["Ich komme aus {country}.", "I come from {countryEn}."], ["Heute lerne ich Deutsch.", "Today I am learning German."], ["In {city} wohne ich seit {year}.", "I have lived in {city} since {year}."]],
    q: "Find the verb in each sentence. Where does it sit?", opts: ["Always in second position", "Always right after ich", "Always at the end"], a: 0 },
  1: { ex: [["Wo wohnen Sie?", "Where do you live?"], ["Was machen Sie?", "What do you do?"], ["Wohnen Sie in {city}?", "Do you live in {city}?"], ["Sprechen Sie Englisch?", "Do you speak English?"]],
    q: "What turns a statement into a yes/no question?", opts: ["The verb moves to the front", "Sie moves to the front", "Nothing changes except the voice"], a: 0 },
  2: { ex: [["Ich arbeite heute.", "I am working today."], ["Heute arbeite ich.", "Today I am working."], ["Morgen arbeite ich nicht.", "Tomorrow I am not working."]],
    q: "When a time word takes the first slot, what happens to ich?", opts: ["It moves behind the verb", "It stays in front of the verb", "It is dropped"], a: 0 },
  3: { ex: [["Ich muss heute arbeiten.", "I have to work today."], ["Ich kann morgen kommen.", "I can come tomorrow."], ["Ich möchte einen Termin machen.", "I would like to make an appointment."]],
    q: "Where does the action verb (arbeiten, kommen, machen) go?", opts: ["To the very end, unchanged", "Directly after muss / kann / möchte", "To the first slot"], a: 0 },
  4: { ex: [["Ich habe Deutsch gelernt.", "I learned German."], ["Ich habe viel gearbeitet.", "I worked a lot."], ["Ich bin nach {city} gekommen.", "I came to {city}."], ["Ich bin zu Hause geblieben.", "I stayed at home."]],
    q: "Two sentences use bin instead of habe. What do those two have in common?", opts: ["They are about where you go or stay, not about doing something", "They are about a longer time ago", "Their verbs end in -t"], a: 0 },
  5: { ex: [["anrufen → Ich rufe Sie an.", "to call → I will call you."], ["ausfüllen → Ich fülle das Formular aus.", "to fill in → I am filling in the form."], ["anfangen → Der Kurs fängt morgen an.", "to start → The course starts tomorrow."]],
    q: "What happens to the front part of these verbs?", opts: ["It splits off and goes to the end", "It disappears", "It moves to the first slot"], a: 0 },
  6: { ex: [["Der Termin ist morgen. — Ich habe den Termin.", "The appointment is tomorrow. — I have the appointment."], ["Die Rechnung ist hier. — Ich habe die Rechnung.", "The bill is here. — I have the bill."], ["Das Formular ist neu. — Ich habe das Formular.", "The form is new. — I have the form."]],
    q: "Which word for “the” changes when the thing becomes what you have?", opts: ["Only der, which becomes den", "All three change", "Only die changes"], a: 0 },
  7: { ex: [["der Bus → mit dem Bus", "by bus"], ["die U-Bahn → mit der U-Bahn", "by underground"], ["das Auto → mit dem Auto", "by car"]],
    q: "What does mit do to the word for “the”?", opts: ["der and das become dem, die becomes der", "Nothing", "Everything becomes den"], a: 0 },
  8: { ex: [["Ich lebe hier. → …, weil ich hier lebe.", "I live here. → … because I live here."], ["Ich bin krank. → …, weil ich krank bin.", "I am ill. → … because I am ill."]],
    q: "What does weil do to the sentence?", opts: ["It sends the verb to the end", "It swaps the person and the verb", "It removes the verb"], a: 0 },
  9: { ex: [["um zehn Uhr · um halb neun", "at ten o'clock · at half past eight"], ["am Montag · am 3. Mai", "on Monday · on 3 May"], ["im Januar · im Sommer", "in January · in summer"]],
    q: "Which little word goes with what?", opts: ["um + clock time, am + day or date, im + month or season", "um + day, am + month, im + clock time", "They are interchangeable"], a: 0 },
  10: { ex: [["Ich habe seit drei Tagen Fieber.", "I have had a fever for three days."], ["Ich wohne seit {year} in {city}.", "I have lived in {city} since {year}."], ["Ich lerne seit einem Jahr Deutsch.", "I have been learning German for a year."]],
    q: "English says \"have had\", \"have lived\". Which verb form does German use with seit?", opts: ["The normal now-form (habe, wohne, lerne)", "The past form with ge-", "A future form"], a: 0 },
  11: { ex: [["Ich bin krank, deshalb bleibe ich zu Hause.", "I am ill, so I am staying at home."], ["Es regnet. Trotzdem gehe ich raus.", "It is raining. I am going out anyway."], ["Außerdem habe ich keine Zeit.", "Besides, I have no time."]],
    q: "What comes directly after deshalb, trotzdem and außerdem?", opts: ["The verb", "The person", "A comma"], a: 0 },
  12: { ex: [["warten auf den Bus", "to wait for the bus"], ["sich freuen auf den Urlaub", "to look forward to the holiday"], ["sich kümmern um den Antrag", "to take care of the application"], ["denken an den Termin", "to think of the appointment"]],
    q: "All four are der-words. Which form follows these fixed chunks?", opts: ["den — the target form", "dem — the with / at form", "der — unchanged"], a: 0 },
};
