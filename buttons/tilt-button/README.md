# tilt-button

Botón de "Iniciar sesión" con efecto de inclinación 3D tipo tarjeta, que sigue la posición del cursor. Incluye un brillo que se mueve con el mouse y una sombra dinámica que da sensación de profundidad.

## Cómo funciona

En cada movimiento del mouse se calcula la posición del cursor relativa al botón (de 0 a 1 en X e Y) y con eso se define cuánto rotar el botón en `rotateX` y `rotateY`.

El `perspective`, definido en el elemento padre (`.tilt-wrapper`), controla qué tan pronunciada se ve la inclinación con el mismo ángulo — mientras más bajo el valor, más dramático el efecto.

El texto tiene `translateZ` para que parezca que flota por encima del fondo del botón, y la sombra se recalcula en JS moviéndose en dirección opuesta a la inclinación, para reforzar la sensación de que el botón se levanta.

Tiene soporte básico para dispositivos táctiles.

## Archivos

- `index.html`
- `style.css`
- `script.js`

## Uso

Copia los tres archivos a tu proyecto. El efecto se activa automáticamente al pasar el mouse sobre el botón, no requiere configuración adicional.

## Personalización

En `script.js`:
- `MAX_TILT` — qué tan fuerte se inclina el botón
- `SCALE_ON_HOVER` — cuánto crece al inclinarse

En `style.css`:
- `perspective` en `.tilt-wrapper`
- `--purple-1` / `--purple-2`

**Importante:** la sombra dinámica se aplica desde `script.js` (no solo desde el CSS) y usa un color fijo en formato `rgba()`. Si cambias el color del botón, hay que actualizar ese valor también en el JS, o la sombra se queda con el color anterior.