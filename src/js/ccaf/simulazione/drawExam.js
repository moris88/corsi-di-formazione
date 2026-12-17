// Sorteggio della prova: 4 scenari su 6 a caso, poi 15 domande casuali per ciascuno scenario
import { shuffle } from "../../utils.js";
import { QUESTIONS_PER_SCENARIO, SCENARIOS_PER_EXAM } from "./state.js";

// Restituisce { scenarios, questions } presi dal livello scelto
export function drawExam(pool) {
  const names = [...new Set(pool.map((question) => question.scenario))];
  const scenarios = shuffle(names).slice(0, SCENARIOS_PER_EXAM);
  const questions = scenarios.flatMap((scenario) =>
    shuffle(pool.filter((question) => question.scenario === scenario)).slice(0, QUESTIONS_PER_SCENARIO),
  );
  return { scenarios, questions: shuffle(questions) };
}
