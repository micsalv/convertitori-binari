![SwappyBase — Sistemi di numerazione](./banner.svg)

# SwappyBase — Sistemi di numerazione

**SALVEMINI / LAB · Computer Science Education / 02 · Versione 2.1.0**

*Comprendere. Convertire. Verificare.*

Strumenti didattici interattivi per lo studio dei sistemi di numerazione e dei metodi di conversione tra basi differenti.

SwappyBase è un'applicazione didattica dell'ecosistema SALVEMINI / LAB, già pubblicata con il nome BASE / LAB. Il rebranding conserva gli strumenti, gli algoritmi, i contenuti e gli indirizzi esistenti.

Il progetto è rivolto a studenti e docenti della scuola secondaria di secondo grado, con particolare riferimento al Liceo Scientifico – opzione Scienze Applicate.

**Autore:** [Prof. Michele Salvemini](https://github.com/micsalv)

[Accedi agli strumenti interattivi (versione pubblicata)](https://micsalv.github.io/convertitori-binari/)

## 01 / Strumenti disponibili

| Strumento | Metodo | Caratteristiche |
|---|---|---|
| [Binario ↔ Decimale](https://micsalv.github.io/convertitori-binari/binario-decimale/) | Calcolo posizionale e divisioni successive | Pulsanti interattivi dei bit, visualizzazione dei pesi e tabella delle divisioni |
| [Base N ↔ Decimale](https://micsalv.github.io/convertitori-binari/base-n/) | Generalizzazione dei metodi di conversione | Basi intere da 2 a 16, interi non negativi fino a 9007199254740991, visualizzazione dei passaggi |
| [Binario ↔ Base 2ⁿ](https://micsalv.github.io/convertitori-binari/potenze-di-2/) | Raggruppamento ed espansione dei bit | Basi 4, 8, 16 e 32, ingresso binario fino a 32 bit, padding e sincronizzazione reciproca |

### Interfaccia comune

Navigazione tra i tre moduli, sezioni Laboratorio, Quadro teorico ed Esercizio guidato, tema chiaro/scuro o automatico e layout responsive. Il modulo 01 conserva il limite di 8 bit; nel modulo 02 il generatore casuale resta nell'intervallo 0–255.

## 02 / Obiettivi didattici

- Comprendere il funzionamento dei sistemi di numerazione posizionali.
- Comprendere il significato del peso delle cifre.
- Applicare il metodo delle divisioni successive.
- Generalizzare i procedimenti di conversione.
- Comprendere il metodo del raggruppamento dei bit.
- Verificare autonomamente i risultati e individuare eventuali errori.

## 03 / Utilizzo didattico

Gli strumenti sono utilizzabili direttamente nel browser, da computer, tablet o smartphone, senza installare programmi aggiuntivi.

### Percorso consigliato

1. Binario ↔ Decimale: introduzione ai metodi di conversione.
2. Base N ↔ Decimale: generalizzazione dei procedimenti.
3. Binario ↔ Base 2ⁿ: applicazione del metodo dei raggruppamenti.

### Metodo di lavoro

Prima di utilizzare il convertitore, eseguire il procedimento manualmente.

Utilizzare successivamente lo strumento per verificare il risultato, osservare i passaggi e individuare eventuali errori.

Ogni strumento comprende una scheda teorica, un esercizio guidato e la possibilità di stampare il materiale in formato PDF attraverso il browser.

## 04 / Tecnologie

- HTML5
- CSS3
- JavaScript
- GitHub Pages

## 05 / Struttura del repository

- `index.html`: accesso diretto al primo modulo.
- `base-lab/`: stile e comportamento condivisi; il nome tecnico storico è conservato per compatibilità.
- `base-lab/assets/`: wordmark e favicon di SwappyBase.
- `binario-decimale/`: conversioni binario-decimale.
- `base-n/`: conversioni tra base N e decimale.
- `potenze-di-2/`: conversioni mediante raggruppamento dei bit.

Ogni strumento mantiene separati struttura, stile e comportamento.

## 06 / Altri progetti didattici

[Didattica Informatica](https://github.com/micsalv/didattica-informatica)

Escape room, flashcard e risorse didattiche interattive per l'insegnamento della programmazione e dei fondamenti dell'Informatica.

## 07 / Versioni

La versione 2.1.0 introduce il rebranding SwappyBase, approvato il 7 dicembre 2026. La precedente release [v2.0.0](https://github.com/micsalv/convertitori-binari/releases/tag/v2.0.0) conserva lo storico di BASE / LAB.

Il collaudo manuale pre-release riferito dal docente ha superato 38 verifiche su 38 (21 funzionali e 17 trasversali). Il rebranding è stato integrato tramite la [Pull Request #2](https://github.com/micsalv/convertitori-binari/pull/2). Il deployment pubblico è stato validato dal docente con 6 controlli su 6 e le impostazioni GitHub sono state aggiornate dal docente.

La versione 2.1.0 è operativa online dal 7 dicembre 2026.

Consulta il [CHANGELOG](CHANGELOG.md) per lo storico delle versioni.

## 08 / Licenza

Il progetto è distribuito con licenza MIT.

Per ulteriori informazioni consultare il file [LICENSE](LICENSE).

---

Se ritieni utile questo progetto, puoi sostenerne la diffusione assegnando una Star al repository o condividendolo con altri docenti.

**Prof. Michele Salvemini · SALVEMINI / LAB · Computer Science Education**
