// =====================================================
// MAPPING IMMAGINI SMARTPHONE
//
// Il backend, nella rotta GET /smartphones (lista),
// restituisce solo: id, title, category, createdAt, updatedAt.
// L'imageUrl è disponibile solo nel dettaglio (GET /smartphones/:id).
//
// Per mostrare le immagini già nella lista (card),
// creo qui un dizionario locale che associa ogni ID
// all'URL dell'immagine ufficiale del prodotto.
//
// Fonte immagini: GSMArena CDN (fdn2.gsmarena.com)
// =====================================================

const phoneImages = {
    1: 'https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-16-pro-1.jpg',
    2: 'https://fdn2.gsmarena.com/vv/pics/samsung/samsung-galaxy-s25-ultra-sm-s938-1.jpg',
    3: 'https://fdn2.gsmarena.com/vv/pics/google/google-pixel-9-pro-1.jpg',
    4: 'https://fdn2.gsmarena.com/vv/pics/samsung/samsung-galaxy-a55-1.jpg',
    5: 'https://fdn2.gsmarena.com/vv/pics/xiaomi/xiaomi-redmi-note-13-pro-1.jpg',
    6: 'https://fdn2.gsmarena.com/vv/pics/motorola/motorola-moto-g85-1.jpg',
    7: 'https://fdn2.gsmarena.com/vv/pics/xiaomi/xiaomi-redmi-13c-1.jpg',
    8: 'https://fdn2.gsmarena.com/vv/pics/samsung/samsung-galaxy-a15-5g-1.jpg', // URL verificato OK
    9: 'https://fdn2.gsmarena.com/vv/pics/asus/asus-rog-phone-8-1.jpg',
    10: 'https://fdn2.gsmarena.com/vv/pics/oneplus/oneplus-12-1.jpg',
    11: 'https://fdn2.gsmarena.com/vv/pics/nothing/nothing-phone-2a-1.jpg',
    12: 'https://fdn2.gsmarena.com/vv/pics/cat/cat-s75-1.jpg',
}

// Restituisce l'URL dell'immagine per un dato id, oppure null se non trovato
export function getPhoneImage(id) {
    return phoneImages[id] || null
}

export default phoneImages
