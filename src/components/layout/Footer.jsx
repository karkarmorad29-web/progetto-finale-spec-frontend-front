// =====================================================
// COMPONENTE: Footer
//
// Piè di pagina dell'applicazione.
// Sempre visibile in fondo a ogni pagina.
// =====================================================

function Footer() {
    return (
        <footer className="bg-dark text-light text-center py-3 mt-auto">
            <div className="container">
                <small>
                    <i className="bi bi-phone-fill me-1 text-primary"></i>
                    <strong>SmartCompare</strong> — Progetto Finale Frontend ·{' '}
                    {new Date().getFullYear()}
                </small>
            </div>
        </footer>
    )
}

export default Footer
