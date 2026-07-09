# SmartCompare — Progetto Finale Frontend

## Presentazione

Ciao! Sono [Morad karkar] e questo è il mio progetto finale del corso di specializzazione Frontend.

Ho realizzato **SmartCompare**, una Single Page Application per confrontare smartphone. L'app permette a un utente non autenticato di sfogliare un catalogo di smartphone, cercarli, filtrarli per categoria, salvarli tra i preferiti e confrontarli fianco a fianco su una tabella comparativa.

---

## La tematica scelta: Smartphone 📱

Ho scelto gli smartphone perché è un argomento che tutti conoscono e capiscono immediatamente, e perché i dispositivi mobili si prestano molto bene al confronto: hanno tante caratteristiche tecniche (RAM, batteria, camera, schermo...) che un utente vorrebbe comparare prima di un acquisto.

Ogni smartphone nel database ha queste proprietà:

| Proprietà | Tipo | Descrizione |
|---|---|---|
| `title` | string | Nome del modello (es. "iPhone 16 Pro") |
| `category` | string | Fascia di mercato (flagship, mid-range, budget...) |
| `brand` | string | Produttore (Apple, Samsung, Google...) |
| `price` | number | Prezzo in euro |
| `ram` | number | RAM in GB |
| `storage` | number | Spazio di archiviazione in GB |
| `screenSize` | number | Dimensione schermo in pollici |
| `batteryCapacity` | number | Capacità batteria in mAh |
| `camera` | number | Risoluzione camera in Megapixel |
| `os` | string | Sistema operativo (iOS, Android) |
| `releaseYear` | number | Anno di uscita |
| `description` | string | Descrizione del modello |
| `imageUrl` | string | URL immagine ufficiale del prodotto (GSMArena CDN) |

---

## Tecnologie utilizzate

- **React 18** — libreria per la UI, gestita con componenti funzionali e hooks
- **Vite** — bundler moderno e veloce per lo sviluppo
- **React Router v7** — per la navigazione tra pagine (SPA routing)
- **Bootstrap 5** — framework CSS per lo stile e la responsività
- **Bootstrap Icons** — libreria di icone SVG
- **localStorage** — per la persistenza dei preferiti tra sessioni

---

## Come avviare il progetto

### 1. Avviare il Backend

Prima di tutto è necessario avviare il server backend. Clona il repo del backend:

```bash
git clone https://github.com/boolean-it/progetto-finale-spec-frontend-back
cd progetto-finale-spec-frontend-back
npm install
npm start
```

Il backend sarà disponibile su: `http://localhost:3001`

> ⚠️ **Importante:** il backend deve essere in esecuzione prima di aprire il frontend, altrimenti le chiamate API falliranno e l'app mostrerà un errore di connessione.

### 2. Avviare il Frontend

Apri una seconda finestra del terminale e nella cartella del frontend:

```bash
cd progetto-finale-spec-frontend-front
npm install
npm run dev
```

Il frontend sarà disponibile su: `http://localhost:5173`

### 3. Popolare il database

I dati sono già presenti nel file `smartphone.json` all'interno della cartella `/database` del backend. Puoi comunque aggiungerne altri manualmente o tramite Postman/fetch.

---

## Struttura del progetto

```
src/
├── api/
│   └── smartphones.js        → Chiamate fetch al backend (con unwrap risposta dettaglio)
├── components/
│   ├── layout/
│   │   ├── Header.jsx         → Barra di navigazione (sticky)
│   │   ├── Footer.jsx         → Piè di pagina
│   │   └── CompareBar.jsx     → Barra fissa in basso per il comparatore
│   └── SmartphoneCard.jsx     → Card singola nella lista
├── context/
│   ├── FavoritesContext.jsx   → Stato globale dei preferiti + localStorage
│   └── ComparatorContext.jsx  → Stato globale del comparatore
├── data/
│   └── phoneImages.js         → Mapping id→imageUrl per le card (lista API non include imageUrl)
├── hooks/
│   └── useDebounce.js         → Hook per ritardare la ricerca (500ms)
├── pages/
│   ├── HomePage.jsx           → Lista + ricerca + filtri + ordinamento
│   ├── DetailPage.jsx         → Dettaglio singolo smartphone
│   ├── ComparatorPage.jsx     → Tabella di confronto affiancata
│   └── FavoritesPage.jsx      → Smartphone salvati come preferiti
├── App.jsx                    → Provider, routing, layout globale
├── main.jsx                   → Entry point (Bootstrap, BrowserRouter)
└── index.css                  → Stili personalizzati globali
```

