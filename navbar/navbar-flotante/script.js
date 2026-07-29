const navbar = document.getElementById('navbar');

// Expandir/colapsar con el mouse (escritorio)
navbar.addEventListener('mouseenter', () => {
    navbar.classList.add('open');
});

navbar.addEventListener('mouseleave', () => {
    navbar.classList.remove('open');
});

// Soporte para dispositivos táctiles: tocar el logo alterna el estado
const logo = navbar.querySelector('.nav-logo');

logo.addEventListener('click', (e) => {
  // Solo interceptar el toggle en pantallas táctiles/pequeñas
    if (window.matchMedia('(hover: none)').matches) {
        e.preventDefault();
        navbar.classList.toggle('open');
    }
});

// Cerrar la navbar si se toca fuera de ella (en modo táctil)
document.addEventListener('click', (e) => {
    if (window.matchMedia('(hover: none)').matches && !navbar.contains(e.target)) {
        navbar.classList.remove('open');
    }
});