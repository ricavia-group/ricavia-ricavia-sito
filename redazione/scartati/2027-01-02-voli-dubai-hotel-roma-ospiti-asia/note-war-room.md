# Note della war room · 2 gennaio 2027

## Revenue manager

Bozza `1-golfo-voli-ospiti-asia-hotel-roma` · esito **APPROVED**

### Tesi

Regge: hub del Golfo fermi → ospiti di Asia e Oceania in transito non arrivano → a gennaio camera cancellata difficile da rivendere (quasi tutti gli alberghi prenotabili), in primavera prenotazione a lungo anticipo che non arriva. Corretta in `meta.json` su due punti:

- oggi il fatto riguarda Dubai (Emirates, spazio aereo degli Emirati in parte chiuso); Abu Dhabi è "open and operational" (The National), su Doha nessuna notizia. I 3 passeggeri su 100 di Fiumicino sono l'esposizione se la crisi si estende al Golfo, non il perimetro di oggi
- l'effetto è basso sulla media di Roma e pesa solo sul singolo hotel esposto: tutte le voci di impatto sono a intensità bassa

### Numeri controllati sulle fonti

| Dato nel testo | Fonte | Esito |
|---|---|---|
| Fiumicino-Dubai 691 mila, sesta rotta extra UE | ENAC, Figura 36 e Tav. OD 4: 691.006, rank 6 | corretto |
| Fiumicino-Doha 481 mila, Abu Dhabi 376 mila | ENAC, Tav. OD 4: 481.427 e 375.562 | corretto |
| 50,8 milioni di passeggeri a Fiumicino | ENAC, nota 9: arrivi e partenze senza transiti diretti (51,3 con i transiti) | corretto, stessa base delle rotte |
| circa 1,5 milioni, circa 3 su 100 | 1.547.995 / 50,8 milioni = 3,0% | corretto |
| 45 voli cancellati su circa 800 al giorno (2 marzo 2026) | ANSA, 2 marzo 2026 | corretto |
| FCDO sconsiglia i viaggi non essenziali | gov.uk, aggiornato il 2 gennaio 2027 | corretto |
| 916-937 alberghi prenotabili su 990, mediana 114-141 euro | `indicatori.json`, `calendario`, notti domenica-giovedì dal 10 al 31 gennaio, letture del 2 gennaio | corretto |

Calcoli di confronto (Ricavia su ENAC, non nel testo): solo Dubai 1,4 su 100; Dubai e Abu Dhabi 2,1 su 100; Tel Aviv 641.207 passeggeri, 1,3 su 100.

### Correzioni fatte (solo nel mio ambito)

1. Impatto: finestre e segmenti precisi su tutte le voci; pick-up da "?" a "↓ bassa" (cancellazioni a gennaio, prenotazioni mancate in primavera se la sospensione dura), senza glossa; Israele aggiunto come segmento; ADR e RevPAR completati
2. Azioni da 4 a 3: "Non cambiare le tariffe" unita all'azione sul pick-up
3. Azione 2: il cambio di data non va più verso "febbraio o marzo con tariffa simile", che poteva spostare un soggiorno di gennaio sulle notti di Pasqua (28 marzo) a tariffa di bassa stagione
4. Azione 1: Israele tra le provenienze, partenze con rientro via Dubai (notte in più)
5. Corpo: frase ENAC riportata al suo ambito (Africa e Oceano Indiano); "arrivano in queste settimane" diventa "possono arrivare già in queste settimane"

### Da segnalare al capo redattore

- Il transito di Asia e Oceania dal Golfo non ha una fonte: ENAC lo scrive per Africa e Oceano Indiano. Manca ancora il dato sugli arrivi da Asia e Oceania chiesto dalla lezione del 19 novembre
- "Tutti i voli" nella lede e "Voli da Dubai sospesi" nel titolo vanno oltre le fonti, che scrivono "check-in for flights departing from Dubai": da allineare (giornalista, virality director)
- In breve "Gli scali del Golfo valgono circa 3 passeggeri su 100": vero come esposizione, ma oggi è colpito soprattutto Dubai (1,4 su 100)
- Fiumicino-Tel Aviv (641 mila passeggeri, ENAC) con i voli civili israeliani sospesi: un mercato esposto quanto Dubai e assente dal corpo
- Rischio fotocopia con l'articolo del 26 novembre sugli scioperi: prenotazioni esposte, cambio di data verso notti simili, notte in più e un In breve molto vicino. Il tratto nuovo è l'azione 3 (pick-up a lungo raggio confrontato con il 2024) e la distinzione tra cancellazione e prenotazione che non arriva
- Notizia in evoluzione: alle 06 circa nessuna fonte riporta la ripresa del check-in di Emirates

