// =====================================================
// CUSTOM HOOK: useDebounce
//
// Il debounce è una tecnica che "rallenta" le chiamate API
// mentre l'utente sta ancora scrivendo nella barra di ricerca.
//
// Esempio senza debounce:
//   L'utente scrive "iPhone" → 6 chiamate API (una per lettera)
//
// Esempio CON debounce (delay: 500ms):
//   L'utente scrive "iPhone" → 1 sola chiamata API,
//   fatta solo 500ms dopo che ha smesso di digitare
//
// Questo migliora le performance e riduce il carico sul server.
// =====================================================

import { useState, useEffect } from 'react'

// value  → il valore da "ritardare" (es. il testo nella searchbar)
// delay  → quanti millisecondi aspettare prima di aggiornare (default: 500ms)
function useDebounce(value, delay = 500) {
    // debouncedValue è il valore "ritardato" che passeremo all'API
    const [debouncedValue, setDebouncedValue] = useState(value)

    useEffect(() => {
        // Imposto un timer: aggiorno debouncedValue solo dopo "delay" ms
        const timer = setTimeout(() => {
            setDebouncedValue(value)
        }, delay)

        // Funzione di cleanup: se l'utente scrive ancora prima che scada il timer,
        // annullo il timer precedente e ne creo uno nuovo
        // Questo garantisce che la chiamata avvenga solo quando l'utente si ferma
        return () => clearTimeout(timer)
    }, [value, delay])

    return debouncedValue
}

export default useDebounce
