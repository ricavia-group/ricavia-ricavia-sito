# Note della war room · domenica 27 dicembre 2026

## Bozza 1 · `1-sciopero-rfi-roma-venerdi-12-febbraio`

### Revenue manager

**Esito: APPROVED**

Il meccanismo regge: lo sciopero RFI COA Roma (prospetto MIT riletto oggi, pagina 3: 12/02/2027, UILT-UIL e ORSA Ferrovie, 9.01-16.59, territoriale, proclamato il 14/12) cade sul giorno di arrivo di un weekend in cui l'Osservatorio legge meno alberghi prenotabili. In una notte così la camera liberata con qualche giorno di anticipo si può rivendere: la leva è la scadenza di cancellazione, non la tariffa. ADR stabile, occupazione e RevPAR in calo con intensità bassa: coerenti con il glossario.

Verifiche fatte
- Prospetto MIT: riga confermata
- Offerta Trenitalia SEINAZIONI27: condizioni confermate (non modificabile né rimborsabile, cambio non consentito, tiRimborso a 3 euro, biglietto della partita richiesto)
- Osservatorio (`indicatori.json`, letto_il 27/12): 5/2 856, 6/2 796, 11/2 889, 12/2 785, 13/2 714, 20/2 823 su 990; giovedì 4/2 897, giovedì 18/2 894

