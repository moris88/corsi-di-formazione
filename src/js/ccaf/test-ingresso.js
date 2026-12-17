// Punto d'ingresso del test d'ingresso: stato delle risposte e navigazione; correzione in ./test-ingresso/scoring.js

import { questions } from "./test-ingresso/questions.js";
import { evaluateTest } from "./test-ingresso/scoring.js";
import { renderIntro, renderQuestion, renderResult } from "./test-ingresso/view.js";

const app = document.querySelector("#app");
// answers[i]: opzione scelta per la domanda i, null se non ancora risposta
let answers = [];
let current = 0;
let phase = "intro";

function render() {
  if (phase === "intro") app.innerHTML = renderIntro();
  if (phase === "question") app.innerHTML = renderQuestion(current, answers[current] ?? null);
  if (phase === "result") app.innerHTML = renderResult(evaluateTest(answers));
  app.querySelector("h1, h2")?.setAttribute("tabindex", "-1");
  app.querySelector("h1, h2")?.focus();
}

function start() {
  answers = Array(questions.length).fill(null);
  current = 0;
  phase = "question";
  render();
}

app.addEventListener("click", (event) => {
  const target = event.target.closest("[data-action]");
  if (!target) return;
  const action = target.dataset.action;
  if (action === "start" || action === "restart") start();
  if (action === "choose") {
    answers[current] = Number(target.dataset.option);
    render();
  }
  if (action === "prev" && current > 0) {
    current -= 1;
    render();
  }
  if (action === "next" && answers[current] !== null) {
    if (current < questions.length - 1) {
      current += 1;
      render();
    } else {
      phase = "result";
      render();
    }
  }
});

render();
