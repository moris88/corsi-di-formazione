// Archiviazione locale: sessione in corso e storico degli esiti
import { DIFFICULTY_KEY, DIFFICULTY_LEVELS, HISTORY_KEY, STORAGE_KEY, state } from "./state.js";

// Ultimo livello scelto dall'utente, se ancora valido
export function loadDifficulty() {
  try {
    const level = localStorage.getItem(DIFFICULTY_KEY);
    return DIFFICULTY_LEVELS.includes(level) ? level : null;
  } catch {
    return null;
  }
}

export function saveDifficulty(level) {
  try {
    localStorage.setItem(DIFFICULTY_KEY, level);
  } catch {
    /* La simulazione resta utilizzabile anche senza archiviazione locale. */
  }
}

export function safeStorageGet() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
  } catch {
    return null;
  }
}

export function safeStorageSet(value) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  } catch {
    /* La simulazione resta utilizzabile anche senza archiviazione locale. */
  }
}

export function safeStorageRemove() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* La simulazione resta utilizzabile anche senza archiviazione locale. */
  }
}

export function loadHistory() {
  try {
    const history = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
    return Array.isArray(history) ? history : [];
  } catch {
    return [];
  }
}

export function saveHistory(history) {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  } catch {
    /* La simulazione resta utilizzabile anche senza archiviazione locale. */
  }
}

export function saveExam() {
  if (state.exam) safeStorageSet(state.exam);
}
