// =====================================================
// COMPONENTE: Header
//
// La barra di navigazione principale dell'app.
// È sempre visibile in cima ad ogni pagina e permette di:
//   - Tornare alla Home (lista smartphone)
//   - Andare alla pagina Preferiti (con contatore badge)
//   - Andare alla pagina Comparatore (con contatore badge)
//
// Uso NavLink di React Router: applica automaticamente
// la classe "active" al link della pagina corrente,
// così l'utente sa sempre dove si trova.
// =====================================================

import { NavLink } from 'react-router-dom'
import { useFavorites } from '../../context/FavoritesContext'
import { useComparator } from '../../context/ComparatorContext'

function Header() {
    // Leggo la lista dei preferiti dal Context per mostrare il contatore
    const { favorites } = useFavorites()
    // Leggo la lista del comparatore per mostrare il contatore
    const { compareList } = useComparator()

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top shadow">
            <div className="container">

                {/* Logo / Nome dell'app — cliccando torna alla Home */}
                <NavLink className="navbar-brand fw-bold d-flex align-items-center gap-2" to="/">
                    <i className="bi bi-phone-fill text-primary fs-4"></i>
                    <span>SmartCompare</span>
                </NavLink>

                {/* Pulsante hamburger per mobile: mostra/nasconde il menu */}
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#mainNav"
                    aria-controls="mainNav"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                {/* Menu di navigazione — collassa su mobile */}
                <div className="collapse navbar-collapse" id="mainNav">
                    <ul className="navbar-nav ms-auto gap-2">

                        {/* Link alla Home */}
                        <li className="nav-item">
                            <NavLink
                                className={({ isActive }) =>
                                    `nav-link ${isActive ? 'text-primary fw-semibold' : ''}`
                                }
                                to="/"
                            >
                                <i className="bi bi-grid me-1"></i>
                                Smartphone
                            </NavLink>
                        </li>

                        {/* Link ai Preferiti con badge che mostra il contatore */}
                        <li className="nav-item">
                            <NavLink
                                className={({ isActive }) =>
                                    `nav-link position-relative ${isActive ? 'text-primary fw-semibold' : ''}`
                                }
                                to="/favorites"
                            >
                                <i className="bi bi-heart-fill me-1 text-danger"></i>
                                Preferiti
                                {/* Il badge appare solo se ci sono preferiti */}
                                {favorites.length > 0 && (
                                    <span className="badge bg-danger rounded-pill ms-1">
                                        {favorites.length}
                                    </span>
                                )}
                            </NavLink>
                        </li>

                        {/* Link al Comparatore con badge che mostra il contatore */}
                        <li className="nav-item">
                            <NavLink
                                className={({ isActive }) =>
                                    `nav-link position-relative ${isActive ? 'text-primary fw-semibold' : ''}`
                                }
                                to="/compare"
                            >
                                <i className="bi bi-bar-chart-line-fill me-1 text-info"></i>
                                Confronta
                                {/* Il badge appare solo se ci sono smartphone nel comparatore */}
                                {compareList.length > 0 && (
                                    <span className="badge bg-info text-dark rounded-pill ms-1">
                                        {compareList.length}
                                    </span>
                                )}
                            </NavLink>
                        </li>

                    </ul>
                </div>
            </div>
        </nav>
    )
}

export default Header
