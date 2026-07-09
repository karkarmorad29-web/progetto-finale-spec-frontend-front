// =====================================================
// COMPONENTE: CompareBar
//
// Barra fissa in basso che mostra sempre gli smartphone
// attualmente selezionati per il confronto.
//
// È visibile in tutte le pagine dell'app (tranne la pagina
// Comparatore stessa) ogni volta che ci sono elementi
// nel comparatore.
//
// Permette di:
//   - Vedere quali smartphone sono in attesa di confronto
//   - Rimuovere singoli smartphone dalla selezione
//   - Navigare direttamente alla pagina Comparatore
// =====================================================

import { useNavigate } from 'react-router-dom'
import { useComparator } from '../../context/ComparatorContext'

function CompareBar() {
    const { compareList, removeFromCompare, clearCompare } = useComparator()
    const navigate = useNavigate()

    // Non mostro la barra se il comparatore è vuoto
    if (compareList.length === 0) return null

    return (
        <div className="compare-bar">
            {/* Icona e testo di stato */}
            <span className="fw-semibold text-nowrap">
                <i className="bi bi-bar-chart-line-fill text-info me-2"></i>
                Confronta ({compareList.length}):
            </span>

            {/* Lista degli smartphone selezionati */}
            <div className="d-flex flex-wrap gap-2 flex-grow-1">
                {compareList.map((smartphone) => (
                    <span
                        key={smartphone.id}
                        className="badge bg-secondary d-flex align-items-center gap-1"
                    >
                        {smartphone.title}
                        {/* Pulsante per rimuovere il singolo smartphone dalla selezione */}
                        <button
                            onClick={() => removeFromCompare(smartphone.id)}
                            className="btn-close btn-close-white"
                            style={{ fontSize: '0.5rem' }}
                            aria-label={`Rimuovi ${smartphone.title} dal confronto`}
                        />
                    </span>
                ))}
            </div>

            {/* Pulsante per svuotare tutto il comparatore */}
            <button
                onClick={clearCompare}
                className="btn btn-outline-light btn-sm text-nowrap"
            >
                <i className="bi bi-x-circle me-1"></i>
                Cancella
            </button>

            {/* Pulsante per andare alla pagina di confronto */}
            {/* Attivo solo se ci sono almeno 2 smartphone da confrontare */}
            <button
                onClick={() => navigate('/compare')}
                disabled={compareList.length < 2}
                className="btn btn-primary btn-sm text-nowrap"
            >
                <i className="bi bi-arrow-right-circle me-1"></i>
                Confronta ora
            </button>
        </div>
    )
}

export default CompareBar
