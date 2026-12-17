// Rendering delle schermate del test d'ingresso (HTML generato dal codice, nessuno stile inline)
import { escapeHtml } from "../../utils.js";
import { slugify } from "../studio/markdown.js";
import { MAX_ERRORS_TO_SKIP, questions } from "./questions.js";

const PREREQUISITES_DOC = "prerequisiti";

// Link alla sezione del pre-corso da ripassare
export function sectionLink(section) {
  return `studio.html?doc=${PREREQUISITES_DOC}#${encodeURIComponent(slugify(section))}`;
}

export function renderIntro() {
  return `
    <section class="entry-card">
      <h1>Test d'ingresso</h1>
      <p>Questo test verifica se conosci già i concetti di base che il corso dà per scontati. Ti servirà a capire se puoi passare direttamente ai domini oppure se conviene ripassare il pre-corso.</p>
      <ul class="entry-rules">
        <li><b>${questions.length} domande</b> a scelta multipla, una alla volta.</li>
        <li>Nessun tempo limite e nessuna risposta corretta mostrata durante il test.</li>
        <li>Se sbagli <b>più di ${MAX_ERRORS_TO_SKIP} domande</b>, il risultato ti consiglia di ripassare il pre-corso.</li>
      </ul>
      <button type="button" class="button" data-action="start">Inizia il test</button>
    </section>`;
}

export function renderQuestion(index, chosen) {
  const item = questions[index];
  const options = item.options
    .map(
      (option, optionIndex) => `
        <li>
          <button type="button" class="entry-option" data-action="choose" data-option="${optionIndex}" aria-pressed="${chosen === optionIndex}">
            <span class="entry-letter">${String.fromCharCode(65 + optionIndex)}</span>${escapeHtml(option)}
          </button>
        </li>`,
    )
    .join("");
  const isLast = index === questions.length - 1;
  return `
    <section class="entry-card" aria-labelledby="entry-question">
      <progress class="entry-meter" max="${questions.length}" value="${index}"></progress>
      <p class="entry-count">Domanda ${index + 1} di ${questions.length}</p>
      <h2 id="entry-question">${escapeHtml(item.question)}</h2>
      <ol class="entry-options">${options}</ol>
      <div class="entry-nav">
        <button type="button" class="button secondary" data-action="prev" ${index === 0 ? "disabled" : ""}>Indietro</button>
        <button type="button" class="button" data-action="next" ${chosen === null ? "disabled" : ""}>${isLast ? "Concludi il test" : "Avanti"}</button>
      </div>
    </section>`;
}

export function renderResult(result) {
  const verdict = result.canSkip
    ? `<p class="entry-verdict is-ok"><b>Puoi passare direttamente ai domini.</b> Hai commesso ${result.wrong.length} errori su ${result.total}, entro la soglia di ${MAX_ERRORS_TO_SKIP}.</p>`
    : `<p class="entry-verdict is-review"><b>Ripassa il pre-corso prima di studiare i domini.</b> Hai commesso ${result.wrong.length} errori su ${result.total} (soglia: ${MAX_ERRORS_TO_SKIP}).</p>`;
  const reviewList = result.sections.length
    ? `<h2>Sezioni da ripassare</h2><ul class="entry-sections">${result.sections
        .map((section) => `<li><a href="${sectionLink(section)}">${escapeHtml(section)}</a></li>`)
        .join("")}</ul>`
    : `<p>Nessun errore: ottimo lavoro.</p>`;
  const wrongList = result.wrong.length
    ? `<h2>Domande sbagliate</h2><ol class="entry-wrong">${result.wrong
        .map(({ item, chosen }) => {
          const given = chosen === null ? "non risposta" : escapeHtml(item.options[chosen]);
          return `
          <li>
            <p class="entry-wrong-q"><b>${escapeHtml(item.question)}</b></p>
            <p>La tua risposta: <span class="entry-bad">${given}</span></p>
            <p>Risposta corretta: <span class="entry-good">${escapeHtml(item.options[item.answer])}</span></p>
            <p class="entry-explain">${escapeHtml(item.explanation)}</p>
            <p><a href="${sectionLink(item.section)}">Ripassa: ${escapeHtml(item.section)}</a></p>
          </li>`;
        })
        .join("")}</ol>`
    : "";
  const next = result.canSkip
    ? `<a class="button" href="studio.html?doc=appunti-domain-1">Vai al Dominio 1</a>`
    : `<a class="button" href="studio.html?doc=${PREREQUISITES_DOC}">Ripassa il pre-corso</a>`;
  return `
    <section class="entry-card">
      <h1>Risultato del test</h1>
      <p class="entry-score">${result.correct} / ${result.total}</p>
      ${verdict}
      ${reviewList}
      <div class="entry-nav">
        ${next}
        <button type="button" class="button secondary" data-action="restart">Rifai il test</button>
      </div>
      ${wrongList}
    </section>`;
}
