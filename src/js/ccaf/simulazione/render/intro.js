// Schermata iniziale (selezione del test, storico) e schermata delle statistiche
import { escapeHtml } from "../../../utils.js";
import { applyStatsBars, renderStats } from "../../simulazione-stats.js";
import { setFocusMode } from "../focus.js";
import {
  app,
  DEFAULT_DURATION_MINUTES,
  DIFFICULTY_LEVELS,
  DIFFICULTY_NAMES,
  EXAM_SIZE,
  SCENARIOS_PER_EXAM,
  state,
  timedMode,
  topStatus,
} from "../state.js";
import { loadHistory } from "../storage.js";

function renderHistory() {
  const history = loadHistory();
  if (!history.length) return "";
  const rows = history
    .map((entry) => {
      const percentage = ((entry.correct / entry.total) * 100).toFixed(1);
      const date = new Date(entry.date).toLocaleString("it-IT", { dateStyle: "short", timeStyle: "short" });
      return `<li><span><span class="history-meta">${escapeHtml(date)}</span><br>${escapeHtml(entry.title)}</span><span class="history-score ${entry.passed ? "passed" : "not-passed"}">${entry.score ? `${entry.score}/1000 · ` : ""}${percentage}%</span></li>`;
    })
    .join("");
  return `<section class="history-box" aria-labelledby="history-title">
        <h3 id="history-title">Esiti precedenti</h3>
        <ul class="history-list">${rows}</ul>
        <div class="history-actions">
          <button class="button secondary" type="button" data-action="show-stats">Statistiche di studio</button>
          <button class="history-clear" type="button" data-action="clear-history">Cancella lo storico</button>
        </div>
      </section>`;
}

export function renderStatsScreen() {
  const history = loadHistory();
  if (!history.length) return;
  setFocusMode(false);
  if (topStatus) topStatus.textContent = "Statistiche";
  app.innerHTML = renderStats(history);
  applyStatsBars(app);
  window.scrollTo({ top: 0 });
}

function difficultyBadge() {
  if (!state.sourceReady) return "—";
  const level = state.testDifficulty;
  const name = DIFFICULTY_NAMES[level] || "Custom";
  return `<span class="difficulty-tag" data-level="${DIFFICULTY_NAMES[level] ? level : "custom"}">${name}</span>`;
}

export function renderIntro() {
  const { sourceReady, sourceError, testDurationMinutes, testDifficulty } = state;
  setFocusMode(false);
  if (topStatus) topStatus.textContent = "Simulazione d’esame";
  app.innerHTML = `
  <section class="screen intro-layout${testDifficulty === "inferno" ? " is-inferno" : ""}" aria-labelledby="page-title">
    ${testDifficulty === "inferno" ? `<div class="guide-embers" aria-hidden="true">${"<i></i>".repeat(18)}</div>` : ""}
    <div class="intro-copy-block">
      <div class="eyebrow">Sessione di simulazione</div>
      <h1 id="page-title">Simulazione<br><span>d’esame</span></h1>
      <p class="intro-copy">${escapeHtml(state.testTitle)} · una prova di preparazione con quesiti a scelta multipla.</p>
      <div class="stats" aria-label="Riepilogo della prova">
        <div class="stat"><strong>${sourceReady ? EXAM_SIZE : "—"}</strong><span>Domande</span></div>
        <div class="stat"><strong>${timedMode ? `${sourceReady ? testDurationMinutes : DEFAULT_DURATION_MINUTES}′` : "∞"}</strong><span>Tempo disponibile</span></div>
        <div class="stat"><strong>4</strong><span>Opzioni per quesito</span></div>
      </div>
      <button class="button" type="button" data-action="show-guide" ${sourceReady ? "" : "disabled"}>
        Inizia la simulazione <span aria-hidden="true">→</span>
      </button>
    </div>
    <aside class="exam-panel" aria-label="Dettagli della prova">
      <div class="panel-kicker">Formato della sessione</div>
      <h2 class="panel-title">Condizioni d’esame</h2>
      <ul class="exam-facts">
        <li><span>Durata</span><strong>${timedMode ? `${sourceReady ? testDurationMinutes : DEFAULT_DURATION_MINUTES} minuti` : "Senza limite"}</strong></li>
        <li><span>Quesiti</span><strong>${sourceReady ? EXAM_SIZE : "—"}, ordine casuale</strong></li>
        <li><span>Scenari</span><strong>${SCENARIOS_PER_EXAM} su 6, estratti all’avvio</strong></li>
        <li><span>Risposte</span><strong>Una scelta per domanda</strong></li>
        <li><span>Correzione</span><strong>Al termine della prova</strong></li>
        <li><span>Difficoltà</span><strong>${difficultyBadge()}</strong></li>
      </ul>
      <div class="source-line" role="status">
        <span class="source-dot ${sourceReady ? "ready" : sourceError ? "error" : ""}" aria-hidden="true"></span>
        <span id="source-status">${escapeHtml(state.sourceMessage)}</span>
      </div>
      ${sourceError ? `<p class="source-error">${escapeHtml(sourceError)}</p>` : ""}
      <div class="source-actions">
        <label class="preset-select-label"><span>Difficoltà</span><select id="difficulty-select" aria-label="Seleziona la difficoltà della prova">${DIFFICULTY_LEVELS.map(
          (level) =>
            `<option value="${level}" ${state.difficulty === level ? "selected" : ""}>${DIFFICULTY_NAMES[level]}</option>`,
        ).join("")}</select></label>
        <button class="settings-button" type="button" data-action="open-levels" aria-label="Spiegazione dei livelli di difficoltà" title="Spiegazione dei livelli di difficoltà">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>
        </button>
      </div>
      ${renderHistory()}
    </aside>
  </section>`;
}
