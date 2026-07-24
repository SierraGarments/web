# Sierra Garments Web

Base editable en HTML, CSS y JavaScript.

## Abrir
1. Abre la carpeta en Visual Studio Code.
2. Ejecuta `index.html` con Live Server.

## Cambiar WhatsApp
En `app.js`, reemplaza `5216560000000` por el número de Sierra Garments.

## Funciones
- Catálogo con cuatro prendas reales del proyecto.
- Inventario local usando `localStorage`.
- Editor de frente y espalda independientes.
- Carga por clic o arrastrar y soltar.
- Controles de tamaño, posición y rotación.
- Cálculo de precio por prenda, acabado y número de lados impresos.
- Logo optimizado en `assets/logo-sierra-hq.png`.


## Cambios de esta versión

- El editor usa playeras y polos con apariencia realista para frente y espalda.
- El botón **Espalda** gira la prenda y conserva un diseño independiente.
- El logo nuevo está en `assets/logo-sierra-final.png`; el movimiento del logo se mantiene en la portada.
- Las notas técnicas fueron retiradas de la página pública.

## Agregar o editar prendas del inventario

Abre `app.js` y busca el bloque muy visible:

```js
// ZONA DE INVENTARIO — AGREGA TUS PRENDAS AQUÍ
const seedProducts = [ ... ];
```

Guarda la imagen de la prenda dentro de `assets/` y agrega una línea como esta:

```js
{name:'Nombre', price:399, category:'Oversize', image:'assets/imagen.png'},
```

Para ver los cambios de inventario después de haber abierto una versión anterior, borra el almacenamiento local del sitio en el navegador o cambia la clave `sg-products-v3` en `app.js`.

## Editor de prendas

Los modelos del editor están en `assets/editor-*.webp`. Cada modelo tiene variantes de color ya generadas para que el editor funcione también al abrir `index.html` directamente, sin servidor.

Para agregar otro color:
1. Crea una variante para `round`, `oversize` y `polo` con el nombre `editor-TIPO-HEX.webp`.
2. Agrega el botón correspondiente en el bloque `garmentColors` de `index.html`.

La zona de inventario sigue remarcada al inicio de `app.js` bajo:
`ZONA DE INVENTARIO — AGREGA TUS PRENDAS AQUÍ`.

## Ajuste V6 del editor

- Las variantes de color de **oversize** y **polo** fueron prerenderizadas conservando textura, costuras, sombras y pliegues. Ya no dependen de una capa de color plana.
- Los cuadros de selección de prenda muestran siluetas SVG dibujadas para cuello redondo, oversize y polo.
- Los colores están definidos en `index.html`, dentro del bloque `#garmentColors`.
- Las variantes se guardan en `assets/` con el formato `editor-[modelo]-[hex].webp`.
