# Ricettario

## Il tema

Un'app per chi cucina a casa: si sfogliano le ricette, se ne aggiungono di proprie e si scelgono quelle da cucinare questa settimana.

I dati stanno in `ricette.json` e sono serviti da json-server. Ci sono due collezioni:

- `recipes`: le ricette (titolo, minuti, persone, difficoltà, vegetariana, categoria).
- `categories`: le categorie (Antipasti, Primi, Secondi, Contorni, Dolci).

Tecnologie: React, TypeScript, Vite, React Router, Tailwind CSS, json-server.

## Come si avvia

Servono Node.js e npm.

1. Installare le dipendenze:

   ```bash
   npm install
   ```

2. Avviare front-end e server dei dati insieme:

   ```bash
   npm run dev
   ```

   - Il sito è su http://localhost:5173
   - json-server è su http://localhost:3000 (l'indirizzo è nel file `.env`, variabile `VITE_BACKEND_URL`)

Altri comandi:

- `npm run dev:front` avvia solo il sito, `npm run dev:back` solo json-server.
- `npm run build` controlla i tipi con TypeScript e crea la versione finale.
- `npm run lint` esegue oxlint.

## Cosa è stato fatto

### Livello Base

- [x] Le ricette si creano, si vedono, si modificano e si eliminano, sempre sul server.
- [x] Tre pagine: la lista, l'aggiunta, il dettaglio con la modifica. L'intestazione è su tutte le pagine.
- [x] Una pagina per un indirizzo che non esiste e una per una ricetta che non esiste.
- [x] Un solo form per aggiungere e modificare, con un messaggio sotto ogni campo sbagliato (titolo vuoto, minuti o persone non maggiori di zero, categoria mancante).
- [x] Mentre i dati arrivano o partono si vede un'indicazione di caricamento, e i bottoni non si possono premere due volte.
- [x] La settimana: dalla lista si aggiunge e si toglie una ricetta, la stessa ricetta non entra due volte, nella lista si vede quali ricette ci sono già. Nell'intestazione, su tutte le pagine, ci sono il numero di ricette e i minuti totali. Cambiando pagina la settimana resta com'era.
- [x] Niente `any` e `npm run build` senza errori.

### Livello Medio

- [x] Ricerca per titolo che finisce nell'indirizzo (`?search=...`): copiando il link si riapre la stessa lista.
- [x] Caricamento, errore e lista in un solo stato. Con json-server spento compaiono un messaggio e il bottone «Riprova».
- [x] Se un salvataggio o un'eliminazione non va a buon fine, un messaggio lo dice e la lista resta com'era.
- [x] La categoria si sceglie nel form da una tendina e il suo nome si vede nella lista e nel dettaglio.
- [x] La settimana resta giusta: se si modificano i minuti di una ricetta che c'è dentro il totale nell'intestazione cambia; se se ne elimina una, esce dalla settimana e dai totali.

### Extra

- Filtro per categoria con i bottoni sotto la ricerca (anche questo nell'indirizzo, `?category=...`).