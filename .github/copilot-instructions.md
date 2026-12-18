# Bake Me Up: instrucciones para IA

**Antes de cualquier cambio lee `SEO-GEO.md`** y después `AGENTS.md`, los dos en la raíz del repositorio.

Mantener al día el SEO (Google y Google Maps) y el GEO (ChatGPT, Gemini, Perplexity y otros asistentes) es parte de cada cambio. Un cambio no está terminado hasta completar su lista en `SEO-GEO.md`.

Reglas clave:

1. Corre `npm test` antes de cada commit. Si falla, corrige el sitio.
2. Precios: actualiza la lista visible de `menu.html`, su JSON-LD `Menu` y `assets/documents/menu.pdf`.
3. Horario, teléfono y dirección: deben ser idénticos en el pie de todas las páginas, el JSON-LD `Bakery` de `index.html` y `llms.txt`.
4. El encabezado y el pie son HTML estático repetido: cámbialos en todas las páginas.
5. Nada importante solo en imágenes, PDF o JavaScript.
6. Actualiza `lastmod` en `sitemap.xml` de cada página que cambies.
7. Página nueva: título, descripción, canonical sin `.html`, Open Graph, un solo `h1`, `BreadcrumbList`, `sitemap.xml` y `llms.txt`.
8. Imágenes: webp, menos de 300 KB, con `alt` en español, `width` y `height`.
9. No inventes datos del negocio: pregunta.
10. El repositorio es público: nunca guardes documentos internos ni datos personales.
11. Estilos: edita `assets/css/` y corre `npm run css`, que los copia dentro de cada página. No edites el bloque `<!-- ESTILOS -->` a mano.
12. Rutas siempre desde la raíz: `/assets/...`, `/menu`. Nunca relativas.
13. Servidor local: `npm start` (no `python -m http.server`).
14. Dile a la persona qué falta actualizar fuera del código (Google, Bing, Apple, Instagram, Rappi).
