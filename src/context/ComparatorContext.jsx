// =====================================================
// CONTEXT: GESTIONE COMPARATORE
//
// Questo file gestisce la lista degli smartphone selezionati
// per il confronto. L'utente può aggiungere fino a 4 smartphone
// al comparatore e poi confrontarli nella pagina dedicata.
//
// Il comparatore è accessibile da qualsiasi pagina tramite
// la barra fissa in basso (CompareBar).
// =====================================================

import { createContext, useContext, useState } from 'react'

// Numero massimo di smartphone confrontabili contemporaneamente
const MAX_COMPARE = 4

// Creo il Context
const ComparatorContext = createContext()

// ---- PROVIDER ----
export function ComparatorProvider({ children }) {
    // Lista degli smartphone attualmente selezionati per il confronto
    // Ogni elemento è un oggetto smartphone con tutte le sue proprietà
    const [compareList, setCompareList] = useState([])

    // Controlla se uno smartphone (per id) è già nel comparatore
    const isInCompare = (id) => compareList.some((s) => s.id === id)

    // Aggiunge uno smartphone al comparatore
    // Non fa nulla se è già presente o se si è raggiunto il massimo
    const addToCompare = (smartphone) => {
        if (isInCompare(smartphone.id)) return
        if (compareList.length >= MAX_COMPARE) {
            // Avviso l'utente che ha raggiunto il limite massimo
            alert(`Puoi confrontare al massimo ${MAX_COMPARE} smartphone!`)
            return
        }
        setCompareList((prev) => [...prev, smartphone])
    }

    // Rimuove uno smartphone dal comparatore tramite il suo id
    const removeFromCompare = (id) => {
        setCompareList((prev) => prev.filter((s) => s.id !== id))
    }

    // Svuota completamente il comparatore
    const clearCompare = () => setCompareList([])

    // Funzione "toggle": se è nel comparatore lo rimuove, altrimenti lo aggiunge
    const toggleCompare = (smartphone) => {
        if (isInCompare(smartphone.id)) {
            removeFromCompare(smartphone.id)
        } else {
            addToCompare(smartphone)
        }
    }

    return (
        <ComparatorContext.Provider
            value={{
                compareList,
                isInCompare,
                toggleCompare,
                removeFromCompare,
                clearCompare,
                MAX_COMPARE,
            }}
        >
            {children}
        </ComparatorContext.Provider>
    )
}

// ---- CUSTOM HOOK ----
// Semplifica l'accesso al context del comparatore
export function useComparator() {
    return useContext(ComparatorContext)
}
