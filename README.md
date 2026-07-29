# Impresionarte 3D 🖨️✨

**De idea digital a realidad.** 

Este es el repositorio de mi catálogo personal de impresión 3D. Diseñé esta web para tener un escaparate interactivo y visual donde exponer las piezas que voy fabricando (actualmente dándole caña a mi Anycubic Kobra 3) y vincularlas directamente a mis anuncios de venta en Wallapop.

## 🚀 Características principales

- **Diseño Industrial y Responsive:** Maquetación técnica utilizando CSS Grid y tipografía fluida con funciones `clamp()`. Se adapta a cualquier pantalla (desde un monitor ultrawide hasta un móvil estrecho) casi sin necesidad de *media queries*.
- **Visor 3D Interactivo:** Integración de `<model-viewer>` para que los usuarios puedan rotar y explorar los archivos `.glb` de las piezas directamente en el navegador, en lugar de ver solo fotos estáticas.
- **Catálogo Dinámico (Data-Driven):** Cero HTML repetitivo. La galería se construye dinámicamente mediante JavaScript Vanilla leyendo un archivo de datos estructurado. 
- **Integración con Wallapop:** Botones de compra que redirigen directamente a la ficha del producto, facilitando la conversión.

## 🛠️ Stack Tecnológico

- **HTML5 & CSS3:** Uso intensivo de variables CSS, Flexbox, Grid y posicionamiento absoluto para detalles UI (como las esquinas técnicas de las tarjetas).
- **JavaScript (Vanilla):** Delegación de eventos (`Event Delegation`) para manejar la interactividad de elementos generados dinámicamente (cambio de miniaturas, inyección de visores 3D).
- **Librerías externas:** `<model-viewer>` de Google para el renderizado 3D.
- **Tipografías:** *Permanent Marker* y *Oswald* (vía Google Fonts).

## 📂 Arquitectura de Archivos

Para facilitar el mantenimiento, separé la lógica de presentación de los datos. Para añadir una nueva pieza al catálogo ya no toco el HTML, simplemente añado un nuevo objeto al array en `productos.js`:

```javascript
{
    id: 3,
    titulo: "Nombre de la pieza",
    descripcion: "Material y detalles",
    precio: "00.00 €",
    modelo: "assets/models/archivo.glb",
    imagenes: ["img1.webp", "img2.webp", "img3.webp"],
    enlaceWallapop: "[https://es.wallapop.com/](https://es.wallapop.com/)..."
}
