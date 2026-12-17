// Banca del test d'ingresso: 30 domande sui concetti del pre-corso (guide/prerequisiti.md).
// `section` è il titolo esatto della sezione del pre-corso da ripassare in caso di errore;
// `answer` è l'indice (0–3) dell'opzione corretta.

// Soglia: fino a questo numero di errori lo studente può passare direttamente ai domini
export const MAX_ERRORS_TO_SKIP = 3;

export const questions = [
  {
    section: "JSON (D2, D4, D5)",
    question: "Quale stringa è un JSON valido che rappresenta un oggetto con il campo eta uguale al numero 30?",
    options: [
      '{"eta": "30", "nome": "Anna"}',
      '{"eta": 30, "nome": "Anna"}',
      '{"eta": 30, "nome": \'Anna\'}',
      '{eta: 30, "nome": "Anna"}',
    ],
    answer: 1,
    explanation:
      'In JSON le chiavi vanno tra virgolette doppie e le stringhe anche. Il valore "30" è una stringa, non il numero richiesto.',
  },
  {
    section: "JSON Schema (D2, D4)",
    question:
      "Un output di Claude viene validato con uno JSON Schema che rende obbligatorio il campo totale. Cosa si può concludere con certezza se la validazione passa?",
    options: [
      "Che il valore di totale coincide con quello riportato nel documento di origine",
      "Che totale è presente e del tipo previsto, ma non che il valore sia corretto",
      "Che totale è un numero positivo, perché lo schema ne impone il segno sempre",
      "Che il modello non ha aggiunto nessun altro campo non previsto dall'output",
    ],
    answer: 1,
    explanation:
      "Lo schema controlla presenza e tipo dei campi. La correttezza del valore richiede un controllo semantico, per esempio con il documento di origine.",
  },
  {
    section: "YAML e frontmatter (D3)",
    question: "In una skill di Claude Code, quale affermazione sul frontmatter è corretta?",
    options: [
      "È un file JSON separato, collegato alla skill con una variabile d'ambiente",
      "È il testo delle istruzioni, scritto dopo l'ultima riga di codice del file",
      "È un commento HTML che Claude Code ignora completamente durante l'esecuzione",
      "È un blocco YAML delimitato da righe --- all'inizio del file SKILL.md",
    ],
    answer: 3,
    explanation:
      "Il frontmatter è un blocco YAML tra due righe --- all'inizio del file SKILL.md e ne configura il comportamento.",
  },
  {
    section: "Markdown (D3, D4)",
    question: "Perché un output destinato a un programma non dovrebbe contenere sintassi Markdown?",
    options: [
      "Perché il programma interpreta il Markdown come codice e lo esegue sempre",
      "Perché asterischi, cancelletti e trattini finiscono nei valori letti dal programma",
      "Perché il Markdown non può essere salvato in un file di testo senza perdere righe",
      "Perché il Markdown rallenta il modello in proporzione alla lunghezza del testo",
    ],
    answer: 1,
    explanation:
      "Gli asterischi, i cancelletti e i trattini restano nei dati. Se l'output è letto da un programma si chiede JSON o testo semplice.",
  },
  {
    section: "Richiesta HTTP (D2, D5)",
    question:
      "Quale metodo HTTP si usa tipicamente per inviare dati affinché il server crei una nuova risorsa, senza un identificativo scelto dal client?",
    options: [
      "PUT, perché sostituisce la risorsa identificata dal client con i dati inviati",
      "GET, perché recupera la risorsa appena creata e ne restituisce il contenuto",
      "PATCH, perché modifica solo alcuni campi di una risorsa già esistente sul server",
      "POST, perché invia dati al server che crea la risorsa e ne assegna l'ID",
    ],
    answer: 3,
    explanation:
      "POST invia dati e lascia al server la creazione e l'assegnazione dell'identificativo. PUT presuppone che il client conosca l'identificativo.",
  },
  {
    section: "Rate limit, timeout, retry e backoff (D2, D5)",
    question: "Un'API risponde con 429 e con l'intestazione Retry-After. Qual è la reazione corretta del client?",
    options: [
      "Attendere il tempo indicato da Retry-After e riprovare con backoff",
      "Ripetere subito la richiesta, senza attesa, finché il servizio non risponde",
      "Interrompere l'operazione e segnalare subito un errore permanente all'utente",
      "Passare al metodo POST e ritentare subito la stessa richiesta, senza attese",
    ],
    answer: 0,
    explanation:
      "Retry-After indica quando riprovare. Il backoff evita di sovraccaricare il servizio e rispetta il limite.",
  },
  {
    section: "Idempotenza (D2, D5)",
    question: "Quale operazione è idempotente, quindi sicura da ripetere dopo un timeout?",
    options: [
      "Aggiungere 1 al contatore delle scorte a ogni ricezione della richiesta",
      "Impostare lo stato a 'spedito', che non cambia se è già impostato",
      "Creare un nuovo rimborso per l'ordine a ogni ricezione della richiesta",
      "Inviare un'email di conferma al cliente a ogni ricezione della richiesta",
    ],
    answer: 1,
    explanation:
      "Impostare uno stato già impostato non cambia nulla: l'operazione è idempotente. Le altre opzioni producono effetti ogni volta che vengono eseguite.",
  },
  {
    section: "Webhook (D2, D5)",
    question: "Un servizio esterno ti notifica gli eventi con webhook. Qual è la pratica corretta lato ricevitore?",
    options: [
      "Rispondere subito con 200 e mettere il lavoro lungo in una coda da elaborare dopo",
      "Elaborare tutto il lavoro prima di rispondere, così il mittente ha la conferma",
      "Interrogare il servizio a intervalli regolari per verificare se l'evento è arrivato",
      "Ignorare le notifiche duplicate, perché il mittente non le ripete mai in pratica",
    ],
    answer: 0,
    explanation:
      "Rispondere in fretta evita che il mittente consideri la consegna fallita. Il lavoro lungo va messo in coda.",
  },
  {
    section: "Sincrono, asincrono e batch (D4, D5)",
    question: "Quale scelta è corretta per un controllo automatico che deve bloccare il merge di una pull request?",
    options: [
      "Il batch, perché il risparmio del 50% vale sempre e il ritardo è accettabile",
      "Una richiesta sincrona, perché il batch non garantisce tempi di risposta",
      "Il batch con polling ogni ora, perché così il costo resta basso",
      "Il batch per il primo controllo e il sincrono solo se il batch fallisce",
    ],
    answer: 1,
    explanation:
      "Lo sviluppatore attende il risultato. Il batch può richiedere fino a 24 ore: va usato per i lavori non bloccanti.",
  },
  {
    section: "Argomenti e flag (D3)",
    question:
      "In uno script CI, quale comando esegue Claude Code senza attendere input e restituisce l'output in formato leggibile da un programma?",
    options: [
      'claude -p "Analizza la PR e restituisci i problemi" --output-format json',
      'claude --interactive "Analizza la PR e restituisci i problemi" --output-format json',
      'claude --batch "Analizza la PR e restituisci i problemi" < /dev/null',
      'claude --headless "Analizza la PR e restituisci i problemi" --quiet',
    ],
    answer: 0,
    explanation:
      "-p attiva la modalità non interattiva; --output-format json rende l'output leggibile da un programma.",
  },
  {
    section: "Terminale, shell e CLI (D3)",
    question: "Qual è la differenza tra argomenti e flag in un comando da terminale?",
    options: [
      "Gli argomenti iniziano sempre con un trattino, mentre i flag non lo hanno mai",
      "I flag sono obbligatori, mentre gli argomenti sono sempre facoltativi nel comando",
      "Non c'è differenza pratica: sono due nomi diversi per la stessa cosa nel terminale",
      "Gli argomenti sono valori posizionali; i flag sono opzioni che iniziano con -",
    ],
    answer: 3,
    explanation: "Gli argomenti sono valori posizionali; i flag sono opzioni introdotte da - o --.",
  },
  {
    section: "stdin, stdout, stderr ed exit code (D3)",
    question: "Una pipeline riceve exit code 1 da uno script. Cosa significa?",
    options: [
      "Lo script è terminato con successo ed è stato eseguito una sola volta nel job",
      "Lo script ha ricevuto un solo argomento e lo ha elaborato senza nessun errore",
      "Lo script è terminato con un errore, quindi la pipeline deve fermarsi o gestirlo",
      "Lo script è ancora in esecuzione in background e il codice non è definitivo",
    ],
    answer: 2,
    explanation: "Un exit code diverso da zero segnala un errore. La pipeline deve fermarsi o gestirlo.",
  },
  {
    section: "Variabili d'ambiente (D2, D3)",
    question:
      "Un file .mcp.json fa riferimento alla variabile d'ambiente GITHUB_TOKEN. Cosa succede e perché è la scelta corretta?",
    options: [
      "Il token viene scritto in chiaro nel file, così il team lo condivide senza problemi",
      "Il token viene cifrato nel file e decifrato dal server MCP al primo utilizzo",
      "Il valore viene letto dall'ambiente all'avvio, e il file condiviso non contiene segreti",
      "Il file viene ignorato da Git, quindi il segreto non può mai essere esposto",
    ],
    answer: 2,
    explanation: "La variabile è letta dall'ambiente al momento dell'avvio: il file versionato resta senza segreti.",
  },
  {
    section: "Repository e Git (D3)",
    question: "Un branch viene creato a partire da main. Cosa rappresenta il branch?",
    options: [
      "Una copia separata dei file, che non può più essere unita a main in nessun caso",
      "Un puntatore a un commit fisso, che si aggiorna solo quando main viene ricreato",
      "Una sequenza di commit propria, che il merge può integrare in main in un secondo momento",
      "Una cancellazione della cronologia di main, che resta leggibile solo dal branch",
    ],
    answer: 2,
    explanation: "Un branch ha una sequenza di commit propria, che il merge integra in main.",
  },
  {
    section: "CI/CD e pipeline (D3)",
    question: "Perché in CI Claude Code va eseguito con -p, e non in modalità interattiva?",
    options: [
      "Perché la modalità interattiva consuma più token del necessario per ogni richiesta",
      "Perché la modalità interattiva non supporta il file CLAUDE.md nella pipeline di lavoro",
      "Perché la pipeline non riesce a leggere un output che sia in formato testo semplice",
      "Perché senza una persona davanti allo schermo il comando resterebbe in attesa di input",
    ],
    answer: 3,
    explanation:
      "Senza una persona davanti allo schermo, un comando interattivo resterebbe in attesa di input e bloccherebbe il job.",
  },
  {
    section: "Funzioni, parametri e valori di ritorno (D2)",
    question: "Una funzione JavaScript termina senza return. Cosa ottiene il chiamante che salva il risultato?",
    options: [
      "Il valore undefined, perché nessun valore è stato restituito",
      "Il valore 0, perché JavaScript converte il vuoto in numero",
      "Un errore di esecuzione che interrompe il programma",
      "La stringa vuota, perché le funzioni restituiscono sempre testo",
    ],
    answer: 0,
    explanation: "Senza return la funzione restituisce undefined.",
  },
  {
    section: "Cicli e condizioni (D1)",
    question: "Un ciclo while controlla la condizione prima o dopo ogni iterazione?",
    options: [
      "Dopo la prima iterazione, perché la condizione va verificata sul risultato ottenuto",
      "Solo alla fine del ciclo, quindi il blocco viene sempre eseguito almeno una volta",
      "Mai: il while esegue il blocco un numero fisso di volte, indipendentemente da essa",
      "Prima di ogni iterazione, quindi il blocco può anche non eseguirsi mai",
    ],
    answer: 3,
    explanation:
      "Il while controlla la condizione prima di ogni iterazione: se è falsa fin dall'inizio, il blocco non viene mai eseguito.",
  },
  {
    section: "Deterministico e probabilistico (D1, D4, D5)",
    question: "Quale affermazione distingue correttamente una regola nel codice da una regola nel prompt?",
    options: [
      "La regola nel prompt è più precisa, perché il modello la legge per intero ogni volta",
      "La regola nel codice è scritta in un linguaggio più preciso e leggibile del prompt",
      "Il codice blocca l'azione in modo garantito; il prompt riduce solo la probabilità",
      "La regola nel prompt viene sempre applicata, mentre quella nel codice dipende dal modello",
    ],
    answer: 2,
    explanation:
      "Il codice blocca l'azione. Il prompt influenza solo la probabilità che il modello rispetti la regola.",
  },
  {
    section: "Cache (D5)",
    question: "Una cache con TTL di 60 secondi restituisce un dato letto 90 secondi fa. È un comportamento corretto?",
    options: [
      "No, il TTL è scaduto e il dato va riletto dalla fonte, non servito così com'è",
      "Sì, con la stessa chiave il dato resta valido anche se il TTL è già scaduto",
      "No, la cache non può mai restituire dati vecchi, per definizione stessa del TTL",
      "Sì, il TTL vale solo per le scritture e non per le letture effettuate dagli utenti",
    ],
    answer: 0,
    explanation:
      "Con il TTL scaduto il dato va riletto dalla fonte: restituirlo così com'è significa servire un dato superato.",
  },
  {
    section: "Log e audit trail (D5)",
    question: "Qual è la differenza principale tra log e audit trail?",
    options: [
      "Il log è cifrato per legge, mentre l'audit trail è sempre salvato in chiaro",
      "Il log registra eventi tecnici per il debug, l'audit trail azioni e responsabilità",
      "Il log viene cancellato dopo 24 ore, mentre l'audit trail non viene mai eliminato",
      "Non c'è differenza pratica: entrambi servono solo a misurare le prestazioni del sistema",
    ],
    answer: 1,
    explanation: "Il log serve al debug tecnico. L'audit trail registra responsabilità: chi ha fatto cosa e quando.",
  },
  {
    section: "Dati personali e sensibili (D5)",
    question: "Quale di questi dati è considerato PII, cioè dato personale identificativo?",
    options: [
      "La media aritmetica dei punteggi ottenuti in un test di verifica interno",
      "Il numero totale di richieste ricevute dal servizio nel corso del mese",
      "Un indirizzo email associato a un cliente, anche se pseudonimizzato ma collegabile",
      "La versione del modello usata per generare una risposta nel sistema",
    ],
    answer: 2,
    explanation:
      "Un'email associata a un cliente identifica una persona, anche se pseudonimizzata e ricollegabile a lui.",
  },
  {
    section: "OCR (D4, D5)",
    question:
      "In un'estrazione da scansioni, l'importo '1.250' viene letto come '1.Z50'. Quale causa è più probabile, e cosa conviene fare?",
    options: [
      "Errore del modello: basterebbe più contesto nel prompt per correggere il valore",
      "Errore di schema: il campo importo dovrebbe essere definito come stringa e non numero",
      "Errore di tokenizzazione del documento: basterebbe abbassare la temperatura del modello",
      "Errore dell'OCR sul testo di partenza: nessun prompt lo corregge, serve validazione",
    ],
    answer: 3,
    explanation:
      "Il testo di partenza è già sbagliato: nessun prompt lo corregge. Servono validazione dei valori e revisione umana.",
  },
  {
    section: "Modello linguistico (LLM) (tutti i domini)",
    question: "Quale affermazione descrive più fedelmente il meccanismo base di un LLM?",
    options: [
      "Consulta un database di risposte pre-scritte e restituisce quella più simile alla domanda",
      "Esegue regole logiche esplicite scritte dai programmatori, una per ogni caso previsto",
      "Copia frasi intere dalle pagine web usate durante l'addestramento, senza modificarle",
      "Stima la continuazione più probabile del testo, un token alla volta, dopo l'addestramento",
    ],
    answer: 3,
    explanation:
      "Il modello stima la continuazione più probabile del testo; non consulta risposte pre-scritte né regole esplicite.",
  },
  {
    section: "Token e finestra di contesto (D5)",
    question: "Una richiesta supera la finestra di contesto. Quale affermazione è corretta?",
    options: [
      "Il modello risponde comunque, ignorando in silenzio le parti più vecchie della richiesta",
      "La richiesta va ridotta o divisa: la finestra include prompt, strumenti, storia e risposta",
      "Il modello diventa più veloce, perché riceve meno dati da elaborare per ogni risposta",
      "Basta aumentare max_tokens per includere tutti i documenti nella finestra di contesto",
    ],
    answer: 1,
    explanation:
      "La finestra include tutto ciò che entra nella richiesta. max_tokens limita solo la lunghezza della risposta.",
  },
  {
    section: "SLA (D5)",
    question:
      "Un SLA prevede la risposta entro 4 ore lavorative per il 95% dei ticket. Cosa implica per la scelta tra tempo reale e batch?",
    options: [
      "Il batch è sempre accettabile, perché i 24 ore del batch rientrano nella media",
      "Il tempo reale è sempre obbligatorio, perché il batch non ha mai un SLA",
      "Il batch è accettabile solo se elaborazione e consegna restano dentro le 4 ore",
      "Lo SLA riguarda solo i dipendenti interni, non i processi automatizzati",
    ],
    answer: 2,
    explanation:
      "Il batch può richiedere fino a 24 ore: va verificato che tempo di elaborazione e di consegna restino entro il limite.",
  },
  {
    section: "Allucinazioni (D4, D5)",
    question:
      "Un modello cita con sicurezza un articolo che non esiste. Quale tecnica riduce meglio il rischio in produzione?",
    options: [
      "Aumentare la temperatura, così il modello esplora più alternative nella risposta",
      "Recuperare le fonti da un sistema esterno e chiedere citazioni verificabili",
      "Chiedere al modello di indicare la propria confidenza su una scala da 1 a 10",
      "Ridurre il prompt di sistema a poche righe, eliminando le istruzioni superflue",
    ],
    answer: 1,
    explanation:
      "Recuperare fonti e chiedere citazioni verificabili riduce le affermazioni inventate. La confidenza auto-dichiarata e la temperatura non bastano.",
  },
  {
    section: "Prompt di sistema e few-shot (D4)",
    question: "Quando gli esempi few-shot sono più utili rispetto a istruzioni più dettagliate?",
    options: [
      "Quando le istruzioni in linguaggio naturale danno risultati incoerenti nel formato",
      "Quando serve solo un'informazione di fatto, come una data o un importo preciso",
      "Quando il modello non deve mai cambiare formato, nemmeno nei casi insoliti",
      "Quando il contesto è vuoto e non c'è alcun documento da elaborare nel sistema",
    ],
    answer: 0,
    explanation:
      "Gli esempi mostrano formato e scelte nei casi ambigui, dove le sole istruzioni producono risultati incoerenti.",
  },
  {
    section: "Architettura e componenti (D1)",
    question: "In un sistema multi-agente, quale responsabilità è propria del coordinatore e non dei subagenti?",
    options: [
      "Scomporre il compito, delegare, aggregare i risultati e decidere cosa rilanciare",
      "Eseguire le ricerche web con gli strumenti più specifici tra quelli disponibili",
      "Scrivere il codice dei subagenti a partire dal prompt di sistema condiviso",
      "Leggere i file del repository prima che lo facciano i subagenti del sistema",
    ],
    answer: 0,
    explanation: "Il coordinatore scompone, delega, aggrega e decide i rilanci. I subagenti eseguono il loro ambito.",
  },
  {
    section: "Parallelo e sequenziale (D1)",
    question:
      "Tre subagenti lavorano su file diversi e non dipendono l'uno dall'altro. Qual è il modo corretto di avviarli?",
    options: [
      "Più chiamate nella stessa risposta del coordinatore, così partono in parallelo",
      "Un subagente alla volta, aspettando la risposta prima di avviare il successivo",
      "In parallelo ma in turni diversi, uno per ogni messaggio inviato dall'utente",
      "Tutti dentro lo stesso subagente, per evitare conflitti tra le diverse ricerche",
    ],
    answer: 0,
    explanation: "Più chiamate nella stessa risposta del coordinatore avviano i subagenti in parallelo.",
  },
  {
    section: "Fallimento parziale e degradazione controllata (D5)",
    question:
      "Un servizio di ricerca fallisce per timeout su una delle tre fonti. Quale risposta del sistema è la più corretta?",
    options: [
      "Restituire un risultato vuoto marcato come successo, per non allarmare l'utente",
      "Fermare l'intera ricerca e mostrare subito un errore generico all'utente",
      "Continuare con le due fonti disponibili e dichiarare quale fonte manca",
      "Riprovare senza limiti finché la terza fonte non risponde, senza avvisare",
    ],
    answer: 2,
    explanation:
      "Il sistema continua con il servizio ridotto e dichiara la fonte mancante, senza nascondere il problema.",
  },
];
