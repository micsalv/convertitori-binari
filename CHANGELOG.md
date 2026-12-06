# Changelog

## 2.0.0 — Candidata alla release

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
- Pubblicazione su main e verifica del deployment ancora da effettuare.