---

## Funzionalità implementate

### ✅ Requisiti Minimi (tutti completati)

#### 📋 Lista degli smartphone
- Griglia responsive di card (1/2/3/4 colonne in base al dispositivo)
- Ogni card mostra: nome, brand, categoria, prezzo
- Barra di **ricerca** per filtrare per nome (con debounce da 500ms)
- **Filtro per categoria** tramite menu a tendina generato dinamicamente
- **Ordinamento** alfabetico A→Z e Z→A per nome e categoria
- Contatore dei risultati trovati in tempo reale
- Stato vuoto con messaggio guida e pulsante reset filtri

- **Immagini reali** degli smartphone tramite GSMArena CDN, con fallback automatico all'icona se l'immagine non carica

#### 🔍 Pagina di Dettaglio
- Accessibile cliccando su qualsiasi card
- Mostra l'**immagine reale** del modello
- Mostra tutte le proprietà dello smartphone (OS, RAM, storage, schermo, batteria, camera, anno, descrizione)
- Pulsante "Indietro" per tornare alla pagina precedente
- Pulsanti per aggiungere/rimuovere dai preferiti e dal comparatore

#### ⚖️ Comparatore
- Supporta da 2 a **4 smartphone** simultaneamente
- Layout a tabella: ogni colonna = uno smartphone con **immagine reale**, ogni riga = una proprietà
- Quando si apre il comparatore, carica i dettagli completi (`GET /smartphones/:id`) in parallelo per mostrare tutte le specifiche
- Evidenziazione in verde del **valore migliore** per ogni riga numerica
- Stella ⭐ per il valore vincente
- Pulsante per rimuovere singoli smartphone o svuotare tutto
- CompareBar fissa in basso: visibile in tutta l'app, mostra le selezioni correnti
- Navigazione diretta alla pagina comparatore dalla barra in basso
- Gestione stato vuoto (0 o 1 elemento nel comparatore)

#### ❤️ Preferiti
- Pulsante cuore su ogni card e sulla pagina di dettaglio
- Cuore rosso pieno = preferito aggiunto, cuore vuoto = non ancora preferito
- Pagina dedicata con griglia dei preferiti
- Badge nel navbar con contatore aggiornato in tempo reale
- **Persistenza in localStorage**: i preferiti rimangono anche dopo il refresh della pagina

### 🥈 Requisiti Consigliati (completati)

- Comparatore esteso fino a **4 smartphone** con layout adattivo
- **Debounce** sulla ricerca (500ms) per evitare troppe chiamate API
- **Persistenza preferiti** in localStorage (rimangono tra sessioni)
- **Gestione stati vuoti** completa in tutte le sezioni

---

## Scelte tecniche e architetturali

### Gestione risposta API dettaglio
L'endpoint `GET /smartphones/:id` restituisce la risposta nella forma `{ success: true, smartphone: {...} }`. Ho gestito questo unwrapping direttamente nella funzione `getSmartphoneById` in `api/smartphones.js`, così tutti i componenti che la usano ricevono direttamente l'oggetto smartphone senza doverlo estrarre manualmente.

### Immagini smartphone
L'endpoint lista `GET /smartphones` restituisce solo `id, title, category`. Per mostrare le immagini già nelle card della lista, ho creato un mapping locale in `src/data/phoneImages.js` che associa ogni id all'URL immagine del prodotto (GSMArena CDN). Per la pagina dettaglio e il comparatore, l'immagine viene invece caricata direttamente dal campo `imageUrl` restituito dall'API di dettaglio.

---

## 🐛 Problemi riscontrati e come li ho risolti

### Problema 1 — Immagini e Specifiche tecniche non visibili nella pagina Dettaglio e nel Comparatore

