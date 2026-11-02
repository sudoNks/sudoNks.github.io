# .nks

Página del canal: enlaces, videos, tips y descargas en un solo lugar. Se publica con GitHub Pages en https://sudonks.github.io/.

## Probarla

```
python -m http.server 8000
```

y abrir http://localhost:8000.

## Agregar contenido

- **Video nuevo:** copiar una tarjeta de la sección `#videos` en `index.html` y cambiar el enlace, la miniatura y el título. Las miniaturas de YouTube salen de `https://i.ytimg.com/vi/<id>/hqdefault.jpg`.
- **Novedad:** agregar un `<li>` arriba de la lista de `#novedades`.
- **Tip nuevo:** copiar `tips/bitrate.html`, cambiar el texto y las imágenes (`img/tips/`) y agregar su tarjeta en `#tips`.
- **Descarga nueva:** copiar un enlace de `#descargas`.

Bootstrap 5.3 y Bootstrap Icons van en `vendor/` con sus licencias (MIT).
