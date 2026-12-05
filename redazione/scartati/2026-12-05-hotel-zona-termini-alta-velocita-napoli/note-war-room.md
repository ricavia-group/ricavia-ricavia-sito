# Note della war room · 5 dicembre 2026

## Revenue manager

### Bozza 1 · Alta velocità Roma-Napoli, hotel zona Termini

- Esito: APPROVED (dopo le correzioni nel mio ambito)
- Tesi: regge. Il fatto nuovo rispetto al 10/11 è reale (ANSA verificata: circa 60 e 90 minuti in più via Formia e via Cassino, treni da e per il Nord che terminano o iniziano a Termini, modifiche inserite progressivamente nei sistemi di vendita). La direzione netta su occupazione e RevPAR resta incerta e la bozza lo dice; l'unico indicatore con direzione è il lead time (↓ bassa)
- Meccanismo corretto: un treno che termina a Termini è noto all'acquisto del biglietto; la notte non pianificata nasce soprattutto da una coincidenza persa. Corretta la frase del corpo e la voce Lead time
- Azione 1: il confronto con le notti 4-17 gennaio era contaminato da feste (mediana Osservatorio del 4 gennaio 170 euro) e da quattro concerti di Max Pezzali (13, 14, 16, 17 gennaio). Ora il confronto è con le notti 7-12 gennaio e le notti dei concerti si leggono a parte
- Azione 3: sostituita (ripeteva l'azione 2 del 10/11) con il cambio di data senza costi al posto del rimborso sulle prenotazioni dirette, nei limiti delle condizioni dei canali OTA
- Dati Osservatorio verificati su `indicatori.json` (843-923 alberghi su 990, mediane 136-149 euro, lettura del 5 dicembre)
- Da riverificare prima del merge: se una parte degli orari modificati è già in vendita (la frase «non hanno ancora pubblicato» potrebbe non essere più vera)
- Lunghezza: 1.095 parole senza markup, come prima

### Bozza 2 · Concistoro straordinario, hotel in Prati

- Esito: APPROVED, con segnalazione di effetto marginale
- Tesi: corretta e prudente (domanda piccola e mirata, nessuna tariffa da evento). Debole come articolo: nessuna fonte dice dove alloggiano cardinali e seguito, e per conoscenza generale non verificata molti alloggiano in residenze vaticane e case religiose
- Meccanismo corretto: con partenze di venerdì la notte del 25 è occupata; la finestra passa a 21-25 febbraio. Secondo il National Catholic Register (ripreso da Infovaticana) i lavori finiscono con il pranzo del 25
- Azione 1 rafforzata: controllo nei dati propri delle richieste arrivate nelle notti dei concistori di gennaio e giugno 2026, poi pick-up confrontato con le settimane vicine
- Fonte primaria: nessun comunicato su press.vatican.va al 5 dicembre per il concistoro di febbraio 2027 (ci sono quelli di gennaio e giugno 2026). Da riverificare prima del merge
- Metodo del pick-up già uscito il 17/11 e il 4/12: rischio fotocopia per il SEO director e il capo redattore

## SEO director

### Bozza 1 · Alta velocità Roma-Napoli, hotel zona Termini

- Esito: VETO (tema già trattato), campi SEO compilati comunque
- Confronto con il 10/11 (alta-velocita-roma-napoli-hotel, 25 giorni fa): fuori dai 14 giorni, fatti nuovi reali (minuti di deviazione, treni che terminano a Termini, finestra al 1° febbraio). Da solo non sarebbe duplicato
- Confronto con il 26/11 (scioperi-trasporti-roma-hotel-cancellazioni, 9 giorni fa): stessa tesi sul meccanismo (notti con poca domanda, camera cancellata difficile da rivendere, ospite bloccato che porta una notte in più) e azione 3 uguale (cambio di data al posto della cancellazione, già nell'azione 2 e nell'In breve del 26/11). Azione 1 è metodo già uscito; azione 2 riprende il 17/11 (fuori finestra) e la notte in più del 26/11
- Il fatto nuovo cambia il percorso del viaggio, ma nessuna fonte dice che cambia le notti vendute a Roma: occupazione, pick-up e RevPAR restano «?». Toglierebbe il veto un fatto come gli orari in vendita con numero e fascia oraria dei treni che terminano a Termini la sera
- slug `hotel-zona-termini-alta-velocita-napoli`; categoria `trasporti`
- keyword principale «hotel zona Termini» (non «alta velocità Roma-Napoli hotel», principale del 10/11: cannibalizzazione); già nella seconda frase dell'apertura e nell'h3 «Hotel zona Termini: tre viaggi che cambiano», nessuna modifica al corpo. Coincide con la keyword della bozza scartata il 26/11 (tema diverso, blocco non applicabile)
- title_seo «Hotel zona Termini e alta velocità Roma-Napoli · Ricavia» (56 caratteri); description 153 caratteri
- related: scioperi del 26/11 e concerti al Palazzo dello Sport del 17/11; collegamenti naturali nel corpo: 2, a posto

### Bozza 2 · Concistoro straordinario, hotel in Prati

- Esito: APPROVED
- Nessun articolo su concistori, Vaticano o Prati negli ultimi 14 giorni; tesi (domanda piccola e mirata, canale diretto, nessuna tariffa da evento) diversa dagli eventi del 17/11 e del 4/12
- slug `concistoro-cardinali-hotel-prati`; categoria `eventi`
- keyword principale «concistoro hotel Roma»: inserita nella prima frase dell'apertura («, una data da segnare nel calendario dell'hotel») e nell'h3 «Concistoro a Roma e hotel in Prati: una domanda piccola e mirata»
- title_seo «Concistoro e hotel a Roma: la domanda in Prati · Ricavia» (56 caratteri); description 157 caratteri, senza le date (annuncio ufficiale ancora assente)
- related: bassa stagione del 13/11 e articolo storico sul dopo Giubileo; collegamenti naturali nel corpo: 2, a posto
- Segnalazioni al capo redattore: fonte primaria assente (regole comuni, sezione 4: regge solo su testate); lezioni del 19/11 e del 20/11 (nessun dato su pernottamenti); «hotel» in due frasi di seguito nell'apertura dopo l'inserimento della keyword

