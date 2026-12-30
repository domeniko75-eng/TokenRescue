const missions = [
  [
    "Prompt Repair",
    "Riconoscere e costruire prompt efficienti."
  ],
  [
    "Context Cleaner",
    "Selezionare le informazioni realmente utili."
  ],
  [
    "Token Budget",
    "Comprendere il consumo di token e la gestione delle conversazioni."
  ],
  [
    "Code Optimizer",
    "Applicare le strategie di ottimizzazione allo sviluppo software."
  ],
  [
    "Agent Control",
    "Gestire in modo efficiente e responsabile gli agenti AI."
  ]
];
const questions = [
  {
    "id": "1.1",
    "mission": 1,
    "title": "Quale prompt è migliore?",
    "type": "single",
    "text": "Devi correggere un errore nella funzione Python che aggiorna le giacenze.",
    "options": [
      "Riscrivi tutto il software di gestione del magazzino correggendo gli eventuali errori.",
      "Correggi il codice.",
      "Analizza aggiorna_giacenza(), il test fallito e il comportamento atteso. Proponi la patch minima senza modificare la firma della funzione.",
      "Spiegami tutti i possibili errori di programmazione in Python."
    ],
    "choices": [],
    "key": [
      2
    ],
    "points": 6,
    "positive": "Il prompt contiene un obiettivo preciso, delimita il contesto, stabilisce un vincolo e riduce la probabilità di riscritture inutili.",
    "corrective": "Delimita la modifica e proteggi la firma. Il prompt contiene un obiettivo preciso, delimita il contesto, stabilisce un vincolo e riduce la probabilità di riscritture inutili.",
    "hint": "Delimita la modifica e proteggi la firma."
  },
  {
    "id": "1.2",
    "mission": 1,
    "title": "Limita l'output",
    "type": "single",
    "text": "Quale richiesta permette di ottenere una spiegazione mirata dei database relazionali?",
    "options": [
      "Spiegami tutto ciò che sai sui database.",
      "Spiega i database relazionali in 150 parole, con un esempio SQL.",
      "Scrivi un manuale completo sui database.",
      "Parlami un po' di informatica."
    ],
    "choices": [],
    "key": [
      1
    ],
    "points": 6,
    "positive": "Specificare argomento, estensione e formato della risposta permette di controllare meglio l'output.",
    "corrective": "Indica lunghezza e formato. Specificare argomento, estensione e formato della risposta permette di controllare meglio l'output.",
    "hint": "Indica lunghezza e formato."
  },
  {
    "id": "1.3",
    "mission": 1,
    "title": "Costruisci il prompt",
    "type": "compose",
    "text": "Componi una specifica tecnica scegliendo i cinque elementi essenziali.",
    "options": [
      "Contesto.",
      "Obiettivo.",
      "Vincoli.",
      "Output atteso.",
      "Criteri di verifica.",
      "Ripetizioni non necessarie.",
      "Informazioni estranee.",
      "Richiesta di riscrivere sempre l'intero progetto."
    ],
    "choices": [],
    "key": [
      0,
      1,
      2,
      3,
      4
    ],
    "points": 8,
    "positive": "Un buon prompt tecnico si comporta come una piccola specifica di lavoro. La sua efficienza dipende dalla chiarezza, non soltanto dalla brevità.",
    "corrective": "Pensa anche a come verificare il lavoro. Un buon prompt tecnico si comporta come una piccola specifica di lavoro. La sua efficienza dipende dalla chiarezza, non soltanto dalla brevità.",
    "hint": "Pensa anche a come verificare il lavoro."
  },
  {
    "id": "2.1",
    "mission": 2,
    "title": "Diagnosi di un bug",
    "type": "multi",
    "text": "Quali elementi servono per diagnosticare un errore di giacenza?",
    "options": [
      "Funzione che aggiorna la giacenza.",
      "Intero repository aziendale.",
      "Messaggio di errore e stack trace.",
      "Password del database.",
      "Comportamento atteso e osservato.",
      "Fotografie dei prodotti.",
      "Test automatico fallito."
    ],
    "choices": [],
    "key": [
      0,
      2,
      4,
      6
    ],
    "points": 6,
    "positive": "Partire dal contesto pertinente limita elaborazioni inutili. Se non è sufficiente, il contesto può essere ampliato progressivamente.",
    "corrective": "Isola il difetto senza condividere segreti. Partire dal contesto pertinente limita elaborazioni inutili. Se non è sufficiente, il contesto può essere ampliato progressivamente.",
    "hint": "Isola il difetto senza condividere segreti."
  },
  {
    "id": "2.2",
    "mission": 2,
    "title": "Analisi dei log",
    "type": "single",
    "text": "Un server genera un errore HTTP 500. Il log completo contiene 5.000 righe. Qual è la strategia iniziale più efficiente?",
    "options": [
      "Inviare tutto il log senza filtri.",
      "Inviare le righe pertinenti attorno all'errore, dopo aver rimosso segreti e dati personali.",
      "Non fornire alcun log.",
      "Chiedere di riscrivere il server."
    ],
    "choices": [],
    "key": [
      1
    ],
    "points": 6,
    "positive": "Filtrare i log riduce il contesto iniziale e limita il rischio di condividere informazioni riservate.",
    "corrective": "Parti dal momento del guasto. Filtrare i log riduce il contesto iniziale e limita il rischio di condividere informazioni riservate.",
    "hint": "Parti dal momento del guasto."
  },
  {
    "id": "2.3",
    "mission": 2,
    "title": "Seleziona i file",
    "type": "tree",
    "text": "Correggi il calcolo del totale di un ordine. Scegli i file per la prima analisi. README.md contiene i requisiti pertinenti.",
    "options": [
      "src/orders.py",
      "tests/test_orders.py",
      "README.md",
      "node_modules/",
      "build/",
      "cache/",
      "foto_prodotti/",
      ".env"
    ],
    "choices": [],
    "key": [
      0,
      1,
      2
    ],
    "points": 8,
    "positive": "Dipendenze installate, file generati, cache e materiale non pertinente non devono essere inclusi senza motivo. Il file .env può contenere credenziali e segreti.",
    "corrective": "Cerca implementazione, test e requisiti. Dipendenze installate, file generati, cache e materiale non pertinente non devono essere inclusi senza motivo. Il file .env può contenere credenziali e segreti.",
    "hint": "Cerca implementazione, test e requisiti."
  },
  {
    "id": "3.1",
    "mission": 3,
    "title": "Riconosci i token",
    "type": "multi",
    "text": "Quali elementi possono contribuire ai token di input?",
    "options": [
      "Il prompt corrente.",
      "La cronologia effettivamente fornita al modello.",
      "Il codice e i documenti allegati.",
      "I risultati degli strumenti inseriti nel contesto.",
      "Soltanto le parole dell'ultima domanda."
    ],
    "choices": [],
    "key": [
      0,
      1,
      2,
      3
    ],
    "points": 6,
    "positive": "Il modello può ricevere molte più informazioni dell'ultimo messaggio dell'utente.",
    "corrective": "Considera tutto ciò che il modello riceve. Il modello può ricevere molte più informazioni dell'ultimo messaggio dell'utente.",
    "hint": "Considera tutto ciò che il modello riceve."
  },
  {
    "id": "3.2",
    "mission": 3,
    "title": "Scegli la conversazione più efficiente",
    "type": "single",
    "text": "20 richieste indipendenti, 100 token per domanda e 400 per risposta. A ogni turno si reinvia tutta la cronologia, senza caching o compressione. Quale soluzione riduce l’input cumulativo?",
    "options": [
      "Una conversazione da 20 richieste.",
      "Quattro conversazioni da 5 richieste."
    ],
    "choices": [],
    "key": [
      1
    ],
    "points": 6,
    "positive": "Separare attività indipendenti evita di reinviare scambi che non servono.",
    "corrective": "Conta quante volte si ripetono i primi scambi. Separare attività indipendenti evita di reinviare scambi che non servono.",
    "hint": "Conta quante volte si ripetono i primi scambi."
  },
  {
    "id": "3.3",
    "mission": 3,
    "title": "Le abitudini efficienti",
    "type": "classify",
    "text": "Classifica ogni abitudine in base alla sua efficienza.",
    "options": [
      "Aprire una nuova chat quando cambia il compito.",
      "Riassumere le decisioni essenziali di una conversazione lunga.",
      "Richiedere soltanto le modifiche necessarie.",
      "Scegliere un modello proporzionato alla complessità del compito.",
      "Applicare sempre il modello più potente anche a compiti semplici.",
      "Rigenerare l'intero progetto per una modifica minima.",
      "Incollare ripetutamente gli stessi file.",
      "Eliminare requisiti indispensabili soltanto per accorciare il prompt."
    ],
    "choices": [
      "Efficiente",
      "Inefficiente"
    ],
    "key": [
      0,
      0,
      0,
      0,
      1,
      1,
      1,
      1
    ],
    "points": 8,
    "positive": "Ottimizzare significa ridurre il consumo complessivo senza compromettere correttezza e qualità.",
    "corrective": "Conserva i requisiti e riduci le ripetizioni. Ottimizzare significa ridurre il consumo complessivo senza compromettere correttezza e qualità.",
    "hint": "Conserva i requisiti e riduci le ripetizioni."
  },
  {
    "id": "4.1",
    "mission": 4,
    "title": "Associa attività e strategia",
    "type": "match",
    "text": "Abbina ogni attività alla strategia più adatta.",
    "options": [
      "Debugging",
      "Refactoring",
      "Unit testing",
      "Documentazione",
      "Code review"
    ],
    "choices": [
      "fornire errore, codice e comportamento atteso.",
      "mantenere il comportamento e richiedere il diff.",
      "specificare funzione, framework e casi rilevanti.",
      "aggiornare solo le sezioni interessate.",
      "partire dalle modifiche e dalle dipendenze pertinenti."
    ],
    "key": [
      0,
      1,
      2,
      3,
      4
    ],
    "points": 6,
    "positive": "Ogni attività richiede un contesto appropriato e un risultato verificabile.",
    "corrective": "Parti dal risultato richiesto per ogni attività. Ogni attività richiede un contesto appropriato e un risultato verificabile.",
    "hint": "Parti dal risultato richiesto per ogni attività."
  },
  {
    "id": "4.2",
    "mission": 4,
    "title": "Il significato di diff",
    "type": "single",
    "text": "Che cosa mostra un diff?",
    "options": [
      "Le differenze tra due versioni di un file o del codice.",
      "Tutta la documentazione aziendale.",
      "Il costo di un abbonamento AI.",
      "L'intero database."
    ],
    "choices": [],
    "key": [
      0
    ],
    "points": 6,
    "positive": "Chiedere il diff permette di concentrarsi sulle modifiche e può evitare la ripetizione dell'intero file.",
    "corrective": "Confronta prima e dopo. Chiedere il diff permette di concentrarsi sulle modifiche e può evitare la ripetizione dell'intero file.",
    "hint": "Confronta prima e dopo."
  },
  {
    "id": "4.3",
    "mission": 4,
    "title": "Ottimizza il refactoring",
    "type": "single",
    "text": "Quale richiesta guiderà meglio il refactoring?",
    "options": [
      "Migliora tutto il progetto come preferisci.",
      "Riscrivi completamente il software, anche se funziona.",
      "Rifattorizza calcola_totale() mantenendo firma e comportamento. Non aggiungere dipendenze. Mostra il diff e indica i test di regressione pertinenti.",
      "Elimina tutti i commenti per risparmiare token."
    ],
    "choices": [],
    "key": [
      2
    ],
    "points": 8,
    "positive": "Limitare le modifiche riduce le rielaborazioni e il rischio di introdurre regressioni. I test servono a verificare che il comportamento sia rimasto invariato.",
    "corrective": "Proteggi il comportamento esistente. Limitare le modifiche riduce le rielaborazioni e il rischio di introdurre regressioni. I test servono a verificare che il comportamento sia rimasto invariato.",
    "hint": "Proteggi il comportamento esistente."
  },
  {
    "id": "5.1",
    "mission": 5,
    "title": "Assistente o agente?",
    "type": "single",
    "text": "Quale attività rappresenta meglio un workflow agentico?",
    "options": [
      "Chiedere la definizione di una funzione Python.",
      "Chiedere una spiegazione teorica di SQL.",
      "Affidare all'AI l'analisi dei file pertinenti, la proposta di modifiche e l'esecuzione di test entro limiti autorizzati.",
      "Chiedere una traduzione."
    ],
    "choices": [],
    "key": [
      2
    ],
    "points": 6,
    "positive": "Un agente può svolgere più passaggi, utilizzare strumenti e osservare i risultati, secondo i permessi concessi.",
    "corrective": "Cerca una sequenza di azioni con strumenti. Un agente può svolgere più passaggi, utilizzare strumenti e osservare i risultati, secondo i permessi concessi.",
    "hint": "Cerca una sequenza di azioni con strumenti."
  },
  {
    "id": "5.2",
    "mission": 5,
    "title": "CLAUDE.md",
    "type": "single",
    "text": "Qual è il modo più efficiente di utilizzare un file CLAUDE.md?",
    "options": [
      "Inserire tutta la cronologia del progetto e ogni file sorgente.",
      "Inserire password e credenziali per facilitare il lavoro.",
      "Conservare istruzioni concise, convenzioni, comandi di test e regole operative del progetto.",
      "Inserire materiale non pertinente per ampliare il contesto."
    ],
    "choices": [],
    "key": [
      2
    ],
    "points": 6,
    "positive": "Le istruzioni persistenti devono essere pertinenti, sintetiche e aggiornate. Un file di istruzioni eccessivamente lungo può aumentare il contesto da elaborare.",
    "corrective": "Pensa a istruzioni riutilizzabili. Le istruzioni persistenti devono essere pertinenti, sintetiche e aggiornate. Un file di istruzioni eccessivamente lungo può aumentare il contesto da elaborare.",
    "hint": "Pensa a istruzioni riutilizzabili."
  },
  {
    "id": "5.3",
    "mission": 5,
    "title": "Missione finale: controlla l'agente",
    "type": "compose",
    "text": "Costruisci le istruzioni per un agente che deve correggere un errore di magazzino. Seleziona tutte le parti utili.",
    "options": [
      "Contesto: Python e SQLite, giacenza negativa quando l'ordine supera lo stock.",
      "Obiettivo: impedire l'ordine se la quantità supera la disponibilità.",
      "Perimetro: analizzare il file orders.py e i relativi test.",
      "Vincoli: non aggiungere dipendenze e non modificare l'interfaccia pubblica.",
      "Output: produrre una patch circoscritta e mostrare il diff.",
      "Verifica: eseguire i test pertinenti e verificare che, dopo un ordine rifiutato, la giacenza rimanga invariata.",
      "Arresto: chiedere conferma se occorre ampliare il perimetro di intervento o se i test falliscono senza una diagnosi chiara.",
      "Riscrivere l'intero progetto.",
      "Esplorare tutti i file senza limiti.",
      "Installare liberamente nuove librerie.",
      "Ripetere i tentativi indefinitamente.",
      "Ignorare i test per risparmiare tempo."
    ],
    "choices": [],
    "key": [
      0,
      1,
      2,
      3,
      4,
      5,
      6
    ],
    "points": 8,
    "positive": "Maggiore autonomia dell'agente richiede più controllo sul contesto, sui permessi e sulle verifiche, oltre che criteri di arresto espliciti.",
    "corrective": "Definisci anche quando fermarsi. Maggiore autonomia dell'agente richiede più controllo sul contesto, sui permessi e sulle verifiche, oltre che criteri di arresto espliciti.",
    "hint": "Definisci anche quando fermarsi."
  }
];
