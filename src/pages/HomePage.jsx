// =====================================================
// PAGINA: Home
//
// È la pagina principale dell'app — la prima che si vede.
// Mostra la lista completa degli smartphone con:
//
//   🔍 Barra di ricerca (con debounce da 500ms)
//   📂 Filtro per categoria (dropdown)
//   🔤 Ordinamento A-Z e Z-A per titolo o categoria
//   📱 Griglia di card per ogni smartphone
//   ⏳ Spinner di caricamento mentre aspetto il backend
//   ❌ Stato vuoto se nessun risultato corrisponde ai filtri
//
// Il debounce sulla ricerca fa sì che la chiamata API
// parta solo 500ms dopo che l'utente smette di digitare,
// evitando troppe richieste inutili al server.
// =====================================================

import { useState, useEffect, useMemo } from 'react'
import { getSmartphones } from '../api/smartphones'
import SmartphoneCard from '../components/SmartphoneCard'
import useDebounce from '../hooks/useDebounce'

function HomePage() {
    // Lista degli smartphone ricevuta dal backend
    const [smartphones, setSmartphones] = useState([])

    // Stato di caricamento: true mentre aspetto la risposta del server
    const [loading, setLoading] = useState(true)

    // Eventuale messaggio di errore se la fetch fallisce
    const [error, setError] = useState(null)

    // Testo digitato dall'utente nella barra di ricerca
    const [searchInput, setSearchInput] = useState('')

    // Categoria selezionata nel filtro (stringa vuota = tutte)
    const [selectedCategory, setSelectedCategory] = useState('')

    // Criterio di ordinamento corrente
    // Formato: 'title_asc' | 'title_desc' | 'category_asc' | 'category_desc'
    const [sortBy, setSortBy] = useState('title_asc')

    // Applico il debounce: searchDebounced si aggiorna solo 500ms
    // dopo che l'utente smette di digitare
    const searchDebounced = useDebounce(searchInput, 500)

    // ---- Fetch degli smartphone ----
    // Questo useEffect si riesegue ogni volta che cambiano
    // searchDebounced o selectedCategory
    useEffect(() => {
        const fetchData = async () => {
            setLoading(true)
            setError(null)

            try {
                // Chiamo l'API passando i filtri attivi
                const data = await getSmartphones({
                    search: searchDebounced,
                    category: selectedCategory,
                })
                setSmartphones(data)
            } catch (err) {
                // Salvo il messaggio di errore per mostrarlo all'utente
                setError(err.message)
            } finally {
                // In ogni caso (successo o errore) tolgo il loading
                setLoading(false)
            }
        }

        fetchData()
    }, [searchDebounced, selectedCategory])

    // ---- Categorie uniche per il dropdown ----
    // Uso useMemo per non ricalcolare ogni render: estraggo
    // le categorie distinte dalla lista degli smartphone
    const categories = useMemo(() => {
        const all = smartphones.map((s) => s.category)
        return [...new Set(all)].sort()
    }, [smartphones])

    // ---- Ordinamento ----
    // Applico il sort in memoria (il backend non supporta l'ordinamento)
    // useMemo evita di ricalcolare se smartphones e sortBy non cambiano
    const sorted = useMemo(() => {
        return [...smartphones].sort((a, b) => {
            const [field, direction] = sortBy.split('_')

            // Prendo il valore del campo su cui ordinare (title o category)
            const valA = (a[field] || '').toLowerCase()
            const valB = (b[field] || '').toLowerCase()

            // A-Z: confronto normale
            if (direction === 'asc') return valA.localeCompare(valB)
            // Z-A: confronto invertito
            return valB.localeCompare(valA)
        })
    }, [smartphones, sortBy])

    return (
        <div className="container page-content py-4">

            {/* ---- INTESTAZIONE PAGINA ---- */}
            <div className="d-flex align-items-center gap-2 mb-4">
                <i className="bi bi-phone-fill text-primary fs-3"></i>
                <div>
                    <h1 className="mb-0 fs-3 fw-bold">Smartphone</h1>
                    <p className="text-muted mb-0 small">
                        Sfoglia, cerca e confronta i migliori smartphone del mercato
                    </p>
                </div>
            </div>

            {/* ---- FILTRI E RICERCA ---- */}
            <div className="row g-3 mb-4">

                {/* Barra di ricerca — occupa metà riga su desktop */}
                <div className="col-12 col-md-5">
                    <div className="input-group">
                        <span className="input-group-text bg-white">
                            <i className="bi bi-search text-muted"></i>
                        </span>
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Cerca per nome... (es. iPhone, Galaxy)"
                            value={searchInput}
                            // Aggiorno il valore ad ogni tasto — il debounce gestisce il ritardo
                            onChange={(e) => setSearchInput(e.target.value)}
                            aria-label="Cerca smartphone per nome"
                        />
                        {/* Pulsante X per svuotare la ricerca rapidamente */}
                        {searchInput && (
                            <button
                                className="btn btn-outline-secondary"
                                onClick={() => setSearchInput('')}
                                aria-label="Cancella ricerca"
                            >
                                <i className="bi bi-x"></i>
                            </button>
                        )}
                    </div>
                </div>

                {/* Filtro categoria — dropdown con le categorie disponibili */}
                <div className="col-12 col-md-3">
                    <select
                        className="form-select"
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        aria-label="Filtra per categoria"
                    >
                        <option value="">Tutte le categorie</option>
                        {/* Genero dinamicamente le opzioni dalle categorie presenti */}
                        {categories.map((cat) => (
                            <option key={cat} value={cat}>
                                {cat}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Ordinamento */}
                <div className="col-12 col-md-3">
                    <select
                        className="form-select"
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        aria-label="Ordina risultati"
                    >
                        <option value="title_asc">Nome (A → Z)</option>
                        <option value="title_desc">Nome (Z → A)</option>
                        <option value="category_asc">Categoria (A → Z)</option>
                        <option value="category_desc">Categoria (Z → A)</option>
                    </select>
                </div>

                {/* Contatore risultati */}
                <div className="col-12 col-md-1 d-flex align-items-center">
                    <small className="text-muted">
                        {loading ? '...' : `${sorted.length} trovati`}
                    </small>
                </div>
            </div>

            {/* ---- STATO DI CARICAMENTO ---- */}
            {loading && (
                <div className="loading-container">
                    <div className="text-center">
                        <div className="spinner-border text-primary mb-3" role="status">
                            <span className="visually-hidden">Caricamento in corso...</span>
                        </div>
                        <p className="text-muted">Caricamento smartphone...</p>
                    </div>
                </div>
            )}

            {/* ---- MESSAGGIO DI ERRORE ---- */}
            {/* Mostrato se il backend non risponde o c'è un errore di rete */}
            {error && !loading && (
                <div className="alert alert-danger d-flex align-items-center gap-2" role="alert">
                    <i className="bi bi-exclamation-triangle-fill"></i>
                    <div>
                        <strong>Errore di connessione!</strong> {error}
                        <br />
                        <small>Assicurati che il backend sia in esecuzione su localhost:3000</small>
                    </div>
                </div>
            )}

            {/* ---- STATO VUOTO ---- */}
            {/* Mostrato quando la ricerca non produce risultati */}
            {!loading && !error && sorted.length === 0 && (
                <div className="empty-state">
                    <i className="bi bi-phone-x"></i>
                    <h4>Nessuno smartphone trovato</h4>
                    <p>
                        Prova a modificare i termini di ricerca o seleziona una categoria
                        diversa.
                    </p>
                    {/* Pulsante reset: ripulisce tutti i filtri */}
                    <button
                        className="btn btn-outline-primary mt-2"
                        onClick={() => {
                            setSearchInput('')
                            setSelectedCategory('')
                        }}
                    >
                        <i className="bi bi-arrow-counterclockwise me-1"></i>
                        Reimposta filtri
                    </button>
                </div>
            )}

            {/* ---- GRIGLIA CARD ---- */}
            {/* Mostrata solo quando ci sono risultati */}
            {!loading && !error && sorted.length > 0 && (
                <div className="row g-4">
                    {sorted.map((smartphone) => (
                        // Ogni colonna contiene una card
                        // xs=12 → 1 colonna su mobile
                        // sm=6  → 2 colonne su tablet
                        // md=4  → 3 colonne su desktop medio
                        // lg=3  → 4 colonne su desktop grande
                        <div key={smartphone.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
                            <SmartphoneCard smartphone={smartphone} />
                        </div>
                    ))}
                </div>
            )}

        </div>
    )
}

export default HomePage
