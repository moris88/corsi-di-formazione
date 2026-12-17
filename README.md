# Certificazioni Anthropic · Materiali di studio

Sito statico in italiano per prepararsi alle certificazioni. Sono disponibili **Claude Certified Architect — Foundations (CCAR-F)**e, in preparazione, **Claude Certified Developer — Foundations (CCDV-F)**, **GitHub Foundations (GH-900)**.

## Il sito

La pagina iniziale ([src/index.html](src/index.html)) è il portale di tutte le certificazioni; ognuna ha una propria home (per la CCAR-F [src/pages/ccaf.html](src/pages/ccaf.html), per la CCDV-F [src/pages/ccdvf.html](src/pages/ccdvf.html), per la GH-900 [src/pages/gh900.html](src/pages/gh900.html)) con tre sezioni:

- **Studio** (`studio.html`): lettore dei materiali organizzati per sezione: orientamento (guida d'esame, pre-corso, vocabolario), domini d'esame, domini approfonditi, approfondimenti, esercitazioni, trappole d'esame e riferimenti ufficiali. Per i domini sono disponibili anche le slide in PDF.
- **Simulazione** (`simulazione.html`): test completi a tempo, come all'esame, con correzione, punteggio stimato e storico dei risultati. Si possono caricare anche test propri in Markdown (vedi [formato-test.md](src/assets/ccaf/formato-test.md)).
- **Allenamento** (`allenamento.html`): quiz brevi con domande prese da tutte le banche disponibili, con statistiche sull'andamento (per sessione, scenario e difficoltà).
- **Test d'ingresso** (`test-ingresso.html`): 30 domande sui concetti del pre-corso, collegate all'invito in testa alla guida d'esame. Indica se si può passare direttamente ai domini (fino a 3 errori) o se ripassare il pre-corso, con le sezioni da rileggere.

La **GH-900** e la **CCDV-F** sono in preparazione: per ora è attivo solo lo **studio** (guida d'esame, pre-corso sui concetti di base, sette domini approfonditi e riferimenti); *Simulazione* e *Allenamento* sono disattivati e la banca quesiti è vuota.

Le domande sono in inglese, come all'esame reale; tutti gli altri materiali sono in italiano. L'interfaccia ha tema chiaro e scuro ed è pensata anche per smartphone.

## Struttura

| Percorso | Contenuto |
| --- | --- |
| `src/` | Sorgenti del sito (HTML, CSS, JavaScript vanilla) |
| `src/pages/` | Home e pagine di ogni certificazione |
| `src/assets/ccaf/` | Materiali della CCAR-F: guide, appunti, slide, trappole d'esame, banche quesiti (`questions/`) e documenti ufficiali |
| `src/assets/ccdvf/` | Materiali della CCDV-F: guida d'esame, prerequisiti, vocabolario, pre-corso (`precorso/`), un'esposizione per ciascuno degli otto domini, banche quesiti (`questions/`) e guida ufficiale |
| `src/assets/gh900/` | Materiali della GH-900: guida d'esame, vocabolario, pre-corso (`precorso/`), sette domini approfonditi (`appunti/`), banca quesiti vuota (`questions/`) e guida Microsoft Learn in PDF |
| `src/server.mjs` | Server Express che serve la build |
| `api/`, `vercel.json` | Pubblicazione su Vercel |

## Avvio

Serve Node.js 20.19 o successivo.

```bash
npm install
npm run dev     # server di sviluppo Vite con ricaricamento automatico
npm run build   # crea dist/ con HTML, CSS e JavaScript minimizzati
npm start       # serve dist/ con Express su http://localhost:3000
npm run serve   # build + start
npm run lint    # controllo con Biome
npm run review  # review con Claude delle modifiche non committate (risultato in REVIEW.MD)
```

`npm run review` richiede `ANTHROPIC_API_KEY` nel file `.env` (o nell'ambiente). Opzioni: `npm run review -- --staged`, `-- --base main`, `-- --model <id>` (default `claude-haiku-5-5`, oppure `ANTHROPIC_REVIEW_MODEL`).

## CI su GitHub

- `.github/workflows/ci.yml` — a ogni pull request e push su `main`: `npm install`, audit (`high`), lint e build.
- `.github/workflows/review.yml` — all'apertura di una pull request fa la review del diff con Claude e la pubblica come commento (nessun file `REVIEW.MD` creato). Richiede il secret `ANTHROPIC_API_KEY`; lo script viene preso dal branch di destinazione, quindi le modifiche a `scripts/review*.js` valgono dalle PR successive al loro merge. Conviene impostare un limite di spesa sulla chiave.

Le pagine caricano i Markdown con `fetch()`: il sito va sempre aperto tramite un server, non con doppio clic sui file. Si modificano solo i file in `src/`; `dist/` è rigenerata a ogni build e non è versionata.

Su **Vercel** `vercel.json` esegue `npm run build` e instrada ogni richiesta all'app Express (`api/index.mjs`), che serve `dist/`.

## Segnalazioni e feedback

Hai trovato un errore o hai un suggerimento? [Apri una segnalazione](https://forms.gle/wuPM9cL7cqiaPzQJ8). Puoi anche compilare il [questionario facoltativo](https://forms.gle/3NvXVDYVc4z3kJVf8). Entrambi i moduli sono disponibili in ogni pagina, dal pulsante **Segnala / Feedback**. Il questionario viene proposto anche con un popup a tutto schermo: compare una sola volta dopo qualche minuto di utilizzo e, se lo chiudi con la X o con Annulla, torna dopo un po' (30 minuti, poi 3 ore, poi ogni giorno); non appare nelle pagine di allenamento e simulazione e sparisce per sempre dopo aver aperto il questionario.

## Nota

Materiale di studio personale, non ufficiale e non affiliato ad Anthropic. Per le informazioni ufficiali sull'esame fanno fede i documenti Anthropic raccolti nella sezione *Riferimenti* del sito.
