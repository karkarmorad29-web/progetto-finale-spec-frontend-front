// =====================================================
// CONTEXT: GESTIONE PREFERITI
//
// Questo file crea un "contenitore globale" (Context) per i preferiti.
// Grazie al Context, ogni componente dell'app può:
//   - Leggere la lista dei preferiti
//   - Aggiungere uno smartphone ai preferiti
//   - Rimuoverlo dai preferiti
//   - Sapere se uno smartphone è già nei preferiti
//
// I preferiti vengono salvati in localStorage, così rimangono
// anche dopo aver chiuso o ricaricato la pagina.
// =====================================================

import { createContext, useContext, useState, useEffect } from 'react'

// Creo il Context vuoto — verrà "riempito" dal Provider qui sotto
const FavoritesContext = createContext()

// ---- PROVIDER ----
// Questo componente "avvolge" tutta l'app (vedi App.jsx)
// e rende i preferiti accessibili ovunque
export function FavoritesProvider({ children }) {
    // Inizializzo lo stato leggendo eventualmente i preferiti già salvati in localStorage
    const [favorites, setFavorites] = useState(() => {
        const saved = localStorage.getItem('smartphone-favorites')
        // Se trovo dati salvati, li converto da stringa JSON ad array
        // Altrimenti parto con un array vuoto
        return saved ? JSON.parse(saved) : []
    })

    // Ogni volta che la lista dei preferiti cambia, la salvo in localStorage
    // useEffect si attiva automaticamente quando cambia "favorites"
    useEffect(() => {
        localStorage.setItem('smartphone-favorites', JSON.stringify(favorites))
    }, [favorites])

    // Controlla se uno smartphone (per id) è già nei preferiti
    const isFavorite = (id) => favorites.some((f) => f.id === id)

    // Aggiunge uno smartphone ai preferiti
    // Riceve l'oggetto smartphone completo (almeno id, title, category)
    const addFavorite = (smartphone) => {
        setFavorites((prev) => [...prev, smartphone])
    }

    // Rimuove uno smartphone dai preferiti tramite il suo id
    const removeFavorite = (id) => {
        setFavorites((prev) => prev.filter((f) => f.id !== id))
    }

    // Funzione "toggle": se è preferito lo rimuove, altrimenti lo aggiunge
    // Questa è la funzione usata dal pulsante cuore nelle card
    const toggleFavorite = (smartphone) => {
        if (isFavorite(smartphone.id)) {
            removeFavorite(smartphone.id)
        } else {
            addFavorite(smartphone)
        }
    }

    // Rendo disponibili tutte le funzioni e lo stato tramite il Context
    return (
        <FavoritesContext.Provider
            value={{ favorites, isFavorite, toggleFavorite, removeFavorite }}
        >
            {children}
        </FavoritesContext.Provider>
    )
}

// ---- CUSTOM HOOK ----
// Questo hook semplifica l'uso del context nei componenti:
// invece di scrivere useContext(FavoritesContext) ogni volta,
// basta scrivere useFavorites()
export function useFavorites() {
    return useContext(FavoritesContext)
}
