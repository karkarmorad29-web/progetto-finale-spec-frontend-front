// =====================================================
// APP.JSX — COMPONENTE RADICE
//
// Questo è il punto di partenza dell'applicazione.
// Qui si trova:
//
//   1. I PROVIDER dei Context (Favorites e Comparator)
//      Avvolgono tutta l'app così che ogni componente figlio
//      possa accedere ai preferiti e al comparatore
//
//   2. IL LAYOUT COMUNE: Header, Footer, CompareBar
//      Questi componenti appaiono su tutte le pagine
//
//   3. IL ROUTING con React Router
//      Definisce le rotte dell'applicazione:
//        /                → HomePage (lista smartphone)
//        /smartphones/:id → DetailPage (dettaglio singolo)
//        /compare         → ComparatorPage (confronto affiancato)
//        /favorites       → FavoritesPage (smartphone salvati)
//        *                → pagina 404 (rotta non trovata)
// =====================================================

import { Routes, Route } from 'react-router-dom'

// Context Providers
import { FavoritesProvider } from './context/FavoritesContext'
import { ComparatorProvider } from './context/ComparatorContext'

// Componenti di layout (visibili su tutte le pagine)
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import CompareBar from './components/layout/CompareBar'

// Pagine dell'applicazione
import HomePage from './pages/HomePage'
import DetailPage from './pages/DetailPage'
import ComparatorPage from './pages/ComparatorPage'
import FavoritesPage from './pages/FavoritesPage'

function App() {
    return (
        // FavoritesProvider e ComparatorProvider avvolgono tutto:
        // così ogni componente può leggere/modificare preferiti e comparatore
        <FavoritesProvider>
            <ComparatorProvider>

                {/* Header: sempre visibile in cima */}
                <Header />

                {/* Area principale: cambia in base alla rotta corrente */}
                <main style={{ flex: 1 }}>
                    <Routes>
                        {/* Home: lista di tutti gli smartphone */}
                        <Route path="/" element={<HomePage />} />

                        {/* Dettaglio: informazioni complete di un singolo smartphone */}
                        {/* :id è un parametro dinamico letto con useParams() */}
                        <Route path="/smartphones/:id" element={<DetailPage />} />

                        {/* Comparatore: tabella affiancata per il confronto */}
                        <Route path="/compare" element={<ComparatorPage />} />

                        {/* Preferiti: smartphone salvati con il cuore */}
                        <Route path="/favorites" element={<FavoritesPage />} />

                        {/* Rotta 404: qualsiasi URL non riconosciuto */}
                        <Route
                            path="*"
                            element={
                                <div className="container py-5 text-center">
                                    <i className="bi bi-question-circle text-muted" style={{ fontSize: '4rem' }}></i>
                                    <h2 className="mt-3">Pagina non trovata</h2>
                                    <p className="text-muted">L'URL richiesto non esiste.</p>
                                    <a href="/" className="btn btn-primary mt-2">
                                        <i className="bi bi-house me-1"></i>Torna alla Home
                                    </a>
                                </div>
                            }
                        />
                    </Routes>
                </main>

                {/* Footer: sempre visibile in fondo */}
                <Footer />

                {/* Barra fissa in basso: appare quando ci sono smartphone nel comparatore */}
                <CompareBar />

            </ComparatorProvider>
        </FavoritesProvider>
    )
}

export default App

