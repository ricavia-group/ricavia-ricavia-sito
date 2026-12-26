# Note della war room · sabato 26 dicembre 2026

## Revenue manager (agente 3)

### Bozza 1 · Festival del Lavoro alla Nuvola (`1-festival-lavoro-nuvola-hotel-roma/`)

**Esito: APPROVED**

Il meccanismo regge: un evento ricorrente alla stessa sede cambia data (21-23 maggio 2026 → 28-30 aprile 2027), la domanda si sposta su tre notti feriali di aprile, e le azioni partono dai dati del singolo hotel, senza toccare la tariffa sulla sola notizia. Nessun livello di prezzo, nessun invito ad allinearsi (9 ter, punto 1)

**Correzioni**

- Frase sul meccanismo: le notti di fine aprile 2026 non erano «senza storico di evento» (c'erano la prima settimana degli Internazionali e il ponte del 1° maggio): ora «notti che nel tuo storico non hanno la domanda del festival». Riscritta anche la frase sulle tariffe copiate dall'anno scorso («partono» era colloquiale)
- Impatto sugli indicatori: segmento «MICE italiano» in tutte le voci, notti scritte una per una, motivazione dell'ADR «=» riscritta (prima era condizionata a un'azione dell'hotel), aggiunti i fatti delle convenzioni e dell'assenza di dati sugli arrivi da fuori Roma
- Cosa fare adesso: da 4 a 3 azioni. Tolta la risposta alle richieste di gruppo: nessuna fonte su gruppi o blocchi (lezione del 20/11), allotment DA COMPLETARE in roma.md, azione già uscita il 15/12
- Azioni 1 e 3: confronti resi neutri rispetto al tennis (settimana del 13-15 maggio 2026 con il tabellone; prima settimana del torneo 2027 sulle stesse notti del festival per Flaminio, Parioli e Prati)
- Tesi in meta.json allineata

**Segnalazioni per il capo redattore**

- Rischio fotocopia: tesi e azioni simili a SiGMA World (11/11, evento che cambia data, storico da correggere); calendario senza ponti già al centro dell'articolo sul tennis del 6/11. Valutino SEO director e capo redattore
- Effetto debole: nessun dato su pernottamenti e provenienza, tutte le voci a intensità bassa
- Fonti verificate oggi: sito del festival, GITEX AI Italy, ItaliaOggi (bilancio 2026). Date del tennis prese dall'articolo del 6/11, non rilette

**Frase sul ruolo di Ricavia**

Ricavia controlla ogni settimana pick-up e occupazione a 90 giorni: le notti dal 27 al 29 aprile entrano nella finestra alla fine di gennaio, e da lì ogni controllo distingue la domanda del festival da quella della prima settimana del torneo di tennis e dalle notti senza eventi

## SEO director (agente 5)

### Bozza 1 · Festival del Lavoro alla Nuvola (`1-festival-lavoro-nuvola-hotel-roma/`)

**Esito: APPROVED** (nessun veto)

Tema e keyword nuovi: nessun articolo sul Festival del Lavoro nel registro, in `journal/`, nella PR del 25/12, tra gli scartati, in `tools/seo.json` o nei 6 storici. Nessun articolo degli ultimi 14 giorni con la stessa tesi

**Campi scritti**

- `slug`: `festival-lavoro-hotel-roma` (4 parole, unico)
- `categoria`: `eventi`
- `title_seo`: «Festival del Lavoro e hotel a Roma: le date nuove · Ricavia» (59 caratteri, contati con Python)
- `description`: «Il Festival del Lavoro passa dal 21-23 maggio 2026 al 28-30 aprile 2027 alla Nuvola: come misuri nei tuoi dati l'edizione 2026 e decidi le notti di aprile» (154 caratteri)
- `keyword`: principale «Festival del Lavoro hotel Roma»; secondarie «Festival del Lavoro 2027 Nuvola», «eventi Nuvola EUR hotel», «congressi Roma aprile 2027 hotel», «evento che cambia data storico hotel»
- `related_intro`: «Per leggere nel tuo storico un evento che cambia data, approfondisci»
- `related`: `/journal/sigma-world-fiera-roma-hotel/`, `/journal/calendario-roma-dodici-mesi-domanda-letti/`

**Correzioni nel corpo**

- Prima frase dell'apertura: aggiunto «e il sito dell'organizzatore indica già gli hotel convenzionati a Roma» (keyword nella stessa frase; fatto già nel corpo con fonte)
- Primo h3: «Festival del Lavoro 2027 e hotel a Roma: alla Nuvola da mercoledì 28 a venerdì 30 aprile»
- Collegamenti interni: 1 naturale (tennis, su main) più la chiusura Ricavia; nessuna modifica

**Confronto per il rischio fotocopia**

- SiGMA World (11/11, fuori dai 14 giorni): stessa famiglia di tesi (evento che cambia mese, storico da non copiare), ma rovesciata: lì notti vecchie senza evento e date nuove ignote, qui date nuove pubblicate e storico 2026 usato come misura
- Tennis (6/11, fuori dai 14 giorni): il calendario 2027 senza ponti è qui solo contesto, con il collegamento interno
- Ultimi 14 giorni: Corali (15/12) e Maratona (23/12, PR aperta) condividono azioni di metodo (tariffa dedicata, pick-up confrontato con notti senza evento o con l'edizione 2026), non la tesi
- Da pesare per il capo redattore: il Giro d'Italia (02/12) ha avuto NO-GO con la stessa prima azione («misura l'evento nei tuoi dati») e la lezione del 02/12 chiede dati su pubblico da fuori città o pernottamenti, che qui mancano (tutte le voci a intensità bassa). Il fatto nuovo di oggi è il cambio di data con sede e 16 alberghi convenzionati pubblicati (lezione del 20/11)

**Frase sul ruolo di Ricavia**

Per l'albergatore che cerca come trattare un evento che cambia data, il passo successivo naturale è la pagina sul revenue management, già collegata nella chiusura

## Virality director (agente 2)

### Bozza 1 · Festival del Lavoro alla Nuvola (`1-festival-lavoro-nuvola-hotel-roma/`)

**Esito: APPROVED** (solo sul racconto)

C'è una storia da raccontare: un evento ricorrente alla stessa sede cambia data, e la domanda che il lettore si fa trova risposta nell'articolo, condizionata ai suoi dati del 2026

**Campi scritti**

- `titolo`: «Festival del Lavoro dal 28 al 30 aprile: tariffa dedicata o notti feriali come le altre?» (88 caratteri, tipo domanda; il 25/12 era un contrasto, il 22/12 una conseguenza)
- `sottotitolo`: «Nel 2027 il festival dei consulenti del lavoro lascia fine maggio per tre notti feriali di fine aprile, in una settimana senza ponti. Come misuri nel tuo gestionale l'edizione 2026 e quando dai una tariffa dedicata alle notti nuove»
- `mood`: serio (riga eventi della matrice; corpo di registro serio, intensità bassa)
- `alternative_titolo`: conseguenza «Festival del Lavoro anticipato ad aprile: per le tue notti lo storico utile è maggio 2026»; dato «Festival del Lavoro, 16 hotel convenzionati per l'organizzatore: il pick-up comincia ora»; contrasto «Festival del Lavoro, stessa Nuvola e un mese prima: aprile non è maggio nel tuo storico»

**Correzioni**

- Titolo di lavoro sostituito: il contrasto «cambiano le notti, non solo la data» ripeteva il tipo del titolo del 25/12. Scartato il taglio «passa ad aprile: conseguenza», che ricalcava la struttura del titolo SiGMA dell'11/11; evitato «da maggio ad aprile»
- Blockquote: «Un evento che cambia data porta con sé la domanda, non lo storico delle tue notti» diventa «Quando un evento cambia data, cambiano le notti da preparare, non il modo di misurarle» (la frase di prima riprendeva il contrasto sullo storico della citazione di SiGMA World)

**Segnalazioni per il capo redattore**

- Titolo-hook e `title_seo` descrivono lo stesso articolo
- Non ho visto i titoli delle bozze con GO non unite del 19/12 e del 23/12 (Maratona): se il titolo della Maratona fosse una domanda, conviene l'alternativa di tipo conseguenza
- Rischio fotocopia segnalato da revenue manager e SEO director (SiGMA, Giro d'Italia, lezione del 02/12): fuori dal mio ambito

**Frase sul ruolo di Ricavia**

Il paragrafo Ricavia funziona se mostra il passaggio concreto che il lettore non fa da solo: spostare l'evento sulle notti nuove del calendario e, dentro i 90 giorni, separare nel pick-up la domanda del festival da quella della prima settimana degli Internazionali
