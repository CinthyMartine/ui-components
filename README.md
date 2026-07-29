# ui-components

Colección de componentes de interfaz interactivos (botones, navbars, tarjetas, etc.) construidos en HTML, CSS y JavaScript vanilla, organizados por categoría.

Cada componente es **autocontenido**: vive en su propia carpeta con sus tres archivos (`index.html`, `style.css`, `script.js`) y se puede abrir de forma independiente sin depender de nada externo.

## Estructura

```
ui-components/
  buttons/
    disintegrate-button/
      index.html
      style.css
      script.js
      README.md
    tilt-button/
      index.html
      style.css
      script.js
      README.md
  navbars/
    (próximamente)
  cards/
    (próximamente)
  README.md
```

## Cómo usar un componente

1. Entra a la carpeta del componente que te interese.
2. Abre `index.html` directamente en el navegador (doble click, o extensión "Live Server" en VS Code).
3. Revisa el `README.md` de esa carpeta para ver el detalle de cómo funciona y qué se puede personalizar.

## Componentes disponibles

### Buttons

| Componente | Descripción |
|---|---|
| [`disintegrate-button`](./buttons/disintegrate-button) | Botón que se desintegra en cuadritos que caen al hacer click |
| [`tilt-button`](./buttons/tilt-button) | Botón con efecto de inclinación 3D que sigue el cursor |

## Stack

- HTML5
- CSS3 (variables, animaciones, `transform-style: preserve-3d`)
- JavaScript vanilla (sin frameworks ni dependencias)

## Roadmap

- [ ] Agregar categoría `navbars/`
- [ ] Agregar categoría `cards/`
- [ ] Agregar más variantes de botones (ripple, glitch, confetti, etc.)
