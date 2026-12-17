// Correzione del test d'ingresso: funzione pura, senza accesso al DOM
import { MAX_ERRORS_TO_SKIP, questions } from "./questions.js";

// answers[i] è l'indice dell'opzione scelta per la domanda i, oppure null se non risposta
export function evaluateTest(answers) {
  const wrong = [];
  questions.forEach((item, index) => {
    if (answers[index] !== item.answer) {
      wrong.push({ index, item, chosen: answers[index] });
    }
  });
  const sections = [...new Set(wrong.map(({ item }) => item.section))];
  return {
    total: questions.length,
    correct: questions.length - wrong.length,
    wrong,
    sections,
    canSkip: wrong.length <= MAX_ERRORS_TO_SKIP,
  };
}
