# Note della war room · martedì 15 dicembre 2026

## Revenue manager

### Controllo dei dati dell'Osservatorio (vale per entrambe le bozze)

- Ricalcolati tutti i valori del campo `calendario` dalla cronologia di `assets/data/indicatori.json` su `origin/main` (commit «Indicatori del giorno» dal 23 novembre al 15 dicembre). Tutti gli alberghi prenotabili e i prezzi mediani citati dal giornalista corrispondono ai dati; i calcoli (9, 47, 58; 80, 98) tornano
- **Problema trovato: salto di livello dei prezzi mediani nella lettura del 4 dicembre** (commit 7650c2e). Sulle 57 notti già presenti nella lettura del 2 dicembre il prezzo mediano sale in 55 casi, di 21 euro in mediana (da 0 a 58 euro), mentre gli alberghi prenotabili restano quasi fermi (−3 in mediana). Un salto più piccolo, in senso opposto, nella lettura del 26 novembre (−12 euro in mediana). Tra le altre letture consecutive la variazione mediana è tra −2 e 0 euro. Causa non nota (metodo, filtro, valuta, tasse incluse?): da chiarire con la persona di Ricavia che gestisce l'Osservatorio
- Conseguenza: un confronto di prezzo mediano tra una lettura prima del 4 dicembre e una dopo misura in parte il cambio di lettura. Entrambe le bozze confrontavano prezzi di febbraio (letti dopo il 4/12) con prezzi di fine gennaio (letti prima). Ho tolto quei confronti e lasciato quelli sugli alberghi prenotabili, che non hanno il salto
- Da tenere per i prossimi giorni: confronti di prezzo solo tra letture dal 4 dicembre in poi, oppure nella stessa lettura. Proposta di lezione per l'editore, se il capo redattore è d'accordo: «Prima di confrontare prezzi mediani dell'Osservatorio letti in giorni diversi si controlla che tra le due letture non ci sia un salto di livello su tutto il calendario (per esempio la lettura del 4 dicembre 2026, +21 euro su quasi tutte le notti): se c'è, il confronto si fa sugli alberghi prenotabili o nella stessa lettura»

Tabella di controllo, notti lette a 58-60 giorni dall'arrivo (alberghi prenotabili su 990):

| Notte | Lettura | Prenotabili |
|---|---|---|
| ven 22 gen | 23/11 | 873 |
| sab 23 gen | 26/11 | 843 |
| dom 24 gen | 26/11 | 915 |
| mar 26 gen | 28/11 | 902 |
| gio 28 gen | 30/11 | 909 |
| ven 29 gen | 01/12 | 891 |
| sab 30 gen | 02/12 | 869 |
| dom 31 gen | 02/12 | 923 |
| mar 2 feb | 05/12 | 893 |
| gio 4 feb | 07/12 | 891 |
| ven 5 feb | 07/12 | 844 |
| sab 6 feb | 09/12 | 811 |
| dom 7 feb | 09/12 | 890 |
| gio 11 feb | 13/12 | 889 |
| ven 12 feb | 15/12 | 793 |

### Bozza 1 · Corali in Vaticano, 5-7 febbraio · APPROVED

- Tesi regge: fonte primaria su programma e alloggio escluso; venerdì 5 e sabato 6 hanno meno alberghi prenotabili delle notti equivalenti di fine gennaio (−47, −58 contro −9 tra due martedì)
- Segnale moderato, più di quanto dica il testo: contro il weekend del 22-24 gennaio le differenze scendono a −29 (venerdì), −32 (sabato), −25 (domenica). Venerdì 5 e sabato 6 sono comunque le notti più basse del loro giorno tra il 20 gennaio e l'11 febbraio
- La domenica 7 non si muove «molto meno» (−33 contro la domenica 31 gennaio): corretta l'azione 1
- Tolti i prezzi mediani dal confronto e la frase sulle notti feriali di febbraio più care (effetto del salto del 4 dicembre: nella stessa lettura del 15/12 martedì e giovedì di febbraio hanno prezzi simili a fine gennaio (146 contro 143, 136 contro 139), venerdì, sabato e domenica più alti)
- Apertura: «i partecipanti cercano le camere adesso» senza fonte, corretta; pick-up riscritto
- Azione 2 (gruppi contro vendita singola) vicina all'azione 3 del 9/12: contesto diverso, la tengo, decide il capo redattore

