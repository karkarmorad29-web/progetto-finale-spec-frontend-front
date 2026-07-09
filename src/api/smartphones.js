// =====================================================
// UTILITY: CHIAMATE API AL BACKEND
//
// Questo file centralizza tutte le chiamate fetch al backend.
// Invece di scrivere fetch() in ogni componente, ho raccolto
// tutto qui: se domani l'URL del server cambia, devo modificare
// solo questa riga, non tutto il codice.
//
// Il backend gira in locale su: http://localhost:3000
// Le rotte disponibili per gli smartphone sono:
//   GET  /smartphones          → lista (con search e category)
//   GET  /smartphones/:id      → dettaglio singolo
// =====================================================

// URL base del server backend — deve essere in esecuzione prima di usare l'app
const BASE_URL = 'http://localhost:3001'

// ---- getSmartphones ----
// Recupera la lista degli smartphone dal backend.
// Supporta filtri opzionali: search (per titolo) e category (per categoria).
//
// Esempio di chiamata:
//   getSmartphones({ search: 'iphone', category: 'flagship' })
//   → GET /smartphones?search=iphone&category=flagship
export async function getSmartphones({ search = '', category = '' } = {}) {
    // Costruisco i parametri della query string solo se sono valorizzati
    const params = new URLSearchParams()
    if (search) params.append('search', search)
    if (category) params.append('category', category)

    // Costruisco l'URL finale: se ci sono parametri li aggiungo con "?"
    const queryString = params.toString()
    const url = `${BASE_URL}/smartphones${queryString ? `?${queryString}` : ''}`

    const response = await fetch(url)

    // Se la risposta non è ok (es. 404, 500) lancio un errore con il codice HTTP
    if (!response.ok) {
        throw new Error(`Errore nel caricamento degli smartphone: ${response.status}`)
    }

    return response.json()
}

// ---- getSmartphoneById ----
// Recupera un singolo smartphone tramite il suo id univoco.
// Usata nella pagina di dettaglio.
//
// Esempio: getSmartphoneById('abc123') → GET /smartphones/abc123
export async function getSmartphoneById(id) {
    const response = await fetch(`${BASE_URL}/smartphones/${id}`)

    if (!response.ok) {
        throw new Error(`Smartphone con id "${id}" non trovato: ${response.status}`)
    }

    const data = await response.json()

    // Il backend restituisce il dettaglio nella forma: { success: true, smartphone: {...} }
    // Estraggo direttamente l'oggetto smartphone annidato.
    // Se per qualche motivo la risposta fosse già l'oggetto diretto, uso data come fallback.
    return data.smartphone ?? data
}
