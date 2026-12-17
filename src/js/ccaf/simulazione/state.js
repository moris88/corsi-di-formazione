// Costanti, riferimenti al DOM e stato condiviso della simulazione.
// Lo stato mutabile è in un unico oggetto: i binding ES importati sono in sola lettura.

export const DEFAULT_DURATION_MINUTES = 120;
export const STORAGE_KEY = "ccaf-simulation-session-v1";
export const HISTORY_KEY = "ccaf-simulation-history-v1";
export const DIFFICULTY_KEY = "ccaf-simulation-difficulty-v1";
export const HISTORY_LIMIT = 30;
// Markdown unico con tutte le domande, raggruppate per sezioni "## Difficoltà: <livello>"
export const SIMULATION_FILE = "../../assets/ccaf/questions/Domande per difficolta - Claude Certified Architect.md";
export const DIFFICULTY_LEVELS = ["facile", "medio", "difficile", "avanzato", "inferno"];
export const SCENARIOS_PER_EXAM = 4;
export const QUESTIONS_PER_SCENARIO = 15;
export const EXAM_SIZE = SCENARIOS_PER_EXAM * QUESTIONS_PER_SCENARIO;

// Badge della difficoltà come nella legenda del popup; i test importati sono sempre "Custom"
export const DIFFICULTY_NAMES = {
  facile: "Facile",
  medio: "Medio",
  difficile: "Difficile",
  avanzato: "Avanzato",
  inferno: "Inferno",
};

export const timedMode = true;

export const app = document.querySelector("#app");
export const topStatus = document.querySelector("#top-status");
export const announcer = document.querySelector("#announcer");

export const state = {
  totalQuestions: 0,
  durationMs: DEFAULT_DURATION_MINUTES * 60 * 1000,
  // Livello scelto dall'utente
  difficulty: "facile",
  // Banche per livello (dal Markdown unico) e sorteggio della prova in attesa di iniziare
  difficultyBank: null,
  draw: null,
  questionBank: [],
  testTitle: "Simulazione CCAR-F",
  testDurationMinutes: DEFAULT_DURATION_MINUTES,
  testDifficulty: "",
  sourceFingerprint: "",
  sourceReady: false,
  sourceMessage: "Caricamento banca quesiti…",
  sourceError: "",
  exam: null,
  completedExam: null,
  tickHandle: null,
  reviewFilter: "all",
  launching: false,
  levelsDialog: null,
};

export function announce(message) {
  announcer.textContent = message;
}