### Bozza 2 · Venerdì 12 febbraio, Italia-Irlanda · APPROVED

- Dato confermato: 793 alberghi prenotabili, sotto ogni venerdì e sabato letto alla stessa distanza e sotto ogni notte del calendario del 15/12 fuori dalle feste; 183 euro è il prezzo più alto nella stessa lettura fuori dalle feste
- Tolti i prezzi 143 e 133 dei venerdì di gennaio (letture prima del 4/12); tesi corretta da «la domanda si forma prima» a «la disponibilità del mercato cala prima»
- Azione 1 quasi uguale all'articolo del 3/11: riscritta come controllo della tariffa già in vendita; azione 2 con il confronto del pick-up del proprio hotel; azione 3 senza «i tifosi ripartono dopo la partita», che contraddiceva la notte di sabato
- Limiti: una sola lettura per la notte del 12; il calo di disponibilità può dipendere anche dai soggiorni minimi che gli alberghi impostano sul weekend; il sabato 13 entra domani. Sovrapposizione con il 3/11 e, per l'azione 2, con il 7/12: giudizio del SEO director e del capo redattore
- Se il capo redattore deve scegliere una sola bozza basata sull'Osservatorio, dal punto di vista revenue la 1 è più solida (fatto nuovo con fonte primaria, più letture, azioni nuove)

## SEO director

### Bozza 1 · Corali in Vaticano, 5-7 febbraio · APPROVED

