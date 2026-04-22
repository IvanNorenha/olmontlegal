/* =========================================
   1. FILTROS SECCIÓN 3 (ÁREAS DE PRÁCTICA)
========================================= */
document.addEventListener('DOMContentLoaded', () => {
  const botonesFiltro = document.querySelectorAll('.btn-filtro');
  const tarjetasArea = document.querySelectorAll('.tarjeta-area');

  botonesFiltro.forEach(boton => {
    boton.addEventListener('click', () => {
      // 1. Quitar clase 'activo' de todos los botones
      botonesFiltro.forEach(btn => btn.classList.remove('activo'));
      
      // 2. Activar el botón clickeado
      boton.classList.add('activo');

      const filtro = boton.getAttribute('data-filtro');

      tarjetasArea.forEach(tarjeta => {
        // Resetear animaciones
        tarjeta.classList.remove('mostrar');
        
        // Comprobar categoría
        const categoria = tarjeta.getAttribute('data-categoria');

        // Si el filtro es "todos" O coincide con la categoría
        if (filtro === 'todos' || filtro === categoria) {
          tarjeta.classList.remove('oculto');
          
          // Pequeño truco para reiniciar la animación CSS
          void tarjeta.offsetWidth; 
          
          tarjeta.classList.add('mostrar');
        } else {
          tarjeta.classList.add('oculto');
        }
      });
    });
  });
});

/* =========================================
   2. FUNCIONALIDAD NEWSLETTER (FOOTER)
   (Simulación visual para el botón de suscripción)
========================================= */
const formNewsletter = document.getElementById('form-newsletter');

if (formNewsletter) {
  formNewsletter.addEventListener('submit', function(e) {
    e.preventDefault(); // Evitamos recarga porque es una simulación
    const emailInput = this.querySelector('input[type="email"]');
    
    if(emailInput.value) {
      alert(`¡Gracias por suscribirte! Las noticias llegarán a: ${emailInput.value}`);
      emailInput.value = ''; // Limpiar el campo
    }
  });
}