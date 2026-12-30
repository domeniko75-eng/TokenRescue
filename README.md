# TOKEN RESCUE – Missione ottimizzazione

Esercitazione individuale di 15–20 minuti per il corso di Intelligenza Artificiale Generativa per lo Sviluppo Software. Dott. Domenico Bennardi · ATI Formazione · FonARCom.

## Avvio

Estrai tutto lo ZIP. Apri index.html in un browser moderno con JavaScript attivo. Mantieni i file nella stessa cartella. Nessuna installazione, chiave API o connessione internet è necessaria.

Se il browser aziendale limita i file locali, dalla cartella estratta con Python 3 esegui `python -m http.server 8000 --bind 127.0.0.1` (su alcuni sistemi usa python3). Visita http://127.0.0.1:8000/ e lascia il terminale aperto. Ctrl+C arresta il server.

## In aula

1. Il docente può consultare soluzioni e criteri dal pulsante Docente. La guida è pubblica, come il codice. L’attività è formativa e non certificativa.
2. Inserisci eventualmente uno pseudonimo. Avvia la partita e verifica ogni risposta. Per usare la tastiera procedi con Tab, frecce, Spazio e Invio. Esc chiude le finestre.
3. Ogni modulo assegna 6 + 6 + 8 punti. Tutte le selezioni e gli abbinamenti devono essere esatti. Dopo un errore puoi consultare la soluzione e riprovare per avanzare. Il primo esito resta definitivo. Il budget ludico di 1.500 token cala di 100 per sfida sbagliata al primo tentativo. Non rappresenta consumi reali.
4. Usa il logo per tornare alla home. Riprendi nello stesso browser, profilo e percorso. Il tempo include le pause. Il simulatore è indipendente.
5. Copia il risultato oppure stampa anche in PDF e condividi volontariamente con il docente. Ricomincia cancella il risultato dopo conferma.

LocalStorage conserva una partita per origine, nickname compreso. Evita sessioni contemporanee in più schede. Navigazione privata, blocchi dello storage, spostamento dei file o cancellazione dei dati possono impedire il ripristino. Il comportamento di localStorage su file locali varia tra browser. Nessun dato viene inviato dall’app. Su dispositivi condivisi elimina il risultato prima di lasciare la postazione.

## Pubblicazione

Carica index.html, style.css, questions.js e app.js nella stessa directory pubblica di un hosting statico HTTPS. Distribuisci il link a index.html. Per lavorare senza rete distribuisci lo ZIP prima del corso. La versione ospitata non installa una cache offline.

## Personalizzazione

In questions.js modifica le coppie nome/obiettivo di missions e gli oggetti di questions. Mantieni gli id univoci e le missioni ordinate da 1 a 5. Per nuovi esercizi duplica un oggetto dello stesso tipo sostituendo una sfida esistente per conservare la struttura 5 × 3. Usa solo contenuti fidati, poiché alcuni campi vengono visualizzati come HTML.

- single, multi, compose e tree usano key come elenco crescente degli indici corretti di options, partendo da zero. L’ordine visivo casuale non altera gli indici.
- classify e match usano key[i] come indice di choices per la riga options[i].
- points stabilisce il valore. positive, corrective e hint gestiscono spiegazioni e suggerimenti.
- In app.js aggiorna anche gli indici degli avvisi di sicurezza in change se modifichi 2.1, 2.3 o 5.2. Il confronto teorico è associato a 3.2.
- Per cambiare il numero di sfide adegua soglie, conteggi, sblocchi e budget in app.js. Cambia la chiave rescue1 in lettura e scrittura a ogni revisione incompatibile per separare i salvataggi.
- Modifica style.css per tema, dimensioni e stampa. Prima del corso prova l’avvio e la ripresa sul browser aziendale.