- Slug `corali-vaticano-hotel-roma`, categoria `eventi`
- Title: «Corali in Vaticano e hotel a Roma: le due notti · Ricavia» (57 caratteri)
- Description (151 caratteri): «Corali in Vaticano dal 5 al 7 febbraio: perché venerdì e sabato sono le notti da trattare a parte, cosa mostra l'Osservatorio e come rispondere ai cori»
- Keyword principale «corali Vaticano hotel Roma»; secondarie: nome dell'evento con l'anno, hotel Prati Vaticano gruppi, richieste di gruppo hotel, Osservatorio prezzi hotel Roma
- Related: «pellegrinaggi e gruppi dopo il Giubileo» (`/journal/roma-dopo-giubileo-cambia-chi-ospita/`), «febbraio nel calendario della domanda di Roma» (`/journal/calendario-roma-dodici-mesi-domanda-letti/`)
- Corpo: riscritta la prima frase dell'apertura (keyword nella stessa frase) e il primo h3 («Corali in Vaticano e hotel a Roma: programma e alloggio»); nessun fatto, numero o fonte cambiato. Collegamenti naturali: 2
- Duplicati: tema mai trattato; il concistoro del 05/12 era un altro evento, NO-GO per dati non verificabili. Il fatto nuovo (programma ufficiale, alloggio escluso dalla quota, dato dell'Osservatorio letto in più giorni alla stessa distanza) soddisfa le lezioni del 19/11 e del 26/11. Unica vicinanza: l'azione sui gruppi rispetto al 09/12, già segnalata dal revenue manager
- Collegamento proposto per il paragrafo Ricavia: `/revenue-management/`

### Bozza 2 · Venerdì 12 febbraio, Italia-Irlanda · VETO (tema già trattato)

- Campi compilati comunque: slug `italia-irlanda-hotel-roma-disponibilita`, categoria `dati`, title «Italia-Irlanda e hotel a Roma: la vigilia nei dati · Ricavia» (60 caratteri), description di 152 caratteri, keyword principale «Italia-Irlanda hotel Roma» (diversa da «Sei Nazioni hotel Roma» del 03/11), related verso Champions League (09/12) e Capodanno (07/12)
- Corpo: riscritta la prima frase dell'apertura e il secondo h3 («La vigilia di Italia-Irlanda nell'Osservatorio: meno hotel prenotabili a Roma»), che ripeteva la forma dell'h3 del 07/12 («N alberghi prenotabili su 990»)
- Perché il veto:
  - 03/11 (fuori dai 14 giorni, ma stesso evento, stessa notte, stesso San Valentino): il dato dell'Osservatorio conferma la previsione già pubblicata («le tariffe si decidono adesso», venerdì con tariffa propria, niente non rimborsabili scontate) e non cambia l'azione; lezione del 08/12
  - 07/12 Capodanno (dentro i 14 giorni): stessa forma di tesi (la notte più tesa del calendario dell'Osservatorio, una sola lettura), stesso paragrafo di metodo, stessa azione sul soggiorno minimo deciso dalla composizione delle prenotazioni, azione sul sito diretto vicina
  - 09/12 Champions League (dentro i 14 giorni): pick-up della notte di partita confrontato con notti senza evento alla stessa distanza dall'arrivo
- Cosa renderebbe riproponibile il tema: le letture di sabato 13 e domenica 14 (dal 16 e 17 dicembre) con un andamento diverso dal venerdì, che cambi la decisione sul soggiorno minimo del weekend, oppure un dato con fonte sui tifosi irlandesi in arrivo
- Copy fuori dal mio ambito: «ci si aspetta» nell'apertura (si impersonale)
- Collegamento proposto per il paragrafo Ricavia, se il capo redattore supera il veto: `/hotel-score/`

### Le due bozze insieme

- Slug, title, description e keyword distinti; nessun collegamento tra le due bozze; nessun title o description uguale a `tools/seo.json` o a `journal/`
- Se il capo redattore deve scegliere, dal punto di vista della ricerca la bozza 1 porta una keyword nuova sul sito; la bozza 2 metterebbe una seconda pagina sullo stesso weekend del 03/11

## Virality director

### Bozza 1 · Corali in Vaticano, 5-7 febbraio · APPROVED

- Titolo (85 caratteri, contrasto tra giorni): «Corali in Vaticano: la Messa è domenica, ma per il tuo hotel contano venerdì e sabato»
- Sottotitolo: «Le iscrizioni sono chiuse e l'alloggio non è compreso nella quota. Cosa mostra l'Osservatorio Ricavia sulle notti del 5 e del 6 febbraio e come preparare tariffa e condizioni scritte per le richieste dei cori»
- Mood: serio (evento religioso con udienza e Messa; il corpo ha un registro serio)
- Alternative: domanda («Corali in Vaticano a febbraio: blocco di camere per il coro o vendita una per una?»), dato con fonte («Corali in Vaticano: per l'Osservatorio Ricavia meno alberghi prenotabili venerdì e sabato»), conseguenza («Corali in Vaticano senza alloggio nella quota: richieste di gruppo per il tuo hotel»)
- Frase citabile nuova: «Il giorno più atteso di un evento non è sempre la notte più richiesta. La notte la indica il programma». La precedente diceva «le camere si riempiono» (occupazione, mentre il dato misura la disponibilità) e ripeteva lo schema della citazione del 03/11
- Nessun numero dell'Osservatorio nel titolo: contro il weekend del 22-24 gennaio la differenza scende a circa 30 alberghi (revenue manager), un «58 in meno» esagererebbe

### Bozza 2 · Venerdì 12 febbraio, Italia-Irlanda · APPROVED sul mio ambito (veto SEO da valutare)

- Titolo (90 caratteri, domanda sull'azione 1): «Venerdì 12 febbraio, vigilia di Italia-Irlanda: lo vendi ancora come un venerdì d'inverno?». Il titolo di lavoro aveva 102 caratteri, la metafora «più tesa» e un primato vero solo escludendo le feste
- Sottotitolo: «A due mesi dall'arrivo la notte prima della partita ha già meno alberghi prenotabili dei venerdì di gennaio. I limiti di una sola lettura dell'Osservatorio Ricavia, il confronto con il pick-up del tuo hotel e la domenica di San Valentino sul sito diretto» (attacco diverso dal sottotitolo del 07/12)
- Mood: serio (dati più sport; analisi prudente su una sola lettura)
- Alternative: dato con fonte («Per l'Osservatorio Ricavia la vigilia di Italia-Irlanda ha meno hotel liberi dei venerdì»), contrasto («Italia-Irlanda e San Valentino: il venerdì per i tifosi, la domenica per le coppie»), conseguenza («Italia-Irlanda il 13 febbraio: il soggiorno minimo lo decidono le prenotazioni del venerdì»)
- Frase citabile nuova: «Sul calendario è un venerdì d'inverno. Nella disponibilità degli alberghi di Roma è già la vigilia della partita». La precedente («La partita si gioca il sabato, ma…») ripeteva il titolo del 03/11
- Fuori dal mio ambito: nel box «In breve» «la notte più tesa del calendario» (metafora, manca «feste escluse»); proposta: «Il venerdì 12 ha meno alberghi prenotabili dei venerdì di gennaio». Resta «ci si aspetta» nell'apertura, già segnalato dal SEO director
- Racconto: il dato conferma il 03/11 invece di smentirlo; il titolo è una domanda di controllo, non una tesi nuova. Decide il capo redattore sul veto

### Le due bozze insieme

- Titoli di tipo diverso tra loro (contrasto, domanda) e rispetto agli ultimi due pubblicati (07/12 e 09/12, conseguenza); nessuna forma ripetuta tra titoli e sottotitoli del Journal
- Se esce una sola bozza, dal punto di vista del racconto la 1 è più forte: fatto nuovo con fonte primaria e un contrasto tra giorni che l'albergatore riconosce

## Art director

### Bozza 1 · Corali in Vaticano, 5-7 febbraio · APPROVED (copertina dalla libreria)

- Fonte: `libreria`, `assets/img/67868d0855.webp` (catalogo n110, «Piazza San Pietro e la Basilica vaticana dall'alto»), guardata nel repo: vista aerea di giorno con la Basilica, la piazza con l'obelisco, il tetto grigio dell'Aula Paolo VI a sinistra del colonnato e i palazzi di Roma intorno
- Perché: mostra in una sola foto i tre luoghi del programma (convegno in Aula Paolo VI, Angelus in piazza, Messa in Basilica); non è tra le immagini degli ultimi 10 articoli del Journal (ultimo uso come riserva il 21/11). Prima strada del manuale, nessun credito, nessuna nota AI in fondo all'articolo, conteggio parole invariato
- Alt (uguale ad alt_libreria): «Piazza San Pietro e la Basilica vaticana viste dall'alto in una giornata limpida, con il tetto grigio dell'Aula Paolo VI accanto al colonnato e i palazzi di Roma sullo sfondo»
- Ritaglio: originale 900x613; per il 16:9 e per social.jpg togliere in parti quasi uguali cielo in alto e giardini in basso, cupola, piazza e Aula Paolo VI restano nella fascia centrale
- Mood serio: composizione statica, luce naturale, nessuna persona riconoscibile, nessuna scritta
- Attenzione: la stessa foto è la copertina dell'articolo storico «Roma dopo il Giubileo» (settembre), citato in related come link di testo. Fuori dalla finestra dei 10 articoli, quindi ammessa; se la persona di Ricavia preferisce un'immagine diversa, alternativa stock gratuita vista in anteprima: 160604842 (facciata di San Pietro di giorno con le transenne vuote sul sagrato), con il limite dell'iscrizione sul fregio
- Vicinanza con il 7/12 (cupola in fondo a via della Conciliazione, di notte): qui vista aerea di giorno, soggetto la piazza e l'Aula Paolo VI
- Scartate in stock: interni della Basilica (filtro arancio e azzurro pesante, oppure oro dominante con iscrizione leggibile), Basilica al tramonto (troppo vicina al 7/12), spartiti e cori generici o con persone riconoscibili
- Per la libreria: manca un'immagine dell'Aula Paolo VI o di musica sacra (cantoria, leggii, organo)

### Bozza 2 · Italia-Irlanda · nessuna copertina (NO-GO del capo redattore)
