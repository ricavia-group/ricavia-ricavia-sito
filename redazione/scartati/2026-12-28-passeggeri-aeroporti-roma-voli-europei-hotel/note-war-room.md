# Note della war room · lunedì 28 dicembre 2026

## Revenue manager (agente 3)

### Bozza 1 · `1-traffico-aereo-roma-novembre-voli-europei` · DA RIVEDERE

**Tesi.** Il fatto è vero e nuovo: a novembre Roma cresce del 6% mentre l'Italia cala dello 0,6%, con la crescita di Fiumicino sui voli brevi. Il meccanismo verso gli hotel regge solo in forma condizionata: i passeggeri contano anche residenti in partenza e transiti, la nota non dà posti offerti e la tenuta dell'offerta fino a marzo è una lettura. Ho riscritto la tesi in `meta.json` con questi limiti e con una finestra precisa (notti di venerdì e sabato dall'8 gennaio al 20 marzo 2027, fuori da Capodanno e da Pasqua)

**Numeri.** Ricontrollati oggi sulla nota di Aeroporti 2030, su Radiocor e sul comunicato Ryanair del 2/11: tornano tutti. Due frasi del corpo dicevano più delle fonti e le ho corrette: la crescita «da altre compagnie» (la nota non nomina Ryanair) e il pick-up «degli ultimi giorni» (Ryanair dice solo «zero Q4 visibility» e «booking window closer-in»). «Posti aerei» diventa «voli»: la nota parla di movimenti

**Impatto sugli indicatori.** Quattro voci, tutte a intensità bassa: occupazione ↑, ADR =, RevPAR ↑ (segue occupazione e ADR), pick-up ↑ nelle settimane vicine all'arrivo. Tolta la finestra «ultime due settimane», perché nessuna fonte la dà

**Cosa fare adesso.** Da 4 a 3 azioni: la data di verifica sui dati di dicembre è unita al confronto per provenienza. Nell'azione 3 ho escluso il weekend di Pasqua, perché togliere i soggiorni minimi su notti ad alta domanda è un rischio

**Perché DA RIVEDERE e non APPROVED.** Le tre azioni ripetono quasi tutte quelle già uscite:
- azione 1: è l'azione 3 del 4/11 (un mercato che cresce allo scalo ma non nel proprio pick-up si verifica su prezzo e visibilità)
- azione 2: è l'azione 1 del 4/11 (budget d'inverno sui propri numeri), con la condizione nuova «solo se il tuo novembre conferma»
- azione 3: riprende la tesi del 7/12 e l'azione 3 del 25/12 (prenotabilità per una notte sola), su notti diverse

Il consuntivo smentisce la lettura del 4/11 (lezione dell'8/12), ma nessuna azione cambia nel merito. Poi c'è la lezione del 3/12, che chiedeva posti netti o prenotazioni dai mercati: i passeggeri per mercato sono più vicini alla domanda di un annuncio di rotte, ma non sono nessuna delle due cose. Non ho trovato un'azione nuova legata al fatto che non sia debole. Niente veto: la tesi corretta è vera e le azioni non fanno danni. Decide il capo redattore, anche sul duplicato (SEO director)

**Paragrafo Ricavia.** La frase sul traffico come segnale anticipato riprende quasi alla lettera il 21/11 e il 7/11, e «per paese di provenienza» non è nella pratica 4.1 numero 2. Propongo la pratica 1 (tariffe e disponibilità aggiornate ogni giorno in base alle prenotazioni) con parole nuove: vedi `ruolo_ricavia` nel verbale

## SEO director (agente 5)

### Bozza 1 · `1-traffico-aereo-roma-novembre-voli-europei` · APPROVED

**Duplicato.** Nei 14 giorni (dal 14 al 28 dicembre) non c'è nessun articolo pubblicato o proposto su traffico aereo o voli verso Roma. Gli articoli più vicini sono tutti fuori dalla finestra:
- 4/11, traffico aereo Roma hotel (54 giorni): stessa fonte mensile, tesi opposta. Allora Roma cresceva meno dell'Italia e non c'erano segnali dai voli brevi; ora Roma cresce e l'Italia cala, con la crescita sui voli europei e nazionali
- 7/11, rotte Fiumicino (lungo raggio, Pasqua): mercato e notti diversi
- 21/11, voli brevi più cari (aprile-giugno): stesso segmento, ma causa e notti diverse
- NO-GO del 3/12, Aeroitalia: annuncio di rotte, blocco scaduto il 17/12. Qui c'è un consuntivo dei passeggeri per mercato

Il fatto nuovo smentisce la lettura pubblicata il 4/11. Per questo caso la sezione 9 bis delle regole comuni chiede un articolo nuovo che colleghi il vecchio, e la bozza lo collega. Niente veto. Il rischio indicato dal revenue manager riguarda le azioni: le azioni 1 e 2 sono vicine al 4/11, l'azione 3 al 7/12 (fuori finestra) e al 25/12 (dentro la finestra, ma su un'altra decisione). Lo lascio a lui e al capo redattore: se un'azione cambia nel merito non è una domanda SEO

