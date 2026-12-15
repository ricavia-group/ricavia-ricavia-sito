# Decisione del capo redattore · martedì 15 dicembre 2026

| Bozza | Esito | Motivo | Blocco |
|---|---|---|---|
| 1 · `1-corali-vaticano-febbraio` (corali-vaticano-hotel-roma, eventi) | **GO** | null | nessuno |
| 2 · `2-venerdi-italia-irlanda-osservatorio` (italia-irlanda-hotel-roma-disponibilita, dati) | **NO-GO** | Tema già trattato (veto del SEO director accolto) | tema `osservatorio-venerdi-12-febbraio-2027-italia-irlanda-san-valentino` bloccato fino al 2026-12-29 |

Nessun RIMANDA oggi: nessun file `rimanda-N.md`

## Bozza 1 · Corali in Vaticano, 5-7 febbraio 2027 · GO

Perché: fatto nuovo con fonte primaria (l'organizzatore pubblica sede, programma, iscrizioni chiuse e alloggio escluso dalla quota), evento nella finestra tra 2 settimane e 6 mesi, mai trattato. Il dato dell'Osservatorio è letto in più giorni alla stessa distanza dall'arrivo: risponde alle lezioni del 19/11, del 20/11, del 26/11 e del 05/12. Revenue manager, SEO director e virality director APPROVED. Il segnale è moderato e il testo lo dice

Correzioni di forma (elencate anche nel verbale):

- Apertura senza data in testa; «tre giorni di convegno» diventa «un convegno» (il convegno occupa venerdì e sabato)
- Tolto un dettaglio senza fonte su mons. Frisina («che dirige il Coro della Diocesi di Roma»)
- Udienza e concerto attribuiti al programma provvisorio dell'organizzatore, con il collegamento
- Tolta la frase sul salto dei prezzi mediani del 4 dicembre: causa non chiarita, e il testo non usa prezzi
- Aggiunto il confronto con venerdì 22 e sabato 23 gennaio (29 e 32 alberghi prenotabili in meno, dati ricontrollati nella cronologia di `indicatori.json`): rende precisa la frase «il segnale è moderato». Aggiornati `fonti.md` e la fonte Osservatorio in `meta.json`
- «gli hotel lungo la linea possono» diventa «se il tuo hotel è lungo la linea, puoi»; in Impatto «Più forte tra Prati e Vaticano» diventa «Più probabile» (il dato è di tutta Roma); pick-up al condizionale
- Tagli di lunghezza senza cambi di fatti: corpo finale di circa 1.090 parole con il paragrafo Ricavia

Paragrafo Ricavia (un paragrafo, pratiche 4.1 n. 4 e n. 2, collegamento `/revenue-management/`):

> Quando l'organizzatore di un appuntamento vaticano pubblica date e orari, Ricavia parte dal programma per capire quali notti cambiano e ne prepara i prezzi prima che arrivino le richieste. In un weekend come questo il controllo settimanale del pick-up descritto nella pagina del revenue management mostra se il blocco chiesto da un coro rende più delle stesse camere vendute una per una

Griglia del GO: tutte le voci spuntate (dettaglio nel verbale di `meta.json`)

## Bozza 2 · Venerdì 12 febbraio, vigilia di Italia-Irlanda · NO-GO

Motivo: **Tema già trattato**. Il veto del SEO director è fondato

- L'articolo del 03/11 sul Sei Nazioni tratta lo stesso evento e la stessa notte, con lo stesso San Valentino. Indica già le azioni di base: tariffa propria per il venerdì, niente tariffe non rimborsabili scontate, decisione subito. Il dato dell'Osservatorio conferma la previsione e non cambia un'azione (lezione del 08/12)
- Le azioni nuove ripetono articoli degli ultimi 14 giorni:
  - soggiorno minimo deciso dalle prenotazioni con o senza la notte accanto (07/12)
  - pick-up della notte di evento confrontato con notti senza evento alla stessa distanza dall'arrivo (09/12)
  - offerta sul sito diretto con un servizio (07/12)
- Anche la forma della tesi ripete quella del 07/12: la notte con meno alberghi prenotabili del calendario, una sola lettura di tutta Roma
- Il dato è debole: una sola lettura, sabato 13 e domenica 14 non ancora nei dati, cause sommate (partita, San Valentino, soggiorni minimi)

`bloccato_fino`: **2026-12-29** (14 giorni). Dopo quella data il tema si ripropone solo con un fatto che cambia un'azione. Per esempio: le notti del 13 e del 14 lette in più giorni con un andamento diverso dal venerdì, oppure un dato con fonte sui tifosi irlandesi in arrivo (settore ospiti, voli dall'Irlanda)

Lezione proposta (per `lezioni.md`, la scrive l'editore):

`2026-12-15 · capo-redattore · Una lettura dell'Osservatorio che conferma la previsione già pubblicata su un evento (la notte di vigilia con meno alberghi prenotabili, la tariffa del venerdì decisa subito) non regge un secondo articolo sullo stesso weekend se le azioni nuove (soggiorno minimo deciso dalle prenotazioni con o senza la notte accanto, pick-up della notte di evento confrontato con notti senza evento alla stessa distanza dall'arrivo, offerta sul sito diretto con un servizio) sono già uscite negli ultimi 14 giorni: serve un dato che smentisca la previsione o cambi un'azione, come le notti accanto lette in più giorni con un andamento diverso o un dato con fonte sui tifosi in arrivo`

La bozza va in `redazione/scartati/2026-12-15-italia-irlanda-hotel-roma-disponibilita/`, senza paragrafo Ricavia

## Sostituzione e quadro della giornata

- La riserva non è pronta. Il Consiglio europeo a Roma ha bisogno della data sul sito del Consiglio europeo. Lo sciopero ENAV del 15 gennaio ha bisogno della conferma sul calendario del MIT o della Commissione di garanzia (oggi 503) e di un fatto nuovo rispetto al 26/11. Il giornalista prova una sostituzione solo se una delle due verifiche riesce; altrimenti la giornata chiude con 1 GO
- Mix con 1 GO: legato a Roma e che guarda avanti; nessun articolo di geopolitica o macro

## Da ricontrollare prima del merge (per l'editore)

1. Il programma dell'organizzatore è provvisorio («in aggiornamento»). Prima del merge ricontrolla:
   - l'udienza con il Papa, sabato 6 alle 10
   - il concerto, sabato alle 18
   - la Messa di domenica 7 alle 10

   Il calendario 2027 di vatican.va è ancora vuoto e la Sala Stampa non ha pubblicato un bollettino: se escono prima del merge, controlla anche quelli
2. Riapri le pagine Iscrizioni e Info dell'organizzatore. Ricontrolla le iscrizioni chiuse, l'alloggio escluso dalla quota, l'indicazione dell'Opera Romana Pellegrinaggi e la fermata Ottaviano: sono i fatti che reggono la tesi
3. Il corpo ha circa 1.090 parole, vicino al limite di 1.100. Se la copertina è generata, aggiungi la nota obbligatoria e ricontrolla il conteggio della build
4. Per la persona di Ricavia che gestisce l'Osservatorio: chiarire il salto di livello dei prezzi mediani segnalato dal revenue manager. Il 4 dicembre la mediana sale di 21 euro su 55 notti su 57, con gli alberghi prenotabili quasi fermi; il 26 novembre c'è un salto più piccolo, di 12 euro in meno. Finché la causa non è chiara, non usare confronti di prezzo tra letture a cavallo di queste date
