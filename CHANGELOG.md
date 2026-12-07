# Changelog

## Non rilasciato — SwappyBase

### Identità e documentazione
- Nuova denominazione SwappyBase, applicazione dell'ecosistema SALVEMINI / LAB.
- Wordmark GPT-SB01 Evolution v01 e favicon approvati; integrazione nelle tre pagine dei moduli.
- Aggiornamento del titolo e del collegamento nella pagina di ingresso, titoli dei moduli, firma dell'ecosistema e README.
- Integrazione del banner README e della Social Preview approvati; metadati Open Graph completi.

### Compatibilità
- Repository, indirizzi GitHub Pages, directory dei moduli e storico delle release invariati.
- Quattro script JavaScript e tre fogli di stile specifici dei moduli invariati rispetto alla base di sviluppo.
- Contenuti, algoritmi, navigazione, sezioni didattiche e preferenza del tema preservati nei sorgenti.
- Licenza MIT invariata.

### Collaudo
- Confronto statico dei file e verifica degli hash del wordmark e della favicon rispetto ai master approvati.
- Banner e Social Preview verificati tramite confronto degli hash Git con i file approvati.
- Da completare: collaudo funzionale nel browser, accessibilità, temi, responsive, stampa PDF e verifica del deployment.
- Numero della prossima release da approvare; nessuna pubblicazione effettuata.

## 2.0.0 — 6 dicembre 2026

### Interfaccia
- Identità BASE / LAB e palette Track & Field.
- Navigazione persistente tra i tre moduli e accesso diretto al primo.
- Sezioni Laboratorio, Quadro teorico ed Esercizio guidato.
- Temi chiaro, scuro e automatico; preferenza memorizzata quando disponibile.
- Layout mobile con navigazione compatta, griglia dei bit su due righe e tabelle ottimizzate.

### Correzioni funzionali
- Base N: eliminato il limite di 255 per l'inserimento manuale; limite di precisione Number.MAX_SAFE_INTEGER.
- Base 2ⁿ: sincronizzazione reciproca e segnalazione del superamento dei 32 bit significativi nella conversione inversa.
- Campi di inserimento Base N estesi.

### Compatibilità
- Conservati gli indirizzi dei tre moduli, i contenuti teorici, gli esercizi e la stampa tramite browser.
- Nessun framework aggiunto; licenza MIT invariata.

### Collaudo
- Verifica manuale funzionale, desktop, responsive, temi e stampa PDF riferita dal docente.

