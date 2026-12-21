# .nks

Página del canal: enlaces, videos, tips y descargas en un solo lugar. Se publica con GitHub Pages en https://sudonks.github.io/.

## Probarla

```
python -m http.server 8000
```

y abrir http://localhost:8000.

## Agregar contenido

- **Video principal:** en `#videos` de `index.html`, cambiar el enlace, la portada (`img/videos/`), los botones y los minutos de la lista.
- **Otro video:** copiar una tarjeta de «Más videos» y cambiar el enlace, la miniatura, la etiqueta y el título. Las miniaturas salen de `https://i.ytimg.com/vi/<id>/hq720.jpg`.
- **Novedad:** copiar un `<li>` arriba de la lista de `#novedades` y pasar el más viejo a «Anteriores».
- **Tip nuevo:** copiar `tips/bitrate.html`, cambiar el texto y las imágenes (`img/tips/`) y agregar su tarjeta en `#tips`.
- **Descarga nueva:** copiar un enlace de `#descargas`.

## Colores

Todos están al inicio de `css/estilos.css`: un bloque para el modo claro y otro para el oscuro. El rojo (`--rojo`) se usa solo en los botones importantes. `js/tema.js` elige el modo del sistema y recuerda el que se elija con el botón.

El dibujo de la portada y las flores son SVG dentro del HTML y toman sus colores de ahí mismo.

Bootstrap 5.3 y Bootstrap Icons van en `vendor/` con sus licencias (MIT).