**Sintomo:** aprendo la pagina di dettaglio di uno smartphone o il comparatore, l'immagine non appariva e la sezione "Specifiche tecniche" era completamente vuota (RAM, storage, batteria, ecc. tutti assenti).

**Causa:** il backend risponde alla rotta `GET /smartphones/:id` con un oggetto **annidato**:
```json
{
  "success": true,
  "smartphone": {
    "title": "iPhone 16 Pro",
    "brand": "Apple",
    "ram": 8,
    "imageUrl": "https://...",
    ...
  }
}
```
Il mio codice faceva semplicemente `return response.json()`, quindi leggeva `data.title`, `data.brand`, ecc. — che erano tutti `undefined` perché i dati reali si trovavano dentro `data.smartphone`.

**Soluzione:** ho modificato la funzione `getSmartphoneById` in `src/api/smartphones.js` per estrarre correttamente l'oggetto annidato:
```js
const data = await response.json()
return data.smartphone ?? data  // estrae l'oggetto smartphone dalla risposta
```

---

### Problema 2 — Specifiche tecniche vuote nel Comparatore (tutte "—")

**Sintomo:** nel comparatore, tutte le righe delle specifiche tecniche mostravano "—" anche per smartphone con dati completi nel database.

**Causa:** quando l'utente aggiunge uno smartphone al comparatore dalla lista, il Context salva solo `{ id, title, category }` — i dati che l'endpoint lista `/smartphones` restituisce. I campi come `ram`, `storage`, `batteryCapacity` non erano presenti nell'oggetto salvato.

**Soluzione:** ho aggiornato `ComparatorPage.jsx` per eseguire una **fetch parallela** (`Promise.all`) al momento dell'apertura della pagina: per ogni smartphone nel comparatore chiamo `GET /smartphones/:id` e ottengo i dati completi. Solo dopo mostro la tabella di confronto, con uno spinner di caricamento nel frattempo.
```js
const results = await Promise.all(
  compareList.map((s) => getSmartphoneById(s.id))
)
setDetailedList(results)
```

---

### Problema 3 — Immagini assenti nelle card della lista

**Causa:** l'endpoint `GET /smartphones` (lista) restituisce per ogni elemento solo `id, title, category, createdAt, updatedAt` — senza `imageUrl`. Quindi le card nella lista non avevano accesso all'immagine.

**Soluzione:** ho creato il file `src/data/phoneImages.js`, un dizionario locale che mappa ogni `id` smartphone al suo URL immagine su GSMArena CDN. La `SmartphoneCard` usa prima `smartphone.imageUrl` (disponibile nel dettaglio), e se non c'è usa `getPhoneImage(smartphone.id)` dal mapping locale.

### Context API
Ho scelto la **Context API** di React per gestire lo stato globale di preferiti e comparatore. Questo mi permette di accedere a questi dati da qualsiasi componente dell'app senza passare props manualmente. Ho preferito il Context a Redux perché l'applicazione non è troppo complessa e non volevo aggiungere dipendenze esterne.

### Debounce custom hook
Ho creato il `useDebounce` hook da zero, senza librerie. Usa `setTimeout` con cleanup per aspettare 500ms dopo l'ultimo tasto premuto prima di triggerare la chiamata API. Questo migliora l'esperienza utente e riduce il carico sul server.

### Centralizzazione delle API
Tutte le chiamate `fetch` sono nel file `src/api/smartphones.js`. Se l'URL del backend cambiasse, modificherei solo quella costante.

### localStorage per i preferiti
Ho scelto il localStorage per la persistenza perché non richiede autenticazione, è semplice da implementare e persiste tra sessioni del browser.

---

## API utilizzate

| Metodo | Endpoint | Descrizione |
|---|---|---|
| GET | `/smartphones` | Lista smartphone (supporta `?search=` e `?category=`) |
| GET | `/smartphones/:id` | Dettaglio di un singolo smartphone |

> L'app è in sola lettura: non vengono utilizzate le API POST, PUT, DELETE.

---

## Autore

**Morad Karkar**  
Boolean Specializzazione Frontend — Progetto Finale