Correzioni (nel mio ambito)
- Occupazione: aggiunta la notte del 13 per i soggiorni cancellati per intero
- Pick-up: finestra dalla conferma dello sciopero all'11 febbraio, notti del 12 e del 13
- RevPAR: allineato all'occupazione
- Costi operativi: aggiunto il segmento, tolti gli spostamenti del personale con i regionali (presupponevano fasce garantite non confermate), voce condizionata
- Azioni da 4 a 3: la data di verifica (lunedì 8 febbraio) unita ai messaggi agli ospiti in treno
- Azioni 2 e 3: niente fasce garantite date per valide; nuova indicazione sul contatto con l'ospite che non arriva il 12 prima di registrare il mancato arrivo, per tenere la camera del 13
- Tesi: «domanda normale» del giovedì 11 sostituita con «come gli altri giovedì di febbraio» (l'Osservatorio misura disponibilità, non domanda)

Segnalazioni
- Rimborsi Trenitalia per sciopero (fuori dal mio ambito): la pagina «I rimborsi» prevede il rimborso integrale del biglietto non usato «in caso di sciopero, a partire dalla dichiarazione dello sciopero e fino alla partenza del treno prenotato». Non dice in modo esplicito se vale per le offerte non rimborsabili come SEINAZIONI27. La frase «Le condizioni sono rigide…» non è sbagliata, ma senza questo dato il lettore può pensare che il tifoso non abbia alternative. Da valutare con il giornalista e il capo redattore
- Rischio fotocopia: il titolo del 26/11 dice già «il rischio è la camera cancellata tardi», e la blockquote ripete l'idea. La tesi è diversa (qui la cancellazione anticipata si rivende), ma le azioni nuove sono solo due: scadenza di cancellazione e contatto prima del mancato arrivo. Arrivi in treno, arrivo spostato e ricevimento della sera ripetono voci della lezione del 23/12. Decide il capo redattore
- Nel prospetto c'è anche lo sciopero ferroviario nazionale USB del 1° febbraio (9-17): con due scioperi a 11 giorni di distanza la Commissione di garanzia potrebbe chiedere modifiche. Prima del merge serve un nuovo controllo
- «Escluse le notti delle feste di fine anno»: lunedì 28 dicembre ha 787 alberghi prenotabili, appena sopra i 785 del 12 febbraio. Più sicuro scrivere «escluse le notti dal 28 dicembre al 2 gennaio»
- Durata del soggiorno non aggiunta: la notte del giovedì 11 è una notte in più, con direzione incerta

Ruolo di Ricavia (proposta): Ricavia guarda canale per canale le condizioni di cancellazione delle prenotazioni già acquisite e la loro scadenza, perché sono loro a decidere se una camera liberata torna in vendita alla tariffa del venerdì. La tariffa del weekend segue il pick-up della partita, non lo sciopero

### SEO director

**Esito: VETO** (Tema già trattato; il veto non ferma la war room, tutti i campi SEO sono compilati)

Controllo dei duplicati: il registro, gli scartati del 15/12 e del 23/12, i pubblicati su main (03/11 Sei Nazioni, 03/11 sciopero treni, 26/11 scioperi trasporti) e tools/seo.json
- **Proposta del 15/12** (Italia-Irlanda, NO-GO, bloccata fino al 29/12, 12 giorni fa): stessa notte, stesso weekend con San Valentino, stesso fatto dell'Osservatorio (venerdì 12 con meno alberghi prenotabili fuori dalle feste: 793 allora, 785 oggi; giovedì 11 a 889 in entrambe). Le condizioni per riproporla non ci sono: il sabato 13 ha una sola lettura e nessun dato sui tifosi irlandesi. L'offerta Trenitalia era già nell'articolo del 03/11
- **Proposta del 23/12** (sciopero dei treni, NO-GO, bloccata fino al 6/1, 4 giorni fa): stesso blocco di impatto (occupazione ↓ bassa, pick-up ↓ bassa, ADR =, RevPAR ↓ bassa, costi operativi ↑ bassa per il personale). Le azioni 2 e 3 ripetono le azioni 1 e 3 del 23/12 (arrivi in treno, arrivo spostato o la notte prima, turni del ricevimento), e l'idea dell'orario di arrivo spostato ripete la blockquote del 23/12. La lezione del 23/12 chiede la quota di arrivi in treno, il trasporto locale di Roma o una risposta di Ricavia su Termini: la bozza non ne ha nessuno
- **Cosa è nuovo**: la tesi rovescia gli scioperi su notti feriali (qui la camera liberata in anticipo si rivende). Due azioni sono nuove: la scadenza di cancellazione gratuita e il contatto con l'ospite prima di registrare il mancato arrivo. La prima però è vicina all'azione 2 del 03/11 («Allineare le condizioni di cancellazione»), e la formula della tesi è il titolo del 26/11 («il rischio è la camera cancellata tardi»). Se il capo redattore giudica la tesi nuova abbastanza, può superare il veto con una motivazione scritta
- **Per riproporla dopo il 6/1**: servono i treni coinvolti comunicati da RFI o Trenitalia, la quota di arrivi in treno con fonte, oppure le notti del 12 e del 13 lette in più giorni con un andamento diverso dalle notti vicine

Campi compilati in meta.json
- slug: `sciopero-rfi-roma-hotel-cancellazioni-tardive` (6 parole, nessuna data, unico)
- categoria: `trasporti`
- title_seo: «Sciopero RFI e hotel a Roma: cancellazioni tardive · Ricavia» (60 caratteri, contati con script, unico)
- description: «Sciopero RFI a Roma venerdì 12 febbraio, vigilia di Italia-Irlanda: la scadenza di cancellazione delle prenotazioni, gli ospiti in treno e gli arrivi della sera» (160 caratteri, unica)
- keyword: principale «sciopero RFI Roma hotel» («sciopero treni hotel Roma» è già del 03/11); secondarie «sciopero treni 12 febbraio Roma», «cancellazione gratuita hotel sciopero», «sciopero treni weekend Italia-Irlanda»
- related_intro: «Per preparare cancellazioni e tariffe nei weekend di partita, approfondisci»
- related: /journal/sei-nazioni-hotel-roma-tariffe/ e /journal/sciopero-treni-hotel-roma-prenotazioni/ (già su main, non ripetono collegamenti del corpo)

Correzioni sul corpo (solo nel mio ambito)
- Apertura, prima frase riscritta per la keyword: «Uno sciopero RFI di otto ore, dalle 9.01 alle 16.59, riguarda venerdì 12 febbraio il personale che lavora alla circolazione dei treni nell'area di Roma, il giorno prima di Italia-Irlanda all'Olimpico, e può toccare gli ospiti del tuo hotel che viaggiano in treno». Fatti invariati. Non comincia più con la data e non scrive più che lo sciopero l'ha proclamato il personale: l'hanno proclamato UILT-UIL e ORSA Ferrovie
- Terzo h3: «Venerdì 12: conta quando arriva la cancellazione» diventa «Sciopero RFI e hotel a Roma: conta quando arriva la cancellazione»
- Collegamenti interni naturali: 2 (/osservatorio/ e l'articolo del 26/11), nel limite; nessuno spostato

Segnalazioni fuori dal mio ambito
- Virality director: la blockquote riprende il titolo del 26/11; il titolo di lavoro segue lo schema «Sciopero … giorno:» del 03/11 e del 23/12
- Apertura: «tuo hotel» compare nella prima e nella seconda frase, una ripetizione lieve che non posso togliere dalla seconda
- Resta aperta la segnalazione del revenue manager su «escluse le notti delle feste di fine anno»
- Cannibalizzazione: con il 03/11 e il 26/11 sarebbero tre pagine sullo stesso intento (cancellazioni dell'hotel per uno sciopero)

Ruolo di Ricavia (proposta): chi cerca «sciopero RFI Roma hotel» vuole sapere quali prenotazioni del weekend rischia di perdere e quando. Il passo successivo naturale è il revenue management (/revenue-management/): ogni giorno, nella settimana prima dello sciopero, si leggono le condizioni di cancellazione per canale, il pick-up e le camere tornate in vendita. In alternativa c'è l'Hotel Score (/hotel-score/)

### Virality director

**Esito: APPROVED** (giudica solo il racconto; sul veto del SEO director decide il capo redattore)

C'è una storia da raccontare: in un weekend con meno alberghi in vendita la camera cancellata con giorni di anticipo può trovare un altro ospite, quella cancellata la sera prima molto meno. È il punto nuovo rispetto agli scioperi su notti feriali, e porta a un'azione concreta (la scadenza di cancellazione) che il titolo può promettere e il corpo mantiene.

Mood: **serio**. Riga «trasporti, scioperi» della matrice; impatto basso e condizionato alla conferma, quindi niente drammatico. La partita è contesto: vale la riga più restrittiva e il corpo ha un registro di servizio

Titolo: «Sciopero RFI prima di Italia-Irlanda: la camera cancellata presto può tornare in vendita» (88 caratteri, tipo conseguenza)
- Il titolo di lavoro aveva 114 caratteri, oltre il limite di 90, e seguiva lo schema «Sciopero … data:» del 03/11 e del 23/12
- Parte dalla keyword del title_seo («Sciopero RFI») e dice il lato nuovo della tesi, non il rischio della cancellazione tardiva, che è già il titolo del 26/11
- Non usa «vigilia di Italia-Irlanda», l'attacco del titolo della proposta del 15/12
- Tipi dei giorni precedenti: 25/12 contrasto, 22/12 conseguenza, 20/12 domanda, 26/12 (scartato) domanda

Sottotitolo: «Lo sciopero del personale RFI dell'area di Roma, dalle 9.01 alle 16.59, cade sul giorno di arrivo del weekend di Italia-Irlanda e San Valentino. Come controlli la scadenza di cancellazione delle prenotazioni del 12, gli arrivi in treno e il ricevimento della sera»

Alternative
- Domanda: «Weekend di Italia-Irlanda e sciopero RFI: fino a quando l'ospite del 12 cancella gratis?» (88)
- Dato con fonte: «Per il MIT otto ore di sciopero RFI il 12 febbraio: controlla la scadenza di cancellazione» (90)
- Contrasto: «Cancellata giorni o ore prima: con lo sciopero RFI del 12 febbraio non è la stessa camera» (89)

Correzione sul corpo (solo la blockquote)
- Prima: «In una notte con domanda la cancellazione non è il problema. Lo è la cancellazione che arriva tardi», quasi alla lettera il titolo del 26/11
- Dopo: «In un weekend con domanda una camera cancellata giorni prima è una camera da rivendere. Cancellata la sera prima, spesso è solo una camera libera». Contrasto tra camera da rivendere e camera libera, senza numeri né nomi, con parole diverse dal paragrafo che la precede. La costruzione è diversa dalle blockquote del 23/12 («Lo sciopero non sposta… Sposta…») e del 03/11 («Uno sciopero non si compensa…»)

Segnalazioni
- Posizione della blockquote: segue il paragrafo sugli orari di arrivo, mentre la prova è nel paragrafo prima, sulla camera liberata in anticipo. Non l'ho spostata, perché il mio ambito è solo la frase. Chiude comunque la sezione «conta quando arriva la cancellazione»
- Il titolo si appoggia sul confronto dell'Osservatorio in una sola lettura, che il corpo usa con prudenza («ha più probabilità»). Se il capo redattore toglie o riduce quel paragrafo, il titolo perde la prova: in quel caso conviene l'alternativa con il MIT
- Rischio fotocopia: titolo, alternative e blockquote evitano le formule del 26/11, del 15/12 e del 23/12. Sul tema decide il capo redattore
- La segnalazione del revenue manager sui rimborsi Trenitalia non tocca titolo e sottotitolo, che non parlano delle condizioni del biglietto

Ruolo di Ricavia (proposta): il paragrafo chiude bene se riprende il contrasto del titolo. Ricavia guarda prima quando scadono le cancellazioni delle prenotazioni già acquisite, canale per canale, perché una camera liberata in tempo torna in vendita alla tariffa del venerdì (/revenue-management/)
