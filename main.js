document.addEventListener("DOMContentLoaded", () => {
    const slides = document.querySelectorAll('.slide-container');
    let currentSlide = 0;

    // Inicializar primera diapositiva
    if(slides.length > 0) slides[0].classList.add('active');

    // Navegación de Diapositivas
    window.goToSlide = (index) => {
        if(index < 0 || index >= slides.length) return;
        
        // Quitar clase activa actual
        slides[currentSlide].classList.remove('active');
        
        // Esperar que termine la animación de CSS (500ms) antes de ocultar
        setTimeout(() => {
            slides[currentSlide].style.display = 'none';
            slides[index].style.display = 'flex';
            
            // Reflow forzado para reiniciar transición de CSS
            void slides[index].offsetWidth; 
            
            slides[index].classList.add('active');
            currentSlide = index;
        }, 300); // Reducido a 300ms para mayor fluidez en la charla
        
        // Ocultar menú si estaba abierto
        document.getElementById('menu-overlay').style.display = 'none';
    };

    // Eventos de Teclado (Flechas y Espacio)
    document.addEventListener('keydown', (e) => {
        if(e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
            e.preventDefault();
            goToSlide(currentSlide + 1);
        }
        if(e.key === 'ArrowLeft' || e.key === 'PageUp') {
            e.preventDefault();
            goToSlide(currentSlide - 1);
        }
    });

    // Eventos Táctiles (Swipe en celulares/tablets)
    let touchstartX = 0, touchendX = 0;
    document.addEventListener('touchstart', e => { 
        touchstartX = e.changedTouches[0].screenX; 
    }, {passive: true});
    
    document.addEventListener('touchend', e => {
        touchendX = e.changedTouches[0].screenX;
        // Si el swipe es largo (>50px) cambiar diapositiva
        if (touchendX < touchstartX - 50) goToSlide(currentSlide + 1);
        if (touchendX > touchstartX + 50) goToSlide(currentSlide - 1);
    }, {passive: true});

    // Lógica del Menú Hamburguesa
    const menuBtn = document.getElementById('menu-btn');
    const menuOverlay = document.getElementById('menu-overlay');
    
    if(menuBtn && menuOverlay) {
        menuBtn.addEventListener('click', () => {
            menuOverlay.style.display = menuOverlay.style.display === 'block' ? 'none' : 'block';
        });
    }

    // Permitir clics directos en la pantalla para avanzar (como PowerPoint)
    // Se excluyen los clics en el menú
    slides.forEach(slide => {
        slide.addEventListener('click', (e) => {
            if(e.target.id !== 'menu-btn' && !e.target.closest('#menu-overlay')){
                goToSlide(currentSlide + 1);
            }
        });
    });
});
