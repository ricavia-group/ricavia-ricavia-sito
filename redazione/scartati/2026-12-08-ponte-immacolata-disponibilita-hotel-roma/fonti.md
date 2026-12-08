# Fonti · ponte-immacolata-domenica-hotel-roma

Tutte le letture dell'Osservatorio sono state ricavate dal file `assets/data/indicatori.json` sul ramo `main` e dalle sue versioni giornaliere nella storia del repository (commit «Indicatori del giorno» dal 25 novembre all'8 dicembre 2026). Solo valori aggregati di Roma, mai di un singolo hotel; ogni valore riguarda tutti i 990 alberghi seguiti (nessuna mediana sotto i 5 hotel)

## 1. Osservatorio Ricavia · serie «notte successiva» (lettura della sera prima, ore 23.30)

- **Editore:** Ricavia
- **Link:** https://ricavia.com/osservatorio/ (nel testo: `/osservatorio/`)
- **Letta il:** 2026-12-08 (dati letti su Booking tra il 21 novembre e il 7 dicembre 2026)
- **Cosa conferma** (campo `serie`: notte, % alberghi non prenotabili su 990, prezzo mediano degli alberghi prenotabili, ricerca 2 adulti, 1 notte):
  - venerdì 27 novembre 30,2% · 138 euro; venerdì 4 dicembre 17,3% · 135 euro
  - sabato 28 novembre 37,0% · 134 euro; sabato 5 dicembre 59,7% · 178 euro (399 alberghi prenotabili, campo `ultimo` del 4 dicembre sera)
  - domenica 22 novembre 12,8% · 138 euro; domenica 29 novembre 10,6% · 108 euro; domenica 6 dicembre 42,8% · 163 euro
  - lunedì 23 novembre 20,8% · 128 euro; lunedì 30 novembre 10,1% · 113 euro; lunedì 7 dicembre 21,4% · 136 euro
  - martedì 1° dicembre 18,0% · 131 euro; martedì 8 dicembre 8,0% · 130 euro
- **Metodo** (dal campo `fonte`): «Booking, ricerca per 2 adulti e 1 notte a Roma, letta la sera prima». Non prenotabile = pieno, fuori vendita su Booking o con soggiorno minimo

## 2. Osservatorio Ricavia · calendario delle notti (letture del mattino, ore 3.50 circa)

- **Editore:** Ricavia
- **Link:** https://ricavia.com/osservatorio/
- **Letta il:** 2026-12-08
- **Cosa conferma** (campo `calendario`, alberghi prenotabili su 990 e mediana):
  - sabato 5 dicembre: 672 (letto il 23 novembre, mediana 193) → 636 (30 novembre) → 600 (2 dicembre) → 491 (4 dicembre, mediana 201)
  - domenica 6 dicembre: 769 (23 novembre) → 743 → 726 → 683 (4 dicembre) → 629 (5 dicembre)
  - lunedì 7 dicembre: 857 (23 novembre, mediana 163) → 858 (30 novembre) → 853 (2 dicembre) → 848 (4 dicembre) → 826 (5 dicembre) → 800 (6 dicembre, mediana 141)
- **Nota:** il calendario e la serie serale sono due letture in orari diversi; nel testo uso il calendario solo per il percorso delle due settimane e la serie serale per il valore finale

## 3. Ponte dell'Immacolata a Roma: il soggiorno minimo parte dal venerdì o dal sabato?

- **Editore:** Ricavia (Journal, 8 novembre 2026)
- **Link:** https://ricavia.com/journal/ponte-immacolata-hotel-roma-soggiorno-minimo/ (nel testo: collegamento interno)
- **Letta il:** 2026-12-08
- **Cosa conferma:** il calendario del ponte (sabato 5 - martedì 8, lunedì 7 giorno di ferie); lo sciopero generale con treni fermi dalle 21 di giovedì 3 alle 21 di venerdì 4 dicembre, come riportato nell'articolo (fonti originali: Tecnica della Scuola e Qualitytravel su prospetto MIT); la previsione «bassa la notte del 7»

## 4. Data di Pasqua 2027

- Pasqua cade domenica 28 marzo 2027, Pasquetta lunedì 29 marzo (calcolo del calendario gregoriano, controllato con l'algoritmo di Gauss; la stessa data compare in `redazione/conoscenze/cnr-rapporto-turismo.md`). Fatto di calendario, nessun link nel testo

## Fonti cercate e non usate

- Calendario scioperi CGSSE e MIT (per lo sciopero del 4 dicembre): entrambi i siti hanno risposto con errore 503 l'8 dicembre; il fatto è di contorno e viene dall'articolo Ricavia di novembre
