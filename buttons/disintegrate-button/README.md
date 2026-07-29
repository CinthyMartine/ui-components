# disintegrate-button

Botón morado de "Iniciar sesión" que, al hacer click, se desintegra en una cuadrícula de fragmentos que caen simulando gravedad, y luego reaparece con un fade para poder probarlo de nuevo.

## Preview

Botón morado con texto blanco → al hacer click se rompe en +90 cuadritos que caen con rotación aleatoria y se desvanecen cerca del final de la caída.

## Archivos

| Archivo | Función |
|---|---|
| `index.html` | Estructura del botón |
| `style.css` | Estilos del botón y de cada fragmento (`.fragmento`) |
| `script.js` | Lógica de generación y animación de los fragmentos |

## Cómo funciona

1. Al hacer click, se toma el `getBoundingClientRect()` del botón para saber su posición y tamaño exactos.
2. Se genera una cuadrícula de `divs` (`cols` x `rows`), uno por cada "cuadrito", posicionados encima del botón original.
3. Cada fragmento se anima con la Web Animations API (`element.animate()`): cae, rota y se desvanece con valores aleatorios de dirección, distancia y duración, usando un `cubic-bezier` que simula aceleración por gravedad.
4. El botón original se oculta (`opacity: 0`) mientras caen los fragmentos.
5. Al terminar la animación, los fragmentos se eliminan del DOM y el botón reaparece con una transición suave.

## Personalización

En `script.js`:

- `cols` / `rows` — cantidad de fragmentos (más = efecto más granular, pero más costoso).
- `duration` — velocidad de caída de cada fragmento.
- `fallDist` — qué tan lejos caen antes de desaparecer.
- `tiempoTotal` — debe ajustarse siempre junto con `duration`, ya que define cuánto espera el script antes de limpiar los fragmentos y volver a mostrar el botón.

En `style.css`:

- `--purple-1` / `--purple-2` — colores del degradado del botón (los fragmentos heredan el mismo degradado).

## Uso

Abre `index.html` en el navegador, o impórtalo como componente independiente copiando los tres archivos a tu proyecto.
