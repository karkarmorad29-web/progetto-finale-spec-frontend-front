// =====================================================
// PAGINA: Dettaglio Smartphone
//
// Mostra tutte le informazioni di un singolo smartphone.
// L'id viene letto dall'URL tramite useParams di React Router.
//
// Esempio URL: /smartphones/abc123
// → carica lo smartphone con id "abc123" dal backend
//
// In questa pagina l'utente può anche:
//   - Aggiungere/rimuovere dai preferiti
//   - Aggiungere/rimuovere dal comparatore
//   - Tornare alla lista con il pulsante "Indietro"
// =====================================================

import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getSmartphoneById } from '../api/smartphones'
import { useFavorites } from '../context/FavoritesContext'
import { useComparator } from '../context/ComparatorContext'

function DetailPage() {
    // useParams legge i parametri dinamici dall'URL
    // In questo caso leggo l'id dello smartphone dall'URL /smartphones/:id
    const { id } = useParams()
    const navigate = useNavigate()

    // Dati dello smartphone caricato dal backend
    const [smartphone, setSmartphone] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    // Context preferiti e comparatore
    const { isFavorite, toggleFavorite } = useFavorites()
    const { isInCompare, toggleCompare } = useComparator()

    // ---- Fetch del singolo smartphone per id ----
    useEffect(() => {
        const fetchSmartphone = async () => {
            setLoading(true)
            setError(null)

            try {
                const data = await getSmartphoneById(id)
                setSmartphone(data)
            } catch (err) {
                setError(err.message)
            } finally {
                setLoading(false)
            }
        }

        fetchSmartphone()
    }, [id]) // Si riesegue se cambia l'id nell'URL

    // ---- Rendering ----

    // Spinner durante il caricamento
    if (loading) {
        return (
            <div className="loading-container">
                <div className="text-center">
                    <div className="spinner-border text-primary mb-3" role="status">
                        <span className="visually-hidden">Caricamento...</span>
                    </div>
                    <p className="text-muted">Caricamento dettagli smartphone...</p>
                </div>
            </div>
        )
    }

    // Messaggio di errore se il backend non risponde
    if (error) {
        return (
            <div className="container py-5">
                <div className="alert alert-danger" role="alert">
                    <i className="bi bi-exclamation-triangle-fill me-2"></i>
                    {error}
                </div>
                <button className="btn btn-outline-secondary" onClick={() => navigate(-1)}>
                    <i className="bi bi-arrow-left me-1"></i>Torna indietro
                </button>
            </div>
        )
    }

    // Se la fetch è andata a buon fine ma l'oggetto è nullo
    if (!smartphone) return null

    // Variabili di stato per questo smartphone
    const favorite = isFavorite(smartphone.id)
    const inCompare = isInCompare(smartphone.id)

    return (
        <div className="container page-content py-4">

            {/* ---- PULSANTE INDIETRO ---- */}
            <button
                className="btn btn-outline-secondary mb-4"
                onClick={() => navigate(-1)} // navigate(-1) = torna alla pagina precedente
                aria-label="Torna alla lista"
            >
                <i className="bi bi-arrow-left me-1"></i>
                Indietro
            </button>

            <div className="row g-4">

                {/* ---- COLONNA SINISTRA: icona + azioni ---- */}
                <div className="col-12 col-md-4">
                    <div className="card detail-card text-center p-4">

                        {/* Immagine reale dello smartphone — con fallback all'icona */}
                        {smartphone.imageUrl ? (
                            <img
                                src={smartphone.imageUrl}
                                alt={smartphone.title}
                                className="mx-auto mb-3"
                                style={{ maxHeight: '220px', maxWidth: '100%', objectFit: 'contain' }}
                                onError={(e) => {
                                    e.target.style.display = 'none'
                                    e.target.nextSibling.style.display = 'block'
                                }}
                            />
                        ) : null}
                        <i
                            className="bi bi-phone text-secondary mx-auto mb-3"
                            style={{ fontSize: '8rem', display: smartphone.imageUrl ? 'none' : 'block' }}
                        ></i>

                        {/* Badge categoria */}
                        <span className="badge bg-primary fs-6 mb-3">
                            {smartphone.category}
                        </span>

                        {/* Nome brand */}
                        <p className="text-muted mb-4">{smartphone.brand}</p>

                        {/* ---- AZIONI: Preferiti e Confronto ---- */}
                        <div className="d-grid gap-2">

                            {/* Pulsante preferiti: cambia testo e stile se già preferito */}
                            <button
                                onClick={() => toggleFavorite(smartphone)}
                                className={`btn ${favorite ? 'btn-danger' : 'btn-outline-danger'}`}
                                aria-label={favorite ? 'Rimuovi dai preferiti' : 'Aggiungi ai preferiti'}
                            >
                                <i className={`bi ${favorite ? 'bi-heart-fill' : 'bi-heart'} me-2`}></i>
                                {favorite ? 'Rimuovi dai preferiti' : 'Aggiungi ai preferiti'}
                            </button>

                            {/* Pulsante comparatore */}
                            <button
                                onClick={() => toggleCompare(smartphone)}
                                className={`btn ${inCompare ? 'btn-primary' : 'btn-outline-primary'}`}
                                aria-label={inCompare ? 'Rimuovi dal confronto' : 'Aggiungi al confronto'}
                            >
                                <i
                                    className={`bi ${inCompare ? 'bi-check2-circle' : 'bi-bar-chart-line'} me-2`}
                                ></i>
                                {inCompare ? 'Nel confronto ✓' : 'Aggiungi al confronto'}
                            </button>

                        </div>
                    </div>
                </div>

                {/* ---- COLONNA DESTRA: tutte le proprietà ---- */}
                <div className="col-12 col-md-8">
                    <div className="card detail-card p-4">

                        {/* Titolo e prezzo */}
                        <div className="d-flex justify-content-between align-items-start mb-3">
                            <h2 className="fw-bold mb-0">{smartphone.title}</h2>
                            {smartphone.price && (
                                <span className="badge bg-success fs-5">€ {smartphone.price}</span>
                            )}
                        </div>

                        {/* Descrizione (se presente) */}
                        {smartphone.description && (
                            <p className="text-muted mb-4 border-bottom pb-3">
                                {smartphone.description}
                            </p>
                        )}

                        {/* ---- TABELLA SPECIFICHE TECNICHE ---- */}
                        {/* Mostro solo le proprietà che hanno un valore */}
                        <h5 className="fw-bold mb-3">
                            <i className="bi bi-cpu me-2 text-primary"></i>
                            Specifiche tecniche
                        </h5>

                        <div>
                            {/* Sistema Operativo */}
                            {smartphone.os && (
                                <div className="detail-prop">
                                    <span className="detail-prop-label">
                                        <i className="bi bi-gear me-2"></i>Sistema Operativo
                                    </span>
                                    <span className="detail-prop-value">{smartphone.os}</span>
                                </div>
                            )}

                            {/* RAM */}
                            {smartphone.ram && (
                                <div className="detail-prop">
                                    <span className="detail-prop-label">
                                        <i className="bi bi-memory me-2"></i>RAM
                                    </span>
                                    <span className="detail-prop-value">{smartphone.ram} GB</span>
                                </div>
                            )}

                            {/* Storage */}
                            {smartphone.storage && (
                                <div className="detail-prop">
                                    <span className="detail-prop-label">
                                        <i className="bi bi-hdd me-2"></i>Storage
                                    </span>
                                    <span className="detail-prop-value">{smartphone.storage} GB</span>
                                </div>
                            )}

                            {/* Schermo */}
                            {smartphone.screenSize && (
                                <div className="detail-prop">
                                    <span className="detail-prop-label">
                                        <i className="bi bi-phone me-2"></i>Schermo
                                    </span>
                                    <span className="detail-prop-value">{smartphone.screenSize}"</span>
                                </div>
                            )}

                            {/* Batteria */}
                            {smartphone.batteryCapacity && (
                                <div className="detail-prop">
                                    <span className="detail-prop-label">
                                        <i className="bi bi-battery-full me-2"></i>Batteria
                                    </span>
                                    <span className="detail-prop-value">
                                        {smartphone.batteryCapacity} mAh
                                    </span>
                                </div>
                            )}

                            {/* Camera */}
                            {smartphone.camera && (
                                <div className="detail-prop">
                                    <span className="detail-prop-label">
                                        <i className="bi bi-camera me-2"></i>Camera
                                    </span>
                                    <span className="detail-prop-value">{smartphone.camera} MP</span>
                                </div>
                            )}

                            {/* Anno di uscita */}
                            {smartphone.releaseYear && (
                                <div className="detail-prop">
                                    <span className="detail-prop-label">
                                        <i className="bi bi-calendar me-2"></i>Anno di uscita
                                    </span>
                                    <span className="detail-prop-value">{smartphone.releaseYear}</span>
                                </div>
                            )}

                            {/* Brand */}
                            {smartphone.brand && (
                                <div className="detail-prop">
                                    <span className="detail-prop-label">
                                        <i className="bi bi-tag me-2"></i>Brand
                                    </span>
                                    <span className="detail-prop-value">{smartphone.brand}</span>
                                </div>
                            )}
                        </div>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default DetailPage
