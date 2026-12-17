// Caratteristiche delle domande estratte per la prova: quanto sono lunghe, quanto le opzioni errate
// somigliano alla corretta e quante si scartano a colpo d'occhio. Calcolate sul sorteggio, non sui file.
import { escapeHtml } from "../../utils.js";

// Soglie usate nelle metriche (le stesse della revisione delle banche quesiti)
const LONG_PROMPT_WORDS = 45;
const SIMILARITY_THRESHOLD = 0.15;

const STOP_WORDS = new Set(
  "the a an and or to of in for on with so that this is it as by be from its their each any all not are can when then than into only at use uses using which what who has have".split(
    " ",
  ),
);

const wordCount = (text) => text.split(/\s+/).filter(Boolean).length;

// Parole significative di un testo: minuscole, senza parole vuote né parole di due lettere
function tokens(text) {
  return new Set((text.toLowerCase().match(/[a-z_`]+/g) || []).filter((w) => w.length > 2 && !STOP_WORDS.has(w)));
}

function jaccard(a, b) {
  let shared = 0;
  for (const word of a) if (b.has(word)) shared += 1;
  const union = a.size + b.size - shared;
  return union ? shared / union : 0;
}

function percent(count, total) {
  return total ? Math.round((100 * count) / total) : 0;
}

// Percentuali di domande: testo lungo, opzione errata simile alla corretta, opzione di comodo
export function measureQuestions(questions) {
  let longPrompts = 0;
  let similar = 0;
  let giveaways = 0;
  for (const question of questions) {
    if (wordCount(question.prompt) >= LONG_PROMPT_WORDS) longPrompts += 1;
    const correct = question.options.find((option) => option.letter === question.correctLetter);
    const correctTokens = tokens(correct.text);
    const wrong = question.options.filter((option) => option !== correct).map((option) => tokens(option.text));
    if (Math.max(...wrong.map((set) => jaccard(correctTokens, set))) >= SIMILARITY_THRESHOLD) similar += 1;
    if (wrong.some((set) => [...set].every((word) => !correctTokens.has(word)))) giveaways += 1;
  }
  const total = questions.length;
  return {
    longPrompts: percent(longPrompts, total),
    similar: percent(similar, total),
    giveaways: percent(giveaways, total),
  };
}

function rowHtml(name, group, className = "") {
  const measured = measureQuestions(group);
  return `<tr class="${className}"><th scope="row">${escapeHtml(name)}</th><td>${group.length}</td><td>${measured.longPrompts}%</td><td>${measured.similar}%</td><td>${measured.giveaways}%</td></tr>`;
}

// Tabella con una riga per scenario sorteggiato e una riga di totale
export function drawStatsTableHtml(scenarios, questions) {
  const rows = scenarios
    .map((scenario) =>
      rowHtml(
        scenario,
        questions.filter((question) => question.scenario === scenario),
      ),
    )
    .join("");
  return `<div class="table-scroll"><table class="stats-table bank-stats-table">
    <thead><tr><th scope="col">Scenario</th><th scope="col">Domande</th><th scope="col">Parole nel testo</th><th scope="col">Somiglianza risposte</th><th scope="col">Opzioni di comodo</th></tr></thead>
    <tbody>${rows}${rowHtml("Totale", questions, "bank-stats-total")}</tbody>
  </table></div>`;
}

// Spiegazione delle tre colonne, come elenco da inserire in un <ul>
export function drawStatsNotesHtml() {
  return `<li><strong>Parole nel testo:</strong> domande la cui situazione supera le ${LONG_PROMPT_WORDS} parole, escluso il paragrafo comune dello scenario. Più alta, più vincoli da leggere.</li>
      <li><strong>Somiglianza risposte:</strong> domande con almeno un’opzione errata che condivide buona parte delle parole significative con quella corretta (quasi giusta). Più alta, più difficile distinguerle.</li>
      <li><strong>Opzioni di comodo:</strong> domande con almeno un’opzione errata che non ha nessuna parola significativa in comune con la corretta, quindi scartabile a colpo d’occhio. Più bassa, più difficile il test.</li>`;
}
