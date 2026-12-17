// Popup dell'icona "i": spiega i livelli di difficoltà. Creato una volta, contenuto rigenerato a ogni apertura.
import { state } from "./state.js";

export function openLevelsDialog() {
  if (!state.levelsDialog) {
    const levelsDialog = document.createElement("dialog");
    state.levelsDialog = levelsDialog;
    levelsDialog.className = "site-dialog levels-dialog";
    levelsDialog.setAttribute("aria-labelledby", "levels-dialog-title");
    document.body.append(levelsDialog);
    levelsDialog.addEventListener("click", (event) => {
      if (event.target === levelsDialog) levelsDialog.close();
    });
  }
  state.levelsDialog.innerHTML = `
    <div class="site-dialog-body">
      <h2 class="site-dialog-title" id="levels-dialog-title">Livelli di difficoltà</h2>
      <p class="site-dialog-message">Ogni prova pesca 60 domande dal livello scelto: 4 scenari su 6, scelti a caso, con 15 domande per scenario. Prima di iniziare vedi le caratteristiche delle domande estratte.</p>
      <dl class="difficulty-legend">
        <div><dt><span class="difficulty-tag" data-level="facile">Facile</span></dt><dd>Concetti di base, una risposta chiaramente migliore delle altre.</dd></div>
        <div><dt><span class="difficulty-tag" data-level="medio">Medio</span></dt><dd>Scenari realistici con distrattori plausibili su un singolo concetto.</dd></div>
        <div><dt><span class="difficulty-tag" data-level="difficile">Difficile</span></dt><dd>Più concetti insieme, trappole tipiche d’esame, opzioni simili tra loro.</dd></div>
        <div><dt><span class="difficulty-tag" data-level="avanzato">Avanzato</span></dt><dd>Vicino all’esame reale: più vincoli da combinare, un dettaglio decisivo, risposte lunghe e tutte credibili.</dd></div>
        <div><dt><span class="difficulty-tag" data-level="inferno">Inferno</span></dt><dd>Oltre l’esame reale: scenari lunghi pieni di vincoli, eccezioni ai principi, opzioni tutte in parte giuste e una sola che regge ogni vincolo.</dd></div>
      </dl>
      <form method="dialog" class="site-dialog-actions tools-dialog-close"><button class="button secondary" type="submit">Chiudi</button></form>
    </div>`;
  state.levelsDialog.showModal();
}
