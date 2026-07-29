# disintegrate-button

Botón de "Iniciar sesión" que al hacerle click se rompe en un montón de cuadritos que caen, como si se desintegrara. Después de un rato el botón vuelve a aparecer para poder usarlo de nuevo.

## Cómo funciona

Al hacer click se toma la posición y tamaño exacto del botón con `getBoundingClientRect()`. Con eso se genera una cuadrícula de divs (los fragmentos) puestos exactamente encima del botón original.

Cada fragmento se anima con la Web Animations API (`element.animate()`) con valores aleatorios de dirección, rotación y duración, así no caen todos igual. Se desvanecen recién cerca del final de la caída, no desde el principio.

El botón original se esconde apenas se hace click, y cuando termina la animación se borran los fragmentos y el botón vuelve con un fade.

## Archivos

- `index.html` — el botón
- `style.css` — estilos del botón y de los fragmentos
- `script.js` — lógica de la desintegración

## Uso

Copia los tres archivos a tu proyecto y enlázalos como están en el `index.html`. El botón funciona solo, no necesita configuración adicional — el evento de click ya está conectado en `script.js`.

## Personalización

En `script.js`:
- `cols` y `rows` — cuántos fragmentos se generan
- `duration` — velocidad de caída
- `fallDist` — qué tan lejos caen
- `tiempoTotal` — cuánto espera antes de limpiar los fragmentos y mostrar el botón de nuevo (si cambias `duration`, ajusta este también o la animación se corta antes de tiempo)

En `style.css`:
- `--purple-1` y `--purple-2` — colores del degradado del botón