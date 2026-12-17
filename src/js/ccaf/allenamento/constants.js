// Il file unico con tutte le domande, raggruppate per difficoltà (sezioni "## Difficoltà: <livello>")
export const SIMULATION_FILE = "../../assets/ccaf/questions/Domande per difficolta - Claude Certified Architect.md";
export const PRESETS = [5, 10, 20, 30, 60];
export const MAX_QUESTIONS = PRESETS[PRESETS.length - 1];
export const MARATHON_MS = 2 * 60000;
export const EXTRA_PRESETS = [5, 10, 20];

// Difficoltà delle domande (come nelle etichette di simulazione.html)
export const DIFFICULTIES = ["inferno", "avanzato", "difficile", "medio", "facile"];
export const DIFFICULTY_LABELS = {
  casuale: "Casuale (tutti)",
  inferno: "Inferno",
  avanzato: "Avanzato",
  difficile: "Difficile",
  medio: "Medio",
  facile: "Facile",
};
