// ==========================================
// MI CATÁLOGO DE PIEZAS 3D (Base de datos en JSON)
// ==========================================
const productos = [
    {
        id: 1,
        titulo: "rupia tarjetero contactless",
        descripcion: "Impresa en PLA. pintada a mano con acrilico",
        precio: "18.00 €",
        modelo: "assets/models/pieza.glb", 
        imagenes: [
            "assets/img/foto_pieza.jpeg",
            "assets/img/foto_pieza_2.jpeg",
            "assets/img/foto_pieza_3.jpeg"
        ],
        enlaceWallapop: "https://es.wallapop.com/item/tarjetero-rupia-contactless-zelda-morado-1285369967"
    },
    {
        id: 2,
        titulo: "Bandeja Totoro Ghibli",
        descripcion: "Impresa en PLA. Diseño AMS",
        precio: "12.00 €", 
        modelo: "assets/models/totoro.glb",
        imagenes: [
            "assets/img/Totoro_1.webp",
            "assets/img/Totoro_2.webp",
            "assets/img/Totoro_3.webp"
        ],
        enlaceWallapop: "https://es.wallapop.com/item/bandeja-totoro-ghibli-gris-1285373223"
    }
    // Nota: Cuando tenga otra pieza actualizaré este array con un nuevo objeto para la nueva pieza, 
    // siguiendo el mismo formato.
];