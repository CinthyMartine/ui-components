const wrapper = document.getElementById('tiltWrapper');
const btn = document.getElementById('loginBtn');

// Qué tan fuerte se inclina. Más alto = inclinación más dramática.
const MAX_TILT = 24; // grados
const SCALE_ON_HOVER = 1.08;

function manejarMovimiento(e) {
  const rect = btn.getBoundingClientRect();

  // Posición del cursor relativa al botón, de 0 a 1
  const relX = (e.clientX - rect.left) / rect.width;
  const relY = (e.clientY - rect.top) / rect.height;

  // Convertimos a un rango de -1 a 1 para calcular la inclinación
  const offsetX = relX - 0.5;
  const offsetY = relY - 0.5;

  // rotateY sigue el eje X del mouse, rotateX sigue el eje Y (invertido)
  const rotateY = offsetX * MAX_TILT * 2;
  const rotateX = -offsetY * MAX_TILT * 2;

  btn.style.transform =
    `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${SCALE_ON_HOVER})`;

  // Movemos el brillo a la posición del cursor (en %)
  btn.style.setProperty('--mx', `${relX * 100}%`);
  btn.style.setProperty('--my', `${relY * 100}%`);

  // Sombra que se desplaza en dirección opuesta a la inclinación,
  // como si el botón se levantara del fondo
  const shadowX = -offsetX * 30;
  const shadowY = -offsetY * 30 + 14;
  btn.style.boxShadow =
    `${shadowX}px ${shadowY}px 28px rgba(16, 93, 20, 0.45)`;
}

function activar() {
  btn.classList.add('activo');
}

function resetear() {
  btn.classList.remove('activo');
  btn.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
  btn.style.boxShadow = '';
}

wrapper.addEventListener('mouseenter', activar);
wrapper.addEventListener('mousemove', manejarMovimiento);
wrapper.addEventListener('mouseleave', resetear);

// Soporte básico para touch: solo aplica un tilt sutil al tocar
wrapper.addEventListener('touchmove', (e) => {
  const touch = e.touches[0];
  manejarMovimiento(touch);
}, { passive: true });

wrapper.addEventListener('touchend', resetear);