### Ruolo di Ricavia (proposta)

Ricavia controlla ogni settimana pick-up e occupazione a 90 giorni e aggiorna ogni giorno tariffe e disponibilità sulle prenotazioni reali: in una crisi come questa serve a separare le notti di primavera che perdono i mercati in transito dal Golfo da quelle che vendono come sempre, prima di cambiare la strategia tariffaria (voci 4.1 n. 1 e 2)

## SEO director

Bozza `1-golfo-voli-ospiti-asia-hotel-roma` · esito **APPROVED**

### Campi SEO

| Campo | Valore | Controllo |
|---|---|---|
| slug | `voli-dubai-hotel-roma-ospiti-asia` | 6 parole, senza date, unico in `journal/`, `tools/seo.json` e registro |
| title_seo | Voli da Dubai e hotel a Roma: gennaio e primavera · Ricavia | 59 caratteri (conteggio reale), keyword all'inizio, unico |
| description | Voli da Dubai, check-in sospeso: quali ospiti del tuo hotel a Roma sono esposti a gennaio, quando offrire un cambio di data e quale pick-up seguire in primavera | 160 caratteri, senza punto finale, senza cifre, unica |
| keyword | principale "voli Dubai hotel Roma"; secondarie "Emirates check-in sospeso Dubai", "ospiti Asia Oceania hotel Roma", "cancellazioni hotel voli cancellati", "pick-up primavera lungo raggio" | intento dell'albergatore |
| categoria | trasporti | causa: spazio aereo e voli |
| related_intro | Per leggere nel pick-up le prenotazioni a lungo raggio, approfondisci | |
| related | `/journal/scioperi-trasporti-roma-hotel-cancellazioni/`, `/journal/rotte-fiumicino-nord-america-hotel/` | pubblicati su main, diversi dai collegamenti del corpo |

### Duplicati

- Ultimi 14 giorni (dal 19 dicembre): nessun articolo pubblicato, in attesa o scartato sui voli dal Golfo. Il NO-GO del 28 dicembre (passeggeri degli aeroporti di Roma) ha un altro fatto (consuntivo mensile), un altro segmento (voli brevi europei) e un'altra keyword
- NO-GO del 19 novembre (avvisi EASA sul Golfo): blocco scaduto il 26 novembre; il fatto nuovo (check-in di Emirates sospeso a Dubai) è uno di quelli chiesti dalla lezione. Manca ancora il dato sugli arrivi da Asia e Oceania, chiesto dalla stessa lezione
- Articolo del 26 novembre sugli scioperi: fuori dai 14 giorni, ma azioni 1 e 2 e una voce dell'In breve quasi uguali. Niente veto sulla mia parte; la lezione del 23 dicembre può applicare il blocco anche fuori dai 14 giorni: decide il capo redattore

### Correzioni nel corpo (solo nel mio ambito)

1. Apertura, prima frase: keyword inserita ("e tra i passeggeri senza volo possono esserci ospiti in arrivo al tuo hotel a Roma"); "di tutti i voli" diventa "dei voli", come scrivono le tre testate
2. Terzo h3: "Voli da Dubai e il tuo hotel a Roma: gennaio e primavera, due rischi diversi"
3. Collegamenti interni controllati: 2 naturali esistenti (`/osservatorio/`, articolo storico sui voli) più la chiusura verso `/revenue-management/`

### Da segnalare al capo redattore

