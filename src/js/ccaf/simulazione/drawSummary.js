// Riepilogo della prova sorteggiata, mostrato prima della prima domanda: scenari scelti e caratteristiche delle domande
import { escapeHtml } from "../../utils.js";
import { drawStatsNotesHtml, drawStatsTableHtml } from "./drawStats.js";
import { DIFFICULTY_NAMES, state } from "./state.js";

// Mostra il riepilogo di state.draw; il pulsante chiude il riepilogo e chiama onStart
export function showDrawSummary(onStart) {
  const { scenarios, questions } = state.draw;
  const level = DIFFICULTY_NAMES[state.difficulty] || state.difficulty;
  const overlay = document.createElement("div");
  overlay.className = "draw-summary";
  overlay.innerHTML = `
    <section class="draw-summary-card" role="dialog" aria-modal="true" aria-labelledby="draw-summary-title">
      <p class="launch-eyebrow">Prova pronta · livello ${escapeHtml(level)}</p>
      <h2 id="draw-summary-title" class="draw-summary-title">${questions.length} domande su ${scenarios.length} scenari</h2>
      <ul class="draw-summary-scenarios">${scenarios.map((scenario) => `<li>${escapeHtml(scenario)}</li>`).join("")}</ul>
      <h3>Caratteristiche delle domande estratte</h3>
      ${drawStatsTableHtml(scenarios, questions)}
      <ul class="bank-stats-notes">${drawStatsNotesHtml()}</ul>
      <div class="draw-summary-actions"><button class="button" type="button" data-start>Inizia la prova <span aria-hidden="true">→</span></button></div>
    </section>`;
  const start = overlay.querySelector("[data-start]");
  start.addEventListener("click", () => {
    overlay.remove();
    onStart();
  });
  document.body.append(overlay);
  start.focus();
}
