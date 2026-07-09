// =====================================================
// TYPES.TS — DEFINIZIONE DELLA RISORSA BACKEND
//
// Questo file va copiato nel backend (progetto-finale-spec-frontend-back)
// sostituendo il types.ts già presente.
//
// Il backend leggerà questo file e creerà automaticamente:
//   - Il file database/smartphone.json
//   - Le rotte REST: GET/POST/PUT/DELETE /smartphones e /smartphones/:id
// =====================================================

export type Smartphone = {
    // Titolo obbligatorio: nome del modello dello smartphone
    title: string;

    // Categoria obbligatoria: fascia di mercato
    // Esempi: "flagship", "mid-range", "budget", "gaming", "rugged"
    category: string;

    // Brand produttore (es. Apple, Samsung, Google, Xiaomi)
    brand?: string;

    // Prezzo di listino in euro
    price?: number;

    // RAM in Gigabyte
    ram?: number;

    // Spazio di archiviazione in Gigabyte
    storage?: number;

    // Dimensione del display in pollici
    screenSize?: number;

    // Capacità della batteria in mAh
    batteryCapacity?: number;

    // Risoluzione della camera principale in Megapixel
    camera?: number;

    // Sistema operativo (es. "iOS 18", "Android 15")
    os?: string;

    // Anno di uscita del modello sul mercato
    releaseYear?: number;

    // Breve descrizione del modello
    description?: string;

    // URL dell'immagine ufficiale del prodotto
    imageUrl?: string;
};
