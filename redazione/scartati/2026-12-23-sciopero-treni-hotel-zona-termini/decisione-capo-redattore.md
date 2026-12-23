# Decisione del capo redattore · 2026-12-23

Bozze lette insieme, con registro, lezioni, articoli pubblicati (4/11 maratona, 3/11 e 26/11 scioperi, ultimi 14 giorni) e fonti della bozza 1 riaperte oggi sul web

## Bozza 1 · maratona-roma-50mila-iscritti-hotel · GO

- **Esito:** GO, motivo `null`
- **bloccato_fino:** `null`
- **Perché:** il fatto nuovo con fonte primaria (Corriere dello Sport, co-organizzatore, e FIDAL, entrambi del 17/12, riaperti oggi: 50mila iscritti, oltre 37mila esteri, 170 Paesi, lista d'attesa) è proprio il dato sui partecipanti che l'articolo del 4/11 non aveva e che le lezioni del 19/11 e del 15/12 chiedono. Cambia l'intensità e porta un meccanismo nuovo: cancellazioni e prenotazioni tardive legate alla lista d'attesa. Tema del 4/11 a 49 giorni; il pick-up per provenienza (9/12) torna legato a un fatto nuovo sui partecipanti, l'eccezione prevista dal manuale
- **Griglia:** tutte le voci spuntate (dettaglio in `meta.json`, voce capo-redattore)

Correzioni di forma (in `articolo.html`):
1. Apertura: «la domanda di quel weekend ha già un numero» diventa «il numero dei corridori di quel weekend è noto» (il numero riguarda i pettorali, non le camere)
2. In breve: «circa 12mila» diventa «tra 10mila e 12mila»; «Le prenotazioni di marzo arrivano adesso» diventa «Una parte delle prenotazioni di marzo arriva adesso»
3. Tagli per la lunghezza, fatti della tesi invariati: Fun Run e staffetta; «Le iscrizioni alla maratona sono chiuse» (ripetuta); «la differenza è piccola e non cambia la lettura» (i 38mila restano citati); «Una maratona esaurita a dicembre porta prenotazioni con molto anticipo» (ripetuta); la frase sulla metro B «anche da Termini» (lettura di rete senza dato)
4. Aggiunto il paragrafo Ricavia: 1 paragrafo, pratica 4.1 n. 2, collegamento `/revenue-management/`
5. Totale: circa 1.087 parole, 5 h3, 1 collegamento interno nel corpo più quello di chiusura

Paragrafo Ricavia:

> Nel lavoro di revenue management Ricavia controlla ogni settimana pick-up e occupazione a 90 giorni. Per le notti dall'11 al 14 marzo li legge per Paese di provenienza e accanto alle cancellazioni: con la lista d'attesa aperta conta il saldo tra camere cancellate e camere prenotate di nuovo, e il saldo dice se una rinuncia segnala un calo reale della domanda, prima di toccare tariffe e soggiorno minimo

Titolo, sottotitolo, mood (serio), title_seo, description, slug: confermati

## Bozza 2 · sciopero-treni-hotel-zona-termini · NO-GO

- **Esito:** NO-GO, motivo «Tema già trattato»
- **bloccato_fino:** 2027-01-06
- **fonte_nuova_richiesta:** false
- **Perché:** è una copia degli articoli del 3/11 e del 26/11 (anti-obiettivo 2). Ha gli stessi sindacati CUB-SGB e la stessa finestra dalle 21 alle 20.59 del 3/11, le stesse fasce garantite e la stessa prima mossa (il peso del treno «lo dice il tuo gestionale», estrazione degli arrivi per segmento, canale e mezzo). Ripete la lettura dell'Osservatorio del 26/11, le stesse voci di impatto (occupazione ↓ bassa, pick-up ↓, ADR =, RevPAR ↓) e le stesse azioni del 26/11 (cambio di data, notte in più). Le parti nuove (turni del personale, check-out posticipato) sono operative e non bastano a una tesi nuova. L'angolo Termini non cambia nessuna azione: il testo stesso rimanda al gestionale (roma.md, domanda aperta n. 4). I tre agenti segnalano il rischio fotocopia. Il blocco formale dei 14 giorni non scatta; tra «Tema già trattato» e «Tesi debole» scelgo la motivazione con la conseguenza più pesante
- **Si può riproporre dopo il 6/1 solo con:** una comunicazione Atac che coinvolga metro e bus di Roma il 20/1, un dato con fonte sulla quota di arrivi in treno degli hotel di Roma, o la risposta di Ricavia alla domanda aperta n. 4
- **Lezione proposta (per l'editore):** `2026-12-23 · capo-redattore · Uno sciopero ferroviario degli stessi sindacati, con la stessa finestra oraria e le stesse fasce garantite di un articolo già uscito, non regge un articolo nuovo anche fuori dai 14 giorni se le voci di impatto (occupazione e pick-up in calo, ADR stabile) e le azioni (arrivi in treno estratti dal gestionale, cambio di data, notte in più) sono già uscite: turni del personale e check-out posticipato non bastano, e un angolo di zona che il testo stesso rimanda al gestionale non cambia le azioni; serve un fatto con fonte sulla domanda di quelle notti, come la quota di arrivi in treno, il coinvolgimento del trasporto locale di Roma o una risposta di Ricavia sull'esposizione della zona`
- Va in `scartati/2026-12-23-sciopero-treni-hotel-zona-termini/`, senza paragrafo Ricavia

Nessun RIMANDA oggi: nessun file `rimanda-N.md`

## Quadro della giornata

- 1 GO su 2. Il GO è legato a Roma, guarda avanti (11-14 marzo, a 11-12 settimane) e non è macro
- Sostituzione possibile (1 di 2): il primo candidato della riserva è la destinazione a3 per l'extralberghiero (regole, Roma). Va fatto con il taglio sulle nuove aperture; attenzione all'articolo di categoria regole del 20/12 e alla lezione del 3/12 sugli indicatori tutti «?». Se il sostituto non regge, è meglio 1 articolo solo
- La zona Termini della settimana non è coperta: la richiesta di George del 25/11 oggi non trova una bozza che la regga

## Per l'editore

1. **Expo della maratona:** la pagina ufficiale dà tre giorni (11-13 marzo), il Corriere dello Sport del 17/12 «quattro giorni» senza date. Il corpo segue la pagina ufficiale: ricontrollare prima del merge
2. **Fonti della maratona riaperte oggi (23/12) dal capo redattore:** Corriere dello Sport, FIDAL e pagina Expo confermano tutti i numeri e la lista d'attesa. Se la lista d'attesa o le regole di cessione del pettorale cambiano prima del merge, si applica la sezione 9 bis
3. **Articolo del 4/11 (`/journal/maratona-roma-hotel-weekend/`):** scrive che nessuna pagina dice se la gara è esaurita e cita un regolamento in PDF che oggi dà 404. Si propone una riga `Aggiornamento del 23 dicembre 2026` con il collegamento al nuovo articolo (decisione della persona di Ricavia). Nello stesso articolo il collegamento interno al Sei Nazioni usa ancora `/osservatorio/sei-nazioni-hotel-roma-tariffe/`, un percorso che non esiste più: da correggere in `/journal/…`
4. **Fonti di redazione:** il percorso MIT `scioperi.mit.gov.it/mit2/public/scioperi` di `conoscenze/fonti.md` oggi dà 404; quello nuovo è `https://scioperi.mit.gov.it/` (segnalazione del giornalista, da passare nella pull request settimanale)
5. **Domanda aperta per Ricavia (roma.md, n. 4):** con una risposta su zona Termini e scioperi, un articolo Termini sugli scioperi avrebbe un angolo proprio
6. **Fuori dal Journal:** secondo il giornalista la scadenza antincendio del 31/12/2026 per gli alberghi con più di 25 posti letto non risulta prorogata dal Milleproroghe del 22/12 (testo non pubblicato). Non è un tema revenue: va solo segnalata alla persona di Ricavia
7. **Copertina:** l'art director lavora solo sulla bozza 1. Se la copertina è generata e realistica, in fondo ad `articolo.html` va la nota della sezione 9 ter, punto 2
8. **Comandi prima della pull request:** `python -m unittest discover tests -v`, `python tools/build.py`, `python tools/check_seo.py`