- Titolo h2 "Voli da Dubai sospesi" oltre le fonti (virality director); il title_seo non usa "sospesi"
- Seconda frase dell'apertura (transito di Asia e Oceania dal Golfo) senza fonte: non toccata, fuori dal mio ambito
- Notizia in evoluzione: se Emirates riprende il check-in prima del merge, l'editore aggiorna description e apertura; lo slug non cambia

### Ruolo di Ricavia (proposta)

Per una ricerca come "voli Dubai hotel Roma" il passo successivo naturale è la pagina `/revenue-management/`, già nella chiusura: descrive la lettura settimanale del pick-up per provenienza con cui Ricavia separa i mercati in transito dal Golfo dal resto della domanda, prima di toccare le tariffe

## Virality director

Bozza `1-golfo-voli-ospiti-asia-hotel-roma` · esito **APPROVED**

### Scelte

| Campo | Valore | Perché |
|---|---|---|
| mood | serio | causa della notizia un conflitto: la matrice ammette solo serio (riga più restrittiva rispetto a trasporti); drammatico escluso, impatto basso e durata incerta |
| titolo | Emirates, check-in sospeso a Dubai: a gennaio la cancellazione, in primavera il pick-up | 87 caratteri, contrasto; fedele alle fonti (check-in dei voli in partenza da Dubai, non i voli); mantiene le due parti del corpo |
| sottotitolo | Quanto pesano gli scali del Golfo sui voli di Fiumicino e quali arrivi e partenze controllare adesso. A gennaio il rischio è la camera cancellata, in primavera la prenotazione che non arriva | due frasi, senza punto finale |
| alternativa, domanda | Check-in Emirates sospeso a Dubai: quali prenotazioni del tuo hotel sono esposte? | 81 caratteri |
| alternativa, dato | Fiumicino-Dubai, 691 mila passeggeri nel 2025 per l'ENAC: cosa pesa il check-in sospeso | 87 caratteri, fonte nel titolo, dato definitivo |
| alternativa, conseguenza | Emirates sospende il check-in a Dubai: in primavera rischi la prenotazione che non arriva | 89 caratteri |

### Correzioni

1. Titolo: tolto "Voli da Dubai sospesi" (oltre le fonti, come segnalato da revenue manager e SEO director); tolta la formula "per il tuo hotel il rischio è…", già usata il 26 novembre negli scioperi; tolto "Asia e Oceania", perché il transito di questi mercati dal Golfo non ha fonte
2. Citazione (`blockquote`): "Una cancellazione si vede subito. Una prenotazione che non arriva si vede solo se sai quando doveva arrivare" diventa "Una cancellazione compare subito nel gestionale. Una prenotazione che non arriva compare solo se confronti il pick-up con l'anno giusto". Tolto il doppio "si vede" (si impersonale con verbo generico, vietato), soggetto esplicito, tu; la frase ora chiude il paragrafo sulla base di confronto

### Da segnalare al capo redattore

- In breve, quarta voce "Una prenotazione di primavera mancata si vede solo nel pick-up": stesso "si vede" tolto dalla citazione; fuori dal mio ambito (possibile: "Il pick-up mostra la prenotazione di primavera mancata")
- Notizia in evoluzione: se Emirates riprende il check-in prima del merge, titolo, sottotitolo e alternative descrivono la mattina del 2 gennaio e la parte di gennaio perde peso (9 bis)
- Nell'alternativa con il dato uso solo la rotta Fiumicino-Dubai (691 mila, ENAC), non i 3 su 100 che il revenue manager segnala come esposizione sovrastimata rispetto a oggi
- Varietà: nessun contrasto negli ultimi quattro titoli (26, 27, 28, 30 dicembre); l'ultimo è del 25 dicembre
- Rischio fotocopia con il 26 novembre: titolo e citazione puntano sul tratto nuovo (prenotazione di primavera che non arriva, pick-up su una base pulita); azioni e In breve restano vicini, decide il capo redattore

### Ruolo di Ricavia (proposta)

Il paragrafo Ricavia chiude bene se mostra il lavoro che il titolo promette: leggere ogni settimana il pick-up per provenienza su una base di confronto pulita, per accorgersi della prenotazione di primavera che non arriva prima che il mese sia perso, senza toccare le tariffe sulle notizie
