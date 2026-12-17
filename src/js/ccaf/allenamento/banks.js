import { SIMULATION_FILE } from "./constants.js";
import { parseQuestionBank } from "./parser.js";
import { app, state } from "./state.js";
import { loadTheory } from "./theory.js";

// Carica il file unico con tutte le domande, per difficoltà
export async function loadAllBanks() {
  loadTheory();
  try {
    const response = await fetch(new URL(SIMULATION_FILE, window.location.href), { cache: "no-store" });
    if (!response.ok) throw new Error(String(response.status));
    state.pool = parseQuestionBank(await response.text());
  } catch {
    state.pool = [];
  }
  const counter = app.querySelector("#loader-count");
  if (counter) counter.textContent = `${state.pool.length} domande`;
  if (!state.pool.length)
    state.loadError =
      "Nessuna banca quesiti trovata. Apri la pagina tramite il server locale (il file delle domande deve essere raggiungibile).";
  state.count = Math.min(state.count, state.pool.length || state.count);
}

export function scenarios() {
  return [...new Set(state.pool.map((q) => q.scenario))].sort();
}

// "casuale" = tutte le domande, anche quelle senza difficoltà assegnata
export function difficultyPool() {
  return state.difficultyChoice === "casuale"
    ? state.pool
    : state.pool.filter((q) => q.difficulty === state.difficultyChoice);
}

export function filteredPool() {
  return difficultyPool().filter((q) => !state.excludedScenarios.has(q.scenario));
}
