# tilt-button

Botón morado de "Iniciar sesión" con efecto de inclinación 3D tipo tarjeta, que sigue la posición del cursor, con un brillo (shine) y una sombra dinámica que refuerzan la sensación de profundidad.

## Preview

Al mover el mouse sobre el botón, este se inclina en el eje X/Y siguiendo el cursor, con un reflejo de luz que se mueve junto con él y una sombra que se desplaza en dirección opuesta a la inclinación.

## Archivos

| Archivo | Función |
|---|---|
| `index.html` | Estructura del botón (incluye `.tilt-wrapper` y `.shine`) |
| `style.css` | Estilos, `perspective`, `transform-style: preserve-3d` |
| `script.js` | Cálculo de la inclinación según posición del mouse |

## Cómo funciona

1. `.tilt-wrapper` define el `perspective` (qué tan "cerca" está la cámara de la escena 3D) y actúa como zona de detección del mouse, un poco más grande que el botón.
2. En cada `mousemove`, se calcula la posición del cursor **relativa al botón** (de 0 a 1 en X e Y) y se convierte a un rango de -1 a 1.
3. Ese valor se usa para setear `rotateX` y `rotateY` del botón (el eje Y está invertido para que se sienta natural: mouse arriba = botón se inclina hacia atrás).
4. El texto (`.btn-text`) tiene `translateZ(20px)` para que "flote" sobre el fondo del botón y se note más la profundidad.
5. El `.shine` es un brillo radial posicionado con variables CSS (`--mx`, `--my`) que sigue al cursor.
6. La sombra (`box-shadow`) se recalcula en JS y se mueve en dirección opuesta a la inclinación, simulando que el botón se separa del fondo.
7. Al salir el mouse (`mouseleave`), todo vuelve suavemente a su posición neutra.

Incluye soporte básico de `touchmove` / `touchend` para no sentirse roto en dispositivos táctiles.

## Personalización

En `script.js`:

- `MAX_TILT` — ángulo máximo de inclinación en grados (por defecto 24).
- `SCALE_ON_HOVER` — cuánto se agranda el botón al inclinarse (por defecto 1.08).
- La sombra dinámica (`shadowX` / `shadowY`) usa `rgba(124, 58, 237, ...)` — si cambias el color del botón, actualiza este valor también, ya que se aplica como estilo inline y sobreescribe lo que pongas en el CSS.

En `style.css`:

- `perspective` en `.tilt-wrapper` — mientras más bajo, más dramática se ve la inclinación con el mismo ángulo (por defecto 400px).
- `--purple-1` / `--purple-2` — colores del degradado del botón.

## Uso

Abre `index.html` en el navegador, o impórtalo como componente independiente copiando los tres archivos a tu proyecto.
