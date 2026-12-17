// Animazione di sorteggio prima della prova: scorre i 6 scenari e poi evidenzia i 4 scelti
import { escapeHtml } from "../../utils.js";
import { drawExam } from "./drawExam.js";
import { showDrawSummary } from "./drawSummary.js";
import { announce, QUESTIONS_PER_SCENARIO, SCENARIOS_PER_EXAM, state } from "./state.js";

const TICKS = 18;
const TICK_MS = 90;

// Calcola il sorteggio in state.draw e mostra l'animazione; a fine animazione chiama onDone
export function playScenarioDraw(onDone) {
  const names = [...new Set(state.questionBank.map((question) => question.scenario))];
  state.draw = drawExam(state.questionBank);
  const chosen = state.draw.scenarios;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const overlay = document.createElement("div");
  overlay.className = "exam-launch scenario-draw is-running";
  overlay.setAttribute("role", "status");
  overlay.setAttribute("aria-live", "polite");
  overlay.innerHTML = `
    <div class="launch-card">
      <p class="launch-eyebrow">Sorteggio degli scenari</p>
      <ul class="scenario-draw-list">${names.map((name) => `<li data-scenario="${escapeHtml(name)}">${escapeHtml(name)}</li>`).join("")}</ul>
      <p class="scenario-draw-note">${SCENARIOS_PER_EXAM} scenari su ${names.length} · ${QUESTIONS_PER_SCENARIO} domande per scenario</p>
    </div>`;
  document.body.append(overlay);
  const items = [...overlay.querySelectorAll(".scenario-draw-list li")];

  const reveal = () => {
    items.forEach((item) => {
      const selected = chosen.includes(item.dataset.scenario);
      item.classList.remove("is-spinning");
      item.classList.toggle("is-chosen", selected);
      item.classList.toggle("is-out", !selected);
    });
    announce(`Scenari scelti: ${chosen.join(", ")}.`);
    setTimeout(
      () => {
        // Il riepilogo sostituisce l'animazione; la prova parte solo dal suo pulsante
        overlay.remove();
        showDrawSummary(onDone);
      },
      reduced ? 0 : 1600,
    );
  };

  if (reduced) {
    reveal();
    return;
  }
  let tick = 0;
  const timer = setInterval(() => {
    items.forEach((item) => {
      item.classList.remove("is-spinning");
    });
    items[Math.floor(Math.random() * items.length)].classList.add("is-spinning");
    tick++;
    if (tick >= TICKS) {
      clearInterval(timer);
      reveal();
    }
  }, TICK_MS);
}