## Virality director

### Bozza 1 · Alta velocità Roma-Napoli, hotel zona Termini

- Esito: APPROVED (c'è un taglio nuovo da raccontare: Termini come punto in cui alcuni viaggi dal Nord si interrompono, la notte prenotata tardi). Il VETO del SEO director non è del mio ambito: decide il capo redattore
- Mood: serio (trasporti senza vittime; impatto né alto né certo, quindi niente drammatico)
- Titolo: «Treni dal Nord fino a Termini a gennaio: per il tuo hotel conta la notte prenotata tardi» (88 caratteri, conseguenza). Il titolo di lavoro aveva 107 caratteri; il nuovo parte dal fatto nuovo e non ricalca il contrasto del 10/11 («notti a Roma in meno o in più»)
- Sottotitolo: «Dal 18 gennaio al 1° febbraio 2027 alcuni treni dal Nord terminano la corsa a Termini e i viaggi verso Napoli si allungano di 60-90 minuti. Cosa misurare nel pick-up e come tenere prenotabile la notte singola fino a sera»
- Alternative: domanda «Coincidenza persa a Termini: il tuo hotel accetta una prenotazione la sera stessa?» (82); dato «Verso Napoli fino a 90 minuti in più per ANSA: leggi il pick-up del tuo hotel a Termini» (87); contrasto «Roma-Napoli più lenta a gennaio: a Termini contano gli orari in vendita, non la notizia» (87)
- Citazione riscritta: «L'ospite che perde la coincidenza non pianifica la notte a Roma. La prenota la sera stessa, se trova la tua camera ancora in vendita». La precedente parlava dell'hotel in terza persona, usava «si fa trovare», dava per certa la notte in più e suggeriva una corsa tra hotel della zona
- Segnalazioni: apertura con una prima frase di circa 45 parole; frase sugli orari «non ancora pubblicati» da riverificare; l'alternativa dato regge solo con ANSA come fonte nominata

### Bozza 2 · Concistoro straordinario, hotel in Prati

- Esito: APPROVED, con segnalazione di articolo debole (un solo elemento concreto: le richieste arrivate con i concistori del 2026)
- Mood: serio (evento, ma corpo serio e tema religioso: niente ironia)
- Titolo: «Concistoro di febbraio: per il tuo hotel in Prati il segnale è nelle richieste del 2026» (87 caratteri, conseguenza). Il titolo di lavoro ricalcava il contrasto del 28/11 («…, non una notte di picco»); senza le date 22-25 perché manca l'annuncio della Sala Stampa vaticana
- Sottotitolo: «I cardinali tornano a Roma per il concistoro straordinario di Leone XIV, in attesa del programma ufficiale. Perché per il tuo hotel tra Prati e Borgo è una domanda piccola, cosa cercare nei tuoi dati e come rispondere alle richieste dirette»
- Alternative: domanda «Concistoro di febbraio: i precedenti del 2026 hanno portato richieste al tuo hotel?» (83); dato «Al concistoro di giugno 180 cardinali per Sky TG24: a febbraio una domanda mirata in Prati» (90); contrasto «Concistoro di febbraio: una riunione per i cardinali, richieste mirate per il tuo hotel» (87)
- Citazione accorciata: «Un concistoro riunisce i cardinali, non le folle. Per il tuo hotel conta la richiesta che arriva per email» (tolto «, non la piazza piena», doppione di «non le folle»)
- Segnalazioni fuori dal mio ambito: «primo motore della domanda» (metafora vietata da stile.md; proposta «decide gran parte della domanda di Prati e Borgo»); «per chi riparte venerdì» (costruzione con «chi»; proposta «per gli ospiti che ripartono venerdì»); «una data da segnare nel calendario dell'hotel» nell'apertura è riempitivo e ripete «hotel», meglio l'apertura originale con la keyword nell'h3 e nel title_seo. Entrambi i titoli principali di oggi sono di tipo conseguenza: per questa bozza il capo redattore può preferire l'alternativa domanda
