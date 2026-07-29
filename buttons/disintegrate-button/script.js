const btn = document.getElementById('loginBtn');

function desintegrar(boton) {
  if (boton.classList.contains('oculto')) return;

  const rect = boton.getBoundingClientRect();
  const cols = 16;
  const rows = 6;
  const w = rect.width / cols;
  const h = rect.height / rows;
  const fragmentos = [];

  // Punto de origen de "explosión" (centro del botón)
  const centerX = rect.width / 2;
  const centerY = rect.height / 2;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const div = document.createElement('div');
      div.className = 'fragmento';

      const x = c * w;
      const y = r * h;

      div.style.left = (rect.left + x) + 'px';
      div.style.top = (rect.top + y) + 'px';
      div.style.width = (w + 0.5) + 'px';
      div.style.height = (h + 0.5) + 'px';

      document.body.appendChild(div);
      fragmentos.push(div);

      // Distancia desde el centro, para dar un pequeño impulso radial
      const distX = x - centerX;
      const impulseX = distX * 0.6 + (Math.random() - 0.5) * 40;

      const dx = impulseX;
      const fallDist = 260 + Math.random() * 320;
      const rot = (Math.random() - 0.5) * 720;
      const delay = Math.random() * 120;
      const duration = 1400 + Math.random() * 900;

      div.animate(
        [
          { transform: 'translate(0px, 0px) rotate(0deg)', opacity: 1 },
          { transform: `translate(${dx * 0.4}px, ${fallDist * 0.3}px) rotate(${rot * 0.3}deg)`, opacity: 1, offset: 0.3 },
          { transform: `translate(${dx}px, ${fallDist}px) rotate(${rot}deg)`, opacity: 0 }
        ],
        {
          duration: duration,
          delay: delay,
          easing: 'cubic-bezier(.5,0,.75,0)', // aceleración tipo gravedad
          fill: 'forwards'
        }
      );
    }
  }

  boton.classList.add('oculto');

  const tiempoTotal = 120 + 2300; // delay max + duration max aprox
  setTimeout(() => {
    fragmentos.forEach(f => f.remove());
    boton.classList.remove('oculto');
  }, tiempoTotal);
}

btn.addEventListener('click', () => desintegrar(btn));