**Keyword e cannibalizzazione.** Ho scelto come principale «passeggeri aeroporti Roma», per non competere con «traffico aereo Roma hotel» (4/11) né con «voli brevi hotel Roma» (21/11). L'apertura contiene già le parole della keyword nella prima frase. Ho cambiato solo il primo h3, che diventa «Passeggeri degli aeroporti: Roma cresce, l'Italia no». Il corpo collega il 4/11: le due pagine si sostengono a vicenda. Dopo il merge l'editore può aggiungere al 4/11 una riga di aggiornamento che rimandi al nuovo articolo

**Campi**
- slug `passeggeri-aeroporti-roma-voli-europei-hotel`
- categoria `trasporti`
- title_seo di 60 caratteri, contati: «Passeggeri aeroporti di Roma e weekend degli hotel · Ricavia»
- description di 151 caratteri, contati, senza cifre
- related: la guida storica sui voli di Fiumicino e Ciampino e il 21/11 sui voli brevi, nessuno dei due già presente nel corpo
- Collegamenti interni: 1 naturale più la chiusura, tutti verso pagine esistenti

Title, description e slug non compaiono in `tools/seo.json`, in `journal/` né nei GO del 19/12 e del 23/12 non ancora uniti

**Segnalazione di forma.** L'apertura e il terzo h3 parlano di «lettura di ottobre», ma l'articolo collegato è del 4 novembre. Il capo redattore valuti se precisare. Sono parti che non posso toccare

**Ruolo di Ricavia dal punto di vista della ricerca.** Chi cerca i dati degli aeroporti vuole sapere se i voli in più diventano prenotazioni: la pagina del revenue management, già collegata in chiusura, è il passo naturale

## Virality director (agente 2)

### Bozza 1 · `1-traffico-aereo-roma-novembre-voli-europei` · APPROVED

**C'è una storia?** Sì: in due mesi il confronto si è rovesciato (a settembre Roma sotto l'Italia, a novembre Roma +6% e Italia −0,6%) e la crescita è sui voli europei e nazionali. Il mio esito giudica solo il racconto; il rischio sulle azioni ripetute, segnalato dal revenue manager, lo decide il capo redattore

**Mood.** Serio. La notizia sta tra «trasporti» e «dati economici» della matrice: vale la riga più restrittiva. Drammatico escluso: impatto basso e condizionato

**Titolo.** «Fiumicino cresce sui voli europei: la domanda in più arriva nel pick-up del tuo hotel?» (86 caratteri, tipo domanda). Il titolo di lavoro era un titolo a dato con le percentuali Roma-Italia, la stessa formula del 4/11 («Fiumicino +0,6%, Italia +6,5% per Assaeroporti…»), e senza fonte nel titolo. Titoli recenti: dato il 19/12 e il 23/12 (GO non uniti), domanda il 20/12, conseguenza il 22/12, contrasto il 25/12: la domanda è il tipo meno recente. Il titolo punta sul pick-up e non sul budget, perché «budget e prezzi dei weekend d'inverno» era già nel sottotitolo del 4/11. L'articolo risponde nella sezione 3 e nell'azione 1

**Sottotitolo.** «I passeggeri di novembre per mercato, il confronto rovesciato rispetto a settembre e tre controlli su provenienze, budget e soggiorno minimo dei weekend»

**Alternative**
- dato: «Fiumicino +8,8% sui voli UE per Aeroporti 2030: il segnale per i tuoi weekend arriva tardi» (90)
- contrasto: «Roma sale, l'Italia cala: i voli europei cambiano la lettura dell'inverno, non la tariffa» (89)
- conseguenza: «Più passeggeri sui voli europei a Fiumicino: nei weekend d'inverno conta la notte singola» (89)

**Frase citabile.** Sostituita. La precedente («Un aeroporto che cresce non riempie le camere da solo. Ti dice quali ospiti cercare e quando arrivano») diceva più dei dati: i passeggeri contano anche residenti e transiti, e i tempi di prenotazione vengono da Ryanair. Nuova: «L'aeroporto indica da quali mercati può arrivare la domanda. Il tuo pick-up dice se è arrivata»

**Segnalazioni.** Titolo e sottotitolo non nominano ottobre: il punto sulla «lettura di ottobre» nell'apertura e nel terzo h3 è ancora aperto per il capo redattore. Titolo unico su journal/, tools/seo.json, registro, scartati e GO non uniti; coerente con il title_seo

**Ruolo di Ricavia dal punto di vista del racconto.** La domanda del titolo trova la risposta nel lavoro di Ricavia: controllare ogni giorno se le prenotazioni dei weekend seguono il traffico dell'aeroporto prima di cambiare tariffe e disponibilità del singolo hotel
