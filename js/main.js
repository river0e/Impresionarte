// ==========================================
// ARRANQUE: ESPERO A QUE LA PÁGINA ESTÉ LISTA
// ==========================================
document.addEventListener('DOMContentLoaded', () => {

    // ------------------------------------------
    // 1. MI VÍDEO DE PORTADA
    // ------------------------------------------
    const heroImg = document.querySelector('.hero-img');
    const heroVideo = document.querySelector('.hero-video');

    // Intento darle al play al vídeo. Si el navegador lo bloquea, no rompo la web.
    if (heroVideo) {
        heroVideo.play().catch(e => console.log("El navegador bloqueó el autoplay del vídeo."));
    }

    // A los 2.5 segundos, escondo la foto fija de la impresora para dejar ver el vídeo
    setTimeout(() => {
        if (heroImg) heroImg.classList.add('ocultar');
    }, 2500);


    // ------------------------------------------
    // 2. CONSTRUIR MIS TARJETAS AUTOMÁTICAMENTE
    // ------------------------------------------
    const grid = document.getElementById('galeria-grid');

    // Compruebo que tengo el grid en el HTML y que he cargado bien mi lista de productos
    if (grid && typeof productos !== 'undefined') {
        
        // Recorro mi lista pieza por pieza
        productos.forEach(prod => {
            
            // Primero, fabrico el HTML de las fotitos en miniatura
            let miniaturasHtml = '';
            prod.imagenes.forEach((img, index) => {
                // A la primera foto le pongo la clase 'activa' para que se vea marcada por defecto
                miniaturasHtml += `<img src="${img}" class="miniatura ${index === 0 ? 'activa' : ''}" alt="Vista ${index + 1}">`;
            });

            // Ahora creo la tarjeta completa metiendo mis variables (título, precio, modelo 3D...)
            const articulo = document.createElement('article');
            articulo.classList.add('tarjeta-producto');
            articulo.innerHTML = `
                <div class="media-container" data-modelo="${prod.modelo}">
                    <div class="indicador-3d">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                            <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
                            <line x1="12" y1="22.08" x2="12" y2="12"></line>
                        </svg>
                        <span>Ver 3D</span>
                    </div>
                    <img src="${prod.imagenes[0]}" alt="${prod.titulo}" class="producto-img">
                </div>
                <div class="mini-galeria">${miniaturasHtml}</div>
                <div class="producto-info">
                    <h3>${prod.titulo}</h3>
                    <p>${prod.descripcion}</p>
                    <span class="precio">${prod.precio}</span>
                    <a href="${prod.enlaceWallapop}" target="_blank" rel="noopener noreferrer" class="btn-comprar">Me interesa</a>
                </div>
            `;
            // Meto la tarjeta ya fabricada dentro de mi grid
            grid.appendChild(articulo);
        });
    }


    // ------------------------------------------
    // 3. DARLE VIDA A LOS CLICS (FOTOS Y 3D)
    // ------------------------------------------
    
    // A. Cuando hago clic en una miniatura...
    document.addEventListener('click', (e) => {
        // Compruebo si he pinchado exactamente en una de mis fotitos
        if (e.target.classList.contains('miniatura')) {
            const miniatura = e.target;
            
            // Le digo al ratón que no active nada más que esté debajo (como el visor 3D)
            if (miniatura.stopPropagation) miniatura.stopPropagation(); 
            
            // Busco de qué tarjeta es esta fotito
            const tarjeta = miniatura.closest('.tarjeta-producto');
            const imgPrincipal = tarjeta.querySelector('.producto-img');
            const indicador3D = tarjeta.querySelector('.indicador-3d');
            const mediaContainer = tarjeta.querySelector('.media-container');

            // Le quito el borde amarillo a todas las minis y se lo pongo a la que acabo de pinchar
            tarjeta.querySelectorAll('.miniatura').forEach(m => m.classList.remove('activa'));
            miniatura.classList.add('activa');

            // Cambio la foto gigante por la que he pulsado
            imgPrincipal.src = miniatura.src;
            imgPrincipal.style.display = 'block';
            if (indicador3D) indicador3D.style.display = 'flex';

            // Si tenía el 3D rotando, lo borro para volver a modo fotografía normal
            const visorAbierto = mediaContainer.querySelector('model-viewer');
            if (visorAbierto) visorAbierto.remove();
        }
    });

    // B. Cuando hago clic en la foto gigante (para cargar el 3D)...
    document.addEventListener('click', (e) => {
        const container = e.target.closest('.media-container');
        
        // Si pincho en el contenedor de imagen y NO hay ya un visor 3D abierto...
        if (container && !container.querySelector('model-viewer')) {
            
            const modeloUrl = container.getAttribute('data-modelo');
            const imgPrincipal = container.querySelector('.producto-img');
            const indicador3D = container.querySelector('.indicador-3d');

            // Creo la caja mágica de Google para ver mi archivo .glb
            let visor3D = document.createElement('model-viewer');
            visor3D.setAttribute('src', modeloUrl);
            visor3D.setAttribute('auto-rotate', 'true');
            visor3D.setAttribute('camera-controls', 'true');
            visor3D.setAttribute('disable-zoom', 'true');
            
            // Lo meto en pantalla
            container.appendChild(visor3D);
            
            // Escondo mi foto plana 2D y el chivato de "Ver 3D"
            imgPrincipal.style.display = 'none';
            if (indicador3D) indicador3D.style.display = 'none';
        }
    });

});