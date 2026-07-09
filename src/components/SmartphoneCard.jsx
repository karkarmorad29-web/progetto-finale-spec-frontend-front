// =====================================================
// COMPONENTE: SmartphoneCard
//
// Questa card viene usata nella lista della Home e nella
// pagina Preferiti per mostrare ogni smartphone.
//
// Mostra le informazioni principali (title, category, brand, price)
// e fornisce due azioni rapide:
//   1. ❤️  Pulsante preferiti — aggiunge/rimuove dai preferiti
//   2. ⚖️  Pulsante confronta — aggiunge/rimuove dal comparatore
//
// Cliccando sulla card (non sui pulsanti) si va alla pagina di dettaglio.
//
// Props ricevute:
//   smartphone → oggetto con id, title, category, brand, price, ecc.
// =====================================================

import { useNavigate } from 'react-router-dom'
import { useFavorites } from '../context/FavoritesContext'
import { useComparator } from '../context/ComparatorContext'
// Mapping locale id→imageUrl: necessario perché la lista API
// restituisce solo id, title, category (senza imageUrl)
import { getPhoneImage } from '../data/phoneImages'

function SmartphoneCard({ smartphone }) {
    const navigate = useNavigate()

    // Prendo le funzioni necessarie dai context
    const { isFavorite, toggleFavorite } = useFavorites()
    const { isInCompare, toggleCompare } = useComparator()

    // Controllo se questo smartphone è preferito o nel comparatore
    const favorite = isFavorite(smartphone.id)
    const inCompare = isInCompare(smartphone.id)

    // Naviga alla pagina di dettaglio quando si clicca sulla card
    const handleCardClick = () => {
        navigate(`/smartphones/${smartphone.id}`)
    }

    // Gestisce il click sul pulsante preferiti
    // stopPropagation() evita che il click si propaghi alla card
    // (altrimenti cliccando il cuore si aprirebbe anche il dettaglio)
    const handleFavoriteClick = (e) => {
        e.stopPropagation()
        toggleFavorite(smartphone)
    }

    // Gestisce il click sul pulsante confronta
    const handleCompareClick = (e) => {
        e.stopPropagation()
        toggleCompare(smartphone)
    }

    // Determino il colore del badge in base alla categoria
    const getCategoryColor = (category) => {
        const colors = {
            flagship: 'bg-warning text-dark',
            'mid-range': 'bg-success',
            budget: 'bg-secondary',
            gaming: 'bg-danger',
            rugged: 'bg-dark',
        }
        // Se la categoria non è nella lista, uso un colore di default
        return colors[category?.toLowerCase()] || 'bg-primary'
    }

    return (
        <div
            className="card phone-card shadow-sm h-100"
            onClick={handleCardClick}
            role="button"
            // aria-label per accessibilità: descrive cosa fa il click
            aria-label={`Vai al dettaglio di ${smartphone.title}`}
        >
            <div className="card-body d-flex flex-column p-3">

                {/* Riga in alto: badge categoria + pulsante preferiti */}
                <div className="d-flex justify-content-between align-items-start mb-2">
                    <span className={`category-badge ${getCategoryColor(smartphone.category)} text-white`}>
                        {smartphone.category}
                    </span>

                    {/* Pulsante cuore per i preferiti */}
                    <button
                        className={`favorite-btn ${favorite ? 'active' : 'inactive'}`}
                        onClick={handleFavoriteClick}
                        aria-label={favorite ? 'Rimuovi dai preferiti' : 'Aggiungi ai preferiti'}
                        title={favorite ? 'Rimuovi dai preferiti' : 'Aggiungi ai preferiti'}
                    >
                        <i className={`bi ${favorite ? 'bi-heart-fill' : 'bi-heart'}`}></i>
                    </button>
                </div>

                {/* Immagine reale dello smartphone — con fallback all'icona se l'URL non funziona */}
                <div className="text-center my-2" style={{ height: '140px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {/* Uso prima imageUrl dal backend (dettaglio), poi il mapping locale (lista) */}
                    {(smartphone.imageUrl || getPhoneImage(smartphone.id)) ? (
                        <img
                            src={smartphone.imageUrl || getPhoneImage(smartphone.id)}
                            alt={smartphone.title}
                            style={{ maxHeight: '140px', maxWidth: '100%', objectFit: 'contain' }}
                            // Se l'immagine non carica, mostro l'icona di fallback
                            onError={(e) => {
                                e.target.style.display = 'none'
                                e.target.nextSibling.style.display = 'block'
                            }}
                        />
                    ) : null}
                    <i
                        className="bi bi-phone text-secondary"
                        style={{ fontSize: '3rem', display: (smartphone.imageUrl || getPhoneImage(smartphone.id)) ? 'none' : 'block' }}
                    ></i>
                </div>

                {/* Titolo e brand */}
                <h6 className="card-title fw-bold mb-1 text-center">{smartphone.title}</h6>
                <p className="text-muted small text-center mb-2">{smartphone.brand}</p>

                {/* Prezzo — mostrato solo se disponibile */}
                {smartphone.price && (
                    <p className="fw-bold text-primary text-center mb-3">
                        € {smartphone.price}
                    </p>
                )}

                {/* Pulsante per aggiungere/rimuovere dal comparatore */}
                {/* Sta sempre in fondo alla card grazie a mt-auto */}
                <button
                    onClick={handleCompareClick}
                    className={`btn btn-sm mt-auto compare-btn ${inCompare ? 'in-compare' : 'btn-outline-secondary'
                        }`}
                    aria-label={inCompare ? 'Rimuovi dal confronto' : 'Aggiungi al confronto'}
                >
                    <i className={`bi ${inCompare ? 'bi-check2-circle' : 'bi-bar-chart-line'} me-1`}></i>
                    {inCompare ? 'Nel confronto ✓' : 'Aggiungi al confronto'}
                </button>

            </div>
        </div>
    )
}

export default SmartphoneCard
