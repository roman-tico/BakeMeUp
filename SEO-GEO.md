# SEO y GEO de Bake Me Up: léeme antes de cambiar algo

Este archivo es la fuente única de verdad sobre cómo mantener visible a Bake Me Up en internet. Aplica a cualquier IA o persona que toque este repositorio.

## Por qué importa

La gente ya no llega a una cafetería solo porque pasa enfrente:

- **SEO** es aparecer en Google y Google Maps cuando alguien busca "cafetería cerca de mí" o "pasteles personalizados en Puebla".
- **GEO** es que ChatGPT, Gemini, Perplexity o Claude mencionen a Bake Me Up, con datos correctos, cuando alguien pregunta "¿dónde comer pastel en Puebla?".

Los dos dependen de lo mismo: información clara, en texto, **actualizada e idéntica en todos lados**. Un precio viejo o un horario distinto entre la página y Google Maps hace que un cliente llegue con el local cerrado, y que los buscadores confíen menos en el negocio.

**Un cambio no está terminado hasta que su SEO y GEO también están al día.**

## Cada vez que cambies algo, actualiza

### Precios o productos

- [ ] Lista visible en `menu.html`
- [ ] JSON-LD de tipo `Menu` en la misma página (mismos nombres, precios y orden)
- [ ] `assets/documents/menu.pdf` (las pruebas no lo revisan: compáralo a mano)
- [ ] `llms.txt`, si cambia el tipo de productos que se ofrecen
- [ ] `lastmod` de `/menu` en `sitemap.xml`
- [ ] Fuera del código: Rappi y el menú del Perfil de Empresa de Google

### Horario, teléfono o dirección

- [ ] Pie de **todas** las páginas
- [ ] JSON-LD `Bakery` en `index.html` (incluye coordenadas y mapa si cambia la dirección)
- [ ] `llms.txt`
- [ ] Los demás lugares donde aparezca el dato: sección "Ven a visitarnos" de `index.html`, preguntas frecuentes de `club.html`, enlaces de WhatsApp y `AGENTS.md`
- [ ] El dato esperado en `tests/site.test.mjs`
- [ ] `lastmod` de todas las páginas en `sitemap.xml`
- [ ] Fuera del código, con **exactamente** los mismos datos: Perfil de Empresa de Google, Bing Places, Apple Business Connect, Instagram y Rappi

### Página nueva

- [ ] `<title>` de hasta 60 caracteres y descripción de hasta 160
- [ ] Canonical y `og:url` con la dirección final, **sin `.html`** (por ejemplo `https://bakemeup.mx/menu`)
- [ ] `og:title`, `og:description` y `og:image` con una foto real
- [ ] Un solo `h1`
- [ ] JSON-LD `BreadcrumbList`
- [ ] Su URL en `sitemap.xml`, con `lastmod`
- [ ] Su enlace en `llms.txt`
- [ ] El mismo encabezado y pie que las demás; si va en la navegación, agregarla en todas
- [ ] Rutas desde la raíz (`/assets/...`, `/menu`) y `npm run css` para que traiga sus estilos dentro

### Fotos nuevas

- [ ] Formato webp, menos de 300 KB y máximo 1600 px de ancho
- [ ] `alt` en español que describa lo que se ve ("Pastel de vainilla con flores rosas"), no "imagen1". Si es solo decorativa, `alt=""`
- [ ] `width` y `height`
- [ ] Fuera de la primera pantalla, `loading="lazy"` y `decoding="async"`

### Promociones y productos de temporada

- [ ] Texto visible en el HTML: qué es, precio y fechas. No basta con una imagen o un PDF
- [ ] Quitarlos cuando terminen
- [ ] `lastmod` de la página en `sitemap.xml`

## Reglas

1. **Nada importante solo en imágenes, PDF o JavaScript.** Muchos asistentes de IA solo leen el HTML.
2. **Escribe respuestas a preguntas concretas:** cuánto cuesta, de qué tamaño es, a qué hora abren, dónde están, cómo se pide. "Latte chico $72" sirve más que "deliciosos cafés".
3. **Nombre, dirección y teléfono siempre iguales:** Bake Me Up · Blvd. Municipio Libre 1972, Ex Hacienda Mayorazgo, 72480 Puebla, Puebla · +52 1 221 362 6142.
4. **No inventes datos.** Si falta un precio, un horario o un sabor, pregúntale a la dirección.
5. **Actualiza `lastmod`** en `sitemap.xml` con la fecha del día en cada página que cambies.
6. **Corre `npm test`** antes de cada commit. Si falla, corrige el sitio.
7. **Avisa lo que falta fuera del código.** Una IA no puede dar por hecho que Google, Rappi o Instagram ya se actualizaron: debe decirle a la persona qué cambiar y dónde.

## Cómo comprobar

**Antes de publicar:** `npm test`. Revisa las etiquetas, los enlaces, el menú contra sus datos estructurados, las fechas del sitemap y los datos de `llms.txt`. Necesita `git` en la terminal para revisar las fechas; si no lo encuentra, omite esa prueba.

**Después de publicar:**

- **Prueba de resultados enriquecidos de Google** (https://search.google.com/test/rich-results): pega la URL y confirma que no haya errores.
- **Google Search Console:** revisa que las páginas estén indexadas y, si el cambio es importante, usa "Solicitar indexación".
- **Pregúntales a ChatGPT, Gemini y Perplexity:** "¿Qué es Bake Me Up en Puebla?", "¿A qué hora abre?", "¿Cuánto cuesta un latte?". Pueden tardar semanas en reflejar un cambio. Si responden algo equivocado, busca qué sitio tiene el dato viejo.
- **Google Maps:** busca "Bake Me Up Puebla" y compara horario y teléfono con el pie de la página.
