// Caricamento delle domande della simulazione (Markdown unico per difficoltà) e ripresa della prova salvata
import { bankLoaderHtml } from "../../loader.js";
import { finishExam } from "./exam.js";
import { resumeFullscreen } from "./focus.js";
import { hashSource, parseDifficultyBank } from "./parser.js";
import { renderExam } from "./render/exam.js";
import { renderIntro } from "./render/intro.js";
import { app, DEFAULT_DURATION_MINUTES, DIFFICULTY_LEVELS, SIMULATION_FILE, state } from "./state.js";
import { loadDifficulty, safeStorageGet, safeStorageRemove, saveDifficulty } from "./storage.js";

// Riprende la prova salvata se le sue domande esistono ancora nella banca caricata
function tryResume() {
  const saved = safeStorageGet();
  if (saved?.status !== "active" || saved.sourceFingerprint !== state.sourceFingerprint) return false;
  if (!Array.isArray(saved.order) || saved.order.length === 0) return false;
  const ids = new Set(state.questionBank.map((question) => question.id));
  const valid = saved.order.every(
    (item) => ids.has(Number(item.id)) && Array.isArray(item.optionOrder) && item.optionOrder.length === 4,
  );
  if (!valid) return false;
  state.exam = saved;
  state.totalQuestions = saved.order.length;
  if (state.exam.deadline && state.exam.deadline <= Date.now()) {
    finishExam(true);
  } else {
    renderExam();
    resumeFullscreen();
  }
  return true;
}

// Dopo ogni caricamento: ripresa della prova oppure schermata iniziale
function afterLoad() {
  if (tryResume()) return;
  // Prova salvata non riprendibile (banca cambiata o assente): va eliminata, altrimenti
  // theme.js continuerebbe a riportare su questa pagina
  const saved = safeStorageGet();
  if (!state.exam && saved?.status === "active") safeStorageRemove();
  renderIntro();
}

// Imposta il livello scelto: le domande disponibili sono quelle del livello, il sorteggio avviene all'avvio
export function selectDifficulty(level) {
  state.difficulty = level;
  state.testDifficulty = level;
  state.questionBank = state.difficultyBank[level];
  state.draw = null;
  state.sourceReady = true;
  state.sourceError = "";
  state.sourceMessage = `${state.questionBank.length} domande disponibili per il livello scelto`;
}

// Carica il Markdown unico con tutte le difficoltà e riprende la prova se ce n'è una in corso
export async function loadSimulationBank() {
  state.sourceReady = false;
  state.sourceError = "";
  state.sourceMessage = "Caricamento delle domande…";
  app.innerHTML = bankLoaderHtml("Preparo la simulazione", "Domande per difficoltà");
  try {
    // Durata minima, così l'animazione si vede anche quando il file arriva subito
    const [response] = await Promise.all([
      fetch(new URL(SIMULATION_FILE, window.location.href), { cache: "no-store" }),
      new Promise((resolve) => setTimeout(resolve, 1200)),
    ]);
    if (!response.ok) throw new Error(`Risposta HTTP ${response.status}`);
    const raw = await response.text();
    state.difficultyBank = parseDifficultyBank(raw);
    state.sourceFingerprint = hashSource(raw);
    state.testTitle = "Simulazione CCAR-F";
    state.testDurationMinutes = DEFAULT_DURATION_MINUTES;
    state.durationMs = DEFAULT_DURATION_MINUTES * 60 * 1000;
    selectDifficulty(state.difficulty);
    afterLoad();
  } catch (_error) {
    state.sourceReady = false;
    state.sourceMessage = "Banca quesiti non caricata";
    state.sourceError = "Non è stato possibile caricare le domande della simulazione. Ricarica la pagina.";
    renderIntro();
  }
}

// Cambio di livello dalla schermata iniziale
export function chooseDifficulty(level) {
  if (!DIFFICULTY_LEVELS.includes(level)) return;
  state.difficulty = level;
  saveDifficulty(level);
  if (state.difficultyBank) {
    selectDifficulty(level);
    renderIntro();
  } else {
    loadSimulationBank();
  }
}

// All'avvio: se c'è una prova in corso si ricarica la sua banca (la ripresa avviene in afterLoad)
export function loadFromWorkspace() {
  // Livello dell'ultima visita; una prova in corso ha la precedenza sul livello salvato
  const storedLevel = loadDifficulty();
  if (storedLevel) state.difficulty = storedLevel;
  const saved = safeStorageGet();
  if (
    saved?.status === "active" &&
    saved.source?.file === SIMULATION_FILE &&
    DIFFICULTY_LEVELS.includes(saved.source.difficulty)
  ) {
    state.difficulty = saved.source.difficulty;
  }
  loadSimulationBank();
}
