# Sitio web AVOPAK

Sitio estático (sin build). Netlify publica la rama `main` en el dominio; cada rama o pull request genera un link de vista previa para aprobar.

- `index.html`: páginas, textos en español, inglés y chino (objeto `I18N`) y lógica.
- `image-slots.json`: fotos de los espacios de imagen.
- `assets/`: imágenes e íconos. `vendor/`: React 18.3.1 local.

Flujo: cambio en una rama → link de vista previa → aprobación (María José y Cata) → merge a `main` → publicado.
