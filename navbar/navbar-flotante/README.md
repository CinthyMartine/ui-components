# navbar-flotante

Navbar flotante estilo "píldora" que aparece colapsada (solo se ve el logo) y se expande mostrando los links al pasar el mouse por encima. Tiene efecto glass (blur de fondo) y está pensada para ir sobre un hero o una imagen de fondo, no pegada arriba como una navbar tradicional.

## Cómo funciona

La navbar arranca con un `max-width` chico, justo para que quepa el logo. Al agregarle la clase `.open` ese `max-width` crece y ahí entran los links, con una transición suave. Los links además tienen su propio fade + desplazamiento para no aparecer de golpe.

El `backdrop-filter: blur()` es lo que da el efecto vidrio esmerilado — se nota mejor sobre una imagen de fondo que sobre un color sólido.

El toggle en desktop es simple: `mouseenter` agrega `.open`, `mouseleave` la quita. En dispositivos táctiles (donde no hay hover) tocar el logo alterna el estado, y tocar afuera de la navbar la cierra. Esto se detecta con `window.matchMedia('(hover: none)')`.

También se expande con `:focus-within` para navegación por teclado, y respeta `prefers-reduced-motion`.

## Archivos

- `index.html` — estructura de la navbar + un fondo de ejemplo para ver el efecto
- `styles.css` — estilos, incluyendo los estados colapsado/expandido
- `script.js` — el toggle de hover y el soporte táctil
- `fondo.png` — imagen de fondo del demo, no es parte del componente en sí

## Uso

Copia `index.html`, `styles.css` y `script.js` a tu proyecto (puedes omitir `fondo.png`, es solo para la demostración). Ajusta los links dentro de `.nav-links` según tu sitio.

## Personalización

En `styles.css`:
- `max-width: 130px` en `.navbar` — ancho colapsado
- `max-width: 640px` en `.navbar.open` — ancho expandido (ajustar según cuántos links tengas)
- `--glass-bg`, `--glass-border`, `--accent` — colores del tema
- El blur del `backdrop-filter` está en 14px

## Nota técnica

El `max-width` de la navbar expandida es un valor fijo, así que si agregas muchos links puede que necesites subirlo o hacerlo más dinámico.