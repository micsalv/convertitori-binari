# Changelog

## 2.1.0 — 7 dicembre 2026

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
- Collaudo manuale pre-release riferito dal docente: 38/38 verifiche superate, di cui 6 nel modulo 01, 8 nel modulo 02, 7 nel modulo 03 e 17 trasversali.
- Verificati nei test riferiti: conversioni, casi limite, sincronizzazione, wordmark, favicon, navigazione, sezioni didattiche, tre temi, persistenza, layout a 320/390/768/1920 px, tastiera e focus, animazioni, stampa PDF e console.
- Versione 2.1.0 approvata il 7 dicembre 2026; integrazione tramite Pull Request #2 e deployment pubblico validato dal docente nella stessa data.
- Verifica manuale post-merge riferita dal docente: 6/6 controlli superati (ingresso, tre moduli, immagine Social Preview e README). Impostazioni del repository aggiornate dal docente.
- Verifica delle licenze tipografiche degli asset grafici: esito favorevole per Inter e DejaVu Sans Mono, senza redistribuzione dei font.
- Verifiche ufficiali delle anteriorità del nome e del simbolo non concluse; riserva accettata dal docente prima del merge. La resa delle anteprime sulle piattaforme di condivisione resta da verificare. Il collaudo manuale non costituisce certificazione di accessibilità.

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

