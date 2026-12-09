# Swanette Beauty

Página web del catálogo de maquillaje **Swanette Beauty** (Colección Esencial Rosada). Sitio estático: HTML, CSS y JavaScript sin dependencias ni proceso de compilación.

## Qué incluye

- Telón de satén que se abre al entrar y medallón del logo con collar de perlas giratorio.
- Los cuatro productos con foto ampliable, tono o presentación, descripción y precio.
- «Mi pedido»: se agregan productos, se ajustan cantidades y se envía el pedido ya escrito por WhatsApp.
- Animaciones al hacer scroll, inclinación 3D de las fotos, estela de brillos del cursor y cinta en movimiento.
- Diseño adaptable a celular y respeto por la preferencia de «reducir movimiento».

## Estructura

```
index.html          Contenido de la página
css/styles.css      Estilos y animaciones
js/main.js          Pedido, WhatsApp y efectos
assets/img/         Logo y fotos de producto
```

## Cómo editar

- **Agregar o cambiar un producto:** en `index.html`, duplica un bloque `<article class="product">` y cambia `data-id` (único), `data-name`, `data-stock` (unidades disponibles), `data-price` (sin puntos, por ejemplo `28000`), la foto, los textos y el precio visible.
- **Actualizar las unidades disponibles:** cambia el número de `data-stock` del producto en `index.html`. Con `0` aparece como «Agotado» y no se puede agregar al pedido; nadie puede pedir más unidades de las disponibles.
- **Cambiar el WhatsApp:** edita `WHATSAPP` en `js/main.js` y los enlaces `wa.me` de `index.html`.
- **Colores y fuentes:** variables al inicio de `css/styles.css`.

## Publicar con GitHub Pages

Dominio propio: **swanettebeauty.store** (definido en el archivo `CNAME`; no lo borres).

En el repositorio: **Settings → Pages → Build and deployment → Deploy from a branch**, rama `main`, carpeta `/ (root)`.
