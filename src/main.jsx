import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'

// Importo Bootstrap per avere stili e componenti CSS pronti all'uso
import 'bootstrap/dist/css/bootstrap.min.css'
// Importo Bootstrap Icons per le icone (cuore, confronto, ecc.)
import 'bootstrap-icons/font/bootstrap-icons.css'
// Importo il mio CSS personalizzato
import './index.css'
import App from './App.jsx'

// BrowserRouter abilita la navigazione tra pagine senza ricaricare la pagina (SPA)
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
