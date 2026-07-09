// =====================================================
// PAGINA: Preferiti
//
// Mostra tutti gli smartphone che l'utente ha salvato
// come preferiti (cliccando il cuore ❤️).
//
// I preferiti vengono letti dal FavoritesContext,
// che li mantiene sincronizzati con il localStorage.
// Questo significa che rimangono salvati anche dopo
// aver chiuso o ricaricato la pagina.
//
// Da questa pagina l'utente può:
//   - Vedere la lista dei preferiti
//   - Rimuovere singoli preferiti
//   - Andare al dettaglio di un preferito
//   - Aggiungere un preferito al comparatore
// =====================================================

import { useFavorites } from '../context/FavoritesContext'
import SmartphoneCard from '../components/SmartphoneCard'

function FavoritesPage() {
    const { favorites, removeFavorite } = useFavorites()

    // ---- STATO VUOTO ----
    // Mostrato quando non c'è nessun preferito salvato
    if (favorites.length === 0) {
        return (
            <div className="container page-content py-5">
                <div className="empty-state">
                    {/* Icona grande cuore vuoto */}
                    <i className="bi bi-heart text-danger"></i>
                    <h4>Nessun preferito salvato</h4>
                    <p>
                        Sfoglia gli smartphone e clicca il{' '}
                        <i className="bi bi-heart-fill text-danger"></i> per aggiungerli
                        qui.
                    </p>
                    <p className="text-muted small">
                        I preferiti vengono salvati automaticamente e rimangono
                        anche dopo aver ricaricato la pagina.
                    </p>
                </div>
            </div>
        )
    }

    return (
        <div className="container page-content py-4">

            {/* ---- INTESTAZIONE ---- */}
            <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
                <div>
                    <h1 className="mb-0 fs-3 fw-bold">
                        <i className="bi bi-heart-fill text-danger me-2"></i>
                        I miei preferiti
                    </h1>
                    <p className="text-muted small mb-0">
                        {favorites.length}{' '}
                        {favorites.length === 1 ? 'smartphone salvato' : 'smartphone salvati'}
                    </p>
                </div>

                {/* Pulsante per rimuovere tutti i preferiti in una volta */}
                <button
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => {
                        // Rimuovo uno alla volta tramite la funzione del context
                        // (in alternativa si potrebbe aggiungere un clearFavorites al context)
                        favorites.forEach((s) => removeFavorite(s.id))
                    }}
                >
                    <i className="bi bi-trash me-1"></i>
                    Rimuovi tutti
                </button>
            </div>

            {/* ---- GRIGLIA PREFERITI ---- */}
            {/* Usa lo stesso componente SmartphoneCard della Home */}
            <div className="row g-4">
                {favorites.map((smartphone) => (
                    <div key={smartphone.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
                        <SmartphoneCard smartphone={smartphone} />
                    </div>
                ))}
            </div>

        </div>
    )
}

export default FavoritesPage
