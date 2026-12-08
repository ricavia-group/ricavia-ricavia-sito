# Note della war room · 2026-12-08

## Revenue manager · 1-ponte-immacolata-domenica-hotel-roma

**Esito: DA RIVEDERE** (correzioni fatte nelle mie sezioni e nelle frasi del corpo sul meccanismo; restano segnalazioni per capo redattore, giornalista e virality director)

Verifica dei numeri: tutti i valori dell'articolo corrispondono a `assets/data/indicatori.json` e ai commit «Indicatori del giorno» (serie serale e calendario, 990 alberghi). Nessun numero inventato

Problemi trovati e corretti
- «Notte più piena» e «la domanda ha comprato»: l'Osservatorio misura la disponibilità (pieni, fuori vendita, soggiorno minimo), non le vendite. Riscritto come disponibilità
- Lunedì 7 confrontato solo con lunedì 23 novembre (20,8%); il lunedì 30 novembre (10,1%) era nella scheda fonti e mancava nel testo. Aggiunto: il lunedì 7 si è scostato poco dai lunedì normali, la tesi regge
- «Quadruplicata»: vero solo rispetto al 29 novembre; precisato
- Pasqua: occupazione da «alta» a «media», con la differenza tra ponte di quattro giorni e Pasqua di tre; finestra del pick-up 26-28 marzo
- Azioni: unite le due sulla domenica (tariffa dedicata + pick-up contro il sabato), aggiunta un'azione nuova sulla notte di Pasquetta (non estendere in automatico tariffa e soggiorno minimo del fine settimana), aggiunto all'azione 1 il controllo del proprio soggiorno minimo sulla domenica

Da decidere fuori dal mio ambito
- Più libri più liberi alla Nuvola dal 4 all'8 dicembre: fattore di domanda non nominato nel corpo
- Soggiorno minimo come parte del salto della domenica (lo consigliava l'articolo di novembre)
- Analogia con Pasqua ambivalente: la domenica 28 precede l'ultimo giorno libero, come il lunedì 7 che si è mosso poco
- Rischio fotocopia sulle azioni (lezione del 25 novembre) e secondo articolo dell'Osservatorio in due giorni
- Blockquote «Un ponte non riempie il giorno di ferie…»: generalizza da un ponte e usa «riempie»
- h3 «un lunedì come gli altri»: regge solo rispetto al 23 novembre

## SEO director · 1-ponte-immacolata-domenica-hotel-roma

**Esito: APPROVED** (sulla parte SEO; nessun veto per doppione)

Campi scritti in `meta.json`
- slug: `ponte-immacolata-disponibilita-hotel-roma` (5 parole, senza giorni né date; il nome della cartella contiene «domenica», l'editore usa lo slug nuovo)
- categoria: `prezzi` → `dati` (la causa della notizia è la lettura dell'Osservatorio)
- title_seo: «Disponibilità hotel a Roma nel ponte Immacolata · Ricavia» (57 caratteri)
- description: 157 caratteri, senza punto finale e senza cifre provvisorie
- keyword principale «disponibilità hotel Roma ponte Immacolata», distinta da «ponte dell'Immacolata hotel Roma» dell'8 novembre per evitare due pagine sulla stessa ricerca; 4 secondarie
- related: calendario della domanda di Roma e articolo del 7 dicembre sul soggiorno minimo a Capodanno (nessuno ripete i collegamenti del corpo)

Corpo (solo keyword): prima frase dell'apertura con «i dati sulla disponibilità degli hotel» e primo h3 con «disponibilità degli hotel»; fatti, numeri e fonti invariati. Collegamenti interni naturali: 2, validi

Doppioni: l'articolo dell'8 novembre sullo stesso ponte è fuori dai 14 giorni ed era una previsione; quello del 7 dicembre usa l'Osservatorio su un'altra notte e un altro vincolo; il NO-GO «feste hotel Roma» (bloccato fino al 9 dicembre) riguarda Natale e Capodanno. Nessun veto

Al capo redattore
- Parte su Pasqua: per quelle notti non c'è un dato con fonte, solo l'analogia; le azioni «tariffa dedicata» e «pick-up alla stessa distanza» sono già uscite (lezione del 25 novembre)
- Secondo articolo dell'Osservatorio in due giorni: rischio fotocopia da valutare
- h3 «un lunedì come gli altri»: concordo con il revenue manager (regge solo contro il 23 novembre)
- Data di lettura dell'Osservatorio esplicita nel corpo solo per sabato 5

## Virality director · 1-ponte-immacolata-domenica-hotel-roma

**Esito: APPROVED** (sul racconto: la storia c'è, è un consuntivo che ribalta l'attesa con dati propri)

Campi scritti in `meta.json`
- titolo: «Ponte dell'Immacolata nei dati: a Roma è cambiata la domenica, non il lunedì di ferie» (85 caratteri, tecnica contrasto, «è cambiata» e non «si è riempita»)
- sottotitolo: «Le letture dell'Osservatorio Ricavia, fatte la sera prima di ogni notte, mettono a confronto il ponte con le settimane normali. Cosa rileggere nei tuoi dati e come decidere la tariffa della domenica di Pasqua 2027»
- mood: serio (corpo tecnico e prudente, analogia su Pasqua condizionata)
- alternative: domanda («Dopo l'Immacolata, la domenica di Pasqua merita una tariffa diversa dalle altre domeniche?»), dato con fonte («Osservatorio Ricavia: domenica del ponte, 42,8% di alberghi di Roma non prenotabili»), conseguenza («Il lunedì di ferie ha cambiato poco il ponte: per Pasqua 2027 guarda la domenica 28 marzo»)

Corpo (solo blockquote), accolta la segnalazione del revenue manager
- prima: «Un ponte non riempie il giorno di ferie. Riempie la notte che di solito si vende meno»
- dopo: «In questo ponte il giorno di ferie ha cambiato poco la disponibilità. La differenza è arrivata la domenica, una delle notti di solito più libere»
- limitata a questo ponte, parla di disponibilità e non di camere vendute, nessun numero né nome, contrasto tra giorno di ferie e domenica

Al capo redattore
- Pasqua resta fuori dal titolo principale: l'analogia è condizionata e ambivalente
- h3 «un lunedì come gli altri»: concordo con revenue manager e SEO director, meglio «poco diverso dai lunedì normali»
- Secondo articolo dell'Osservatorio in due giorni: taglio narrativo diverso, il rischio fotocopia lo decidi tu
