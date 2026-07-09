// =====================================================
// PAGINA: Comparatore
//
// Questa pagina permette di confrontare fianco a fianco
// tutti gli smartphone selezionati (da 2 a 4).
//
// Il layout è a colonne affiancate:
//   - Ogni colonna = uno smartphone
//   - Ogni riga = una specifica tecnica
//
// Per ogni proprietà evidenzio il "valore migliore" in verde,
// così è immediato capire quale smartphone eccelle in ogni campo.
//
// IMPORTANTE: il context del comparatore salva solo id, title, category
// (i dati della lista API). Quando si apre questa pagina, faccio una
// chiamata a GET /smartphones/:id per ognuno, così da avere tutte
// le specifiche tecniche e l'immagine completa.
//
// Se il comparatore è vuoto o c'è solo 1 elemento,
// mostro un messaggio che guida l'utente.
// =====================================================

import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useComparator } from '../context/ComparatorContext'
import { useFavorites } from '../context/FavoritesContext'
import { getSmartphoneById } from '../api/smartphones'
import { getPhoneImage } from '../data/phoneImages'

// ---- Lista delle proprietà da confrontare ----
// Ogni oggetto descrive una riga della tabella comparativa:
//   key      → il nome della proprietà nell'oggetto smartphone
//   label    → il testo mostrato nella colonna di sinistra
//   unit     → unità di misura opzionale (es. "GB", "MP")
//   higherIs → true se un valore più alto è migliore (es. RAM)
//              false se un valore più basso è migliore (es. prezzo)
const COMPARE_PROPS = [
    { key: 'category', label: 'Categoria', unit: '', higherIs: null },
    { key: 'brand', label: 'Brand', unit: '', higherIs: null },
    { key: 'os', label: 'Sistema Operativo', unit: '', higherIs: null },
    { key: 'price', label: 'Prezzo', unit: '€', higherIs: false },
    { key: 'ram', label: 'RAM', unit: 'GB', higherIs: true },
    { key: 'storage', label: 'Storage', unit: 'GB', higherIs: true },
    { key: 'screenSize', label: 'Schermo', unit: '"', higherIs: true },
    { key: 'batteryCapacity', label: 'Batteria', unit: 'mAh', higherIs: true },
    { key: 'camera', label: 'Camera', unit: 'MP', higherIs: true },
    { key: 'releaseYear', label: 'Anno di uscita', unit: '', higherIs: true },
]

