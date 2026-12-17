# Novità della guida d'esame v1.2

> Riferimento: guida d'esame ufficiale v1.2, in vigore da dicembre 2026. Questa pagina riassume le differenze rispetto alla versione precedente (v1.0) e il modo in cui il materiale del sito è stato aggiornato. In caso di dubbi fa fede il testo inglese pubblicato da Anthropic.

## Cosa cambia nell'esame

- **Ambito aggiornato.** La v1.2 non fa più riferimento a computer use, vision, streaming, token counting e prompt caching. Non serve studiarli per l'esame: il materiale li tratta solo come contesto, dove servono a capire un altro argomento.
- **Esempi d'esame.** La sezione 9 della guida contiene 12 domande di esempio, che il sito non ha ancora inserito nelle banche quesiti.
- **Iscrizione.** Il tempo di accesso all'esame online (OnVUE) è di circa 1 ora; per i centri vanno previste 48 ore. Il rimborso richiede 7–10 giorni lavorativi.

## Dominio 1 e Dominio 5: cosa rivedere

- **Ciclo di risposta.** Il campo `stop_reason` indica perché il modello ha smesso di generare (per esempio la fine del turno o l'uso di uno strumento). Un'applicazione deve leggerlo per decidere se eseguire uno strumento, fermarsi o chiedere altro.
- **Sessioni.** Distinguere tra continuare, riprendere (`--resume`), biforcare (fork) e ripartire da zero. Dopo modifiche ai file, la sessione ripresa va informata delle modifiche, per una rianalisi mirata.
- **Sistemi multi-agente.** Il coordinatore scompone il compito, delega, aggrega i risultati e decide cosa rilanciare. I subagenti più chiamate nella stessa risposta partono in parallelo.
- **Fallimenti parziali.** Se una fonte fallisce, il sistema continua con le altre e dichiara quale manca, senza mascherare il problema.

## Dominio 2: strumenti ed errori

- **Errori strutturati.** I campi `isError`, `errorCategory` e `isRetryable` permettono di decidere se ritentare, cambiare strategia o segnalare un errore permanente.
- **Strumenti trasversali con ambito ristretto.** Uno strumento di verifica (per esempio `verify_fact`) deve avere solo i permessi necessari, secondo il principio del minimo privilegio.

## Dominio 3: Claude Code

- **Flag da riconoscere.** `--max-turns` limita i turni, `--max-budget-usd` limita il costo, `--system-prompt` sostituisce il prompt di sistema e `--append-system-prompt` lo estende.
- **REVIEW.md.** Contiene istruzioni valide solo per la revisione del codice, senza influire sul resto del lavoro.
- **Hook.** Gli hook `PreToolUse` e `PostToolUse` intervengono prima e dopo l'uso di uno strumento, e danno controllo deterministico che un prompt non garantisce.
- **Skill.** Il frontmatter (`allowed-tools`, `argument-hint`, `context: fork`) configura la skill, e `paths:` limita il caricamento ai file interessati.
- **Nomi.** Nella documentazione attuale lo strumento di delega si chiama `Task`; in alcune pagine compare come `Agent`.

## Cosa è cambiato nel sito

- **Pre-corso** (`Prerequisiti tecnici`): nuove sezioni su `stop_reason`, sessioni, errori strutturati, hook e frontmatter delle skill; alcune parti sono state accorciate perché fuori dall'esame.
- **Vocabolario**: 13 termini nuovi.
- **Appunti D2 e D3**: nuove sezioni sugli strumenti trasversali e su `REVIEW.md`.
- **Test d'ingresso**: 30 domande sul pre-corso per decidere se passare direttamente ai domini.
- **Guida in italiano**: il PDF è una traduzione non ufficiale della v1.2.
- **Simulazione per difficoltà**: scegli il livello (facile, medio, difficile, avanzato, inferno) e la prova pesca a caso 4 scenari su 6, con 15 domande per scenario: 60 domande in tutto, in ordine casuale. Prima della prima domanda vedi scenari scelti e caratteristiche delle domande estratte. Il livello scelto viene ricordato alla visita successiva.
- **Domande in un unico file**: tutte le domande sulla v1.2 sono raccolte in un solo Markdown, diviso per difficoltà (facile, medio, difficile, avanzato, inferno). Simulazione e allenamento pescano da lì.
- **Allenamento**: pesca dallo stesso file unico. Le risposte date prima del cambio restano nello storico, con l'indicazione del vecchio test.
- **Legenda dei livelli**: nella simulazione l'icona "i" spiega i cinque livelli di difficoltà.