function ComparatorPage() {
    const { compareList, removeFromCompare, clearCompare } = useComparator()
    const { isFavorite, toggleFavorite } = useFavorites()
    const navigate = useNavigate()

    // detailedList contiene gli smartphone con TUTTI i dati (specifiche + imageUrl)
    // caricati tramite GET /smartphones/:id per ognuno
    const [detailedList, setDetailedList] = useState([])
    const [loadingDetails, setLoadingDetails] = useState(false)

    // Ogni volta che compareList cambia (aggiunte/rimozioni),
    // ricarico i dettagli completi di tutti gli smartphone selezionati
    useEffect(() => {
        if (compareList.length === 0) {
            setDetailedList([])
            return
        }

        const fetchAllDetails = async () => {
            setLoadingDetails(true)
            try {
                // Fetch parallelo: chiamo /smartphones/:id per ogni elemento
                const results = await Promise.all(
                    compareList.map((s) => getSmartphoneById(s.id))
                )
                setDetailedList(results)
            } catch (err) {
                console.error('Errore nel caricamento dei dettagli:', err)
                // In caso di errore mostro almeno i dati parziali dal context
                setDetailedList(compareList)
            } finally {
                setLoadingDetails(false)
            }
        }

        fetchAllDetails()
    }, [compareList])

    // Uso detailedList per il confronto (dati completi)
    // ma compareList per sapere cosa è selezionato (è la fonte di verità)
    const displayList = detailedList.length === compareList.length ? detailedList : compareList

    // ---- Funzione per determinare il "vincitore" di una proprietà ----
    // Restituisce l'id dello smartphone con il valore migliore
    // per quella specifica proprietà
    const getBestId = (propKey, higherIs) => {
        // Se higherIs è null la proprietà non è numerica, non evidenzio nulla
        if (higherIs === null) return null

        // Filtro solo gli smartphone che hanno questa proprietà
        const withValue = displayList.filter(
            (s) => s[propKey] !== undefined && s[propKey] !== null && s[propKey] !== ''
        )
        if (withValue.length < 2) return null

        // Trovo il migliore secondo il criterio (maggiore o minore)
        const best = withValue.reduce((prev, curr) => {
            if (higherIs) {
                return curr[propKey] > prev[propKey] ? curr : prev
            } else {
                return curr[propKey] < prev[propKey] ? curr : prev
            }
        })

        return best.id
    }

    // ---- STATO VUOTO: nessun elemento nel comparatore ----
    if (compareList.length === 0) {
        return (
            <div className="container page-content py-5">
                <div className="empty-state">
                    <i className="bi bi-bar-chart-line"></i>
                    <h4>Il comparatore è vuoto</h4>
                    <p>
                        Vai alla lista degli smartphone e clicca{' '}
                        <strong>"Aggiungi al confronto"</strong> su almeno 2 modelli.
                    </p>
                    <button
                        className="btn btn-primary mt-2"
                        onClick={() => navigate('/')}
                    >
                        <i className="bi bi-grid me-1"></i>
                        Vai alla lista
                    </button>
                </div>
            </div>
        )
    }

    // ---- STATO: solo 1 elemento ----
    if (compareList.length === 1) {
        return (
            <div className="container page-content py-5">
                <div className="empty-state">
                    <i className="bi bi-plus-circle"></i>
                    <h4>Aggiungi almeno un altro smartphone</h4>
                    <p>
                        Hai selezionato solo <strong>{compareList[0].title}</strong>.
                        Per confrontare ne servono almeno 2.
                    </p>
                    <button
                        className="btn btn-primary mt-2"
                        onClick={() => navigate('/')}
                    >
                        <i className="bi bi-grid me-1"></i>
                        Aggiungi altri
                    </button>
                </div>
            </div>
        )
    }

    // ---- SPINNER mentre carico i dettagli dal backend ----
    if (loadingDetails) {
        return (
            <div className="loading-container">
                <div className="text-center">
                    <div className="spinner-border text-primary mb-3" role="status">
                        <span className="visually-hidden">Caricamento dettagli...</span>
                    </div>
                    <p className="text-muted">Caricamento specifiche tecniche...</p>
                </div>
            </div>
        )
    }

    return (
        <div className="container-fluid page-content py-4 px-3 px-md-4">

            {/* ---- INTESTAZIONE ---- */}
            <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
                <div>
                    <h1 className="mb-0 fs-3 fw-bold">
                        <i className="bi bi-bar-chart-line-fill text-primary me-2"></i>
                        Confronto smartphone
                    </h1>
                    <p className="text-muted small mb-0">
                        Stai confrontando {compareList.length} smartphone
                    </p>
                </div>

                {/* Pulsante per svuotare il comparatore */}
                <button
                    className="btn btn-outline-danger btn-sm"
                    onClick={clearCompare}
                >
                    <i className="bi bi-trash me-1"></i>
                    Svuota confronto
                </button>
            </div>

            {/* ---- TABELLA COMPARATIVA ---- */}
            <div className="table-responsive">
                <table className="table table-bordered align-middle">

                    {/* ---- INTESTAZIONE TABELLA: nomi smartphone ---- */}
                    <thead className="table-dark">
                        <tr>
                            {/* Prima colonna: etichetta "Proprietà" */}
                            <th style={{ minWidth: '160px' }} className="text-center">
                                Proprietà
                            </th>

                            {/* Una colonna per ogni smartphone — uso displayList per avere brand e imageUrl */}
                            {displayList.map((smartphone) => (
                                <th key={smartphone.id} className="text-center" style={{ minWidth: '200px' }}>
                                    <div className="d-flex flex-column align-items-center gap-1">

                                        {/* Immagine reale: dall'API detail oppure dal mapping locale */}
                                        <div style={{ height: '100px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                            <img
                                                src={smartphone.imageUrl || getPhoneImage(smartphone.id)}
                                                alt={smartphone.title}
                                                style={{ maxHeight: '100px', maxWidth: '140px', objectFit: 'contain' }}
                                                onError={(e) => {
                                                    e.target.style.display = 'none'
                                                    e.target.nextSibling.style.display = 'block'
                                                }}
                                            />
                                            <i className="bi bi-phone fs-2 text-info" style={{ display: 'none' }}></i>
                                        </div>

                                        <span className="fw-semibold">{smartphone.title}</span>
                                        <small className="text-secondary fw-normal">{smartphone.brand}</small>

                                        {/* Azioni: preferiti, dettaglio, rimuovi */}
                                        <div className="d-flex gap-1 mt-1">
                                            <button
                                                onClick={() => toggleFavorite(smartphone)}
                                                className={`btn btn-sm ${isFavorite(smartphone.id) ? 'btn-danger' : 'btn-outline-danger'}`}
                                                title={isFavorite(smartphone.id) ? 'Rimuovi dai preferiti' : 'Aggiungi ai preferiti'}
                                            >
                                                <i className={`bi ${isFavorite(smartphone.id) ? 'bi-heart-fill' : 'bi-heart'}`}></i>
                                            </button>
                                            <button
                                                onClick={() => navigate(`/smartphones/${smartphone.id}`)}
                                                className="btn btn-sm btn-outline-light"
                                                title="Vedi dettaglio"
                                            >
                                                <i className="bi bi-info-circle"></i>
                                            </button>
                                            <button
                                                onClick={() => removeFromCompare(smartphone.id)}
                                                className="btn btn-sm btn-outline-warning"
                                                title="Rimuovi dal confronto"
                                            >
                                                <i className="bi bi-x"></i>
                                            </button>
                                        </div>
                                    </div>
                                </th>
                            ))}
                        </tr>
                    </thead>

                    {/* ---- CORPO TABELLA: righe per ogni proprietà ---- */}
                    <tbody>
                        {COMPARE_PROPS.map(({ key, label, unit, higherIs }) => {
                            // Calcolo quale smartphone ha il valore migliore per questa riga
                            const bestId = getBestId(key, higherIs)

                            return (
                                <tr key={key} className="compare-row">
                                    {/* Etichetta della proprietà */}
                                    <td className="fw-semibold text-muted bg-light">
                                        {label}
                                    </td>

                                    {/* Valore per ogni smartphone — usa displayList per avere le specifiche complete */}
                                    {displayList.map((smartphone) => {
                                        const value = smartphone[key]
                                        // Evidenzio in verde il valore migliore
                                        const isBest = bestId && smartphone.id === bestId

                                        return (
                                            <td
                                                key={smartphone.id}
                                                className={`text-center ${isBest ? 'table-success fw-bold' : ''}`}
                                            >
                                                {/* Se il valore esiste lo mostro con unità, altrimenti "—" */}
                                                {value !== undefined && value !== null && value !== ''
                                                    ? `${value}${unit ? ' ' + unit : ''}`
                                                    : '—'}
                                                {/* Icona "migliore" se è il top per questa proprietà */}
                                                {isBest && (
                                                    <i
                                                        className="bi bi-star-fill text-warning ms-1"
                                                        title="Valore migliore"
                                                    ></i>
                                                )}
                                            </td>
                                        )
                                    })}
                                </tr>
                            )
                        })}
                    </tbody>
                </table>
            </div>

            {/* Legenda */}
            <div className="d-flex align-items-center gap-2 mt-2">
                <span className="badge bg-success">Verde</span>
                <small className="text-muted">= Valore migliore per quella proprietà</small>
                <i className="bi bi-star-fill text-warning ms-2"></i>
                <small className="text-muted">= Migliore in assoluto</small>
            </div>

        </div>
    )
}

export default ComparatorPage
