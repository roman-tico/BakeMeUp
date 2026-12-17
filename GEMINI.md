# Directrices Operativas: Bake Me Up (BMU) 🧁

> ⚠️ **Antes de cualquier cambio lee [SEO-GEO.md](SEO-GEO.md).** Mantener al día el SEO (Google y Google Maps) y el GEO (ChatGPT, Gemini, Perplexity y otros asistentes) es parte de cada cambio, no un extra. Un cambio de precio, horario, foto o página no está terminado hasta completar su lista en ese archivo.

> **Este repositorio es público y se publica tal cual en https://bakemeup.mx.** Nada de lo que se guarde aquí es privado.

---

## 🎯 Identidad y rol del asistente

En este proyecto (**Bake Me Up**) operamos como miembros del equipo interno de Bake Me Up. **MexaDev** es una consultoría externa, con funciones de trabajo completamente distintas: no mezclar archivos ni información.

---

## 🔒 Documentos internos: fuera de este repositorio

Los documentos internos (personal, contratos, cartas, recibos, datos fiscales, propuestas económicas y los scripts que los generan) **nunca** se guardan aquí. Viven en:

* **Carpeta local:** `C:\Users\Carlos Ruiz\Documents\BakeMeUp-documentos-internos\`
  * `docs\` y `scripts\`: lo que antes estaba en este repositorio.
  * `AGENTS-original-con-datos-internos.md`: datos fiscales, de colaboradores y rutas de Google Drive que antes estaban en este archivo. Consultarlo ahí cuando se trabaje en un documento interno.
* **Google Drive:** carpeta `BAKE ME UP ADMINISTRACION` (la ruta completa está en el archivo anterior).

**Regla de guardado de documentos oficiales:** al generar o actualizar un documento corporativo, carta o formato laboral, guardar copias en la carpeta de Google Drive que corresponda y en `C:\Users\Carlos Ruiz\Documents\BakeMeUp-documentos-internos\docs\`. **Jamás en este repositorio.**

---

## 🏛️ Datos públicos del negocio

* **Marca comercial:** Bake Me Up
* **Giro:** Repostería fina artesanal y café de especialidad
* **Dirección pública:** Blvd. Municipio Libre 1972, Ex Hacienda Mayorazgo, C.P. 72480, Puebla, Puebla
* **Teléfono / WhatsApp:** +52 1 221 362 6142
* **Sitio web oficial:** `bakemeup.mx`

---

## 🌐 Infraestructura web y entorno de desarrollo local

* **Dominio en producción:** `https://bakemeup.mx`
* **Repositorio:** `https://github.com/roman-tico/BakeMeUp.git`
* **Hosting y DNS:** Cloudflare, que publica la rama `main` en cada push. Sirve las páginas sin `.html` (`/menu.html` redirige a `/menu`)
* **Arquitectura:** HTML5, CSS3 modular (`assets/css/`) y JavaScript sin dependencias (`assets/js/`).
* **Servidor local:** `python -m http.server 8080 --bind 127.0.0.1` y abrir `http://localhost:8080/`

---

## ✅ Reglas obligatorias

Aplican a cualquier persona o IA que cambie este sitio. La lista de qué actualizar con cada tipo de cambio está en [SEO-GEO.md](SEO-GEO.md).

1. **Todo cambio debe pasar `npm test` antes de hacer commit o push.** Solo necesita Node 20 o superior; no hay que instalar nada. Si una prueba falla, se corrige el sitio. Una prueba solo se cambia cuando cambió a propósito lo que comprueba (por ejemplo, el horario), y en el mismo commit.
2. **Nunca poner documentos internos, de personal o con datos personales en este repositorio.** Se publica en internet.
3. **El menú vive como HTML en `menu.html`.** El PDF (`assets/documents/menu.pdf`) es solo una descarga adicional. Cuando cambie un precio hay que actualizar tres lugares: la lista visible, el JSON-LD de tipo `Menu` de la misma página y el PDF. Las pruebas comparan los dos primeros; el PDF hay que revisarlo a mano.
4. **El encabezado y el pie son HTML estático repetido en cada página.** Al cambiarlos, cambiarlos en todas. Las pruebas exigen que sean idénticos. No volver a cargarlos con JavaScript.
5. **Horario, teléfono y dirección deben coincidir** en el pie, el JSON-LD `Bakery` de `index.html`, `llms.txt` y el Perfil de Empresa de Google.
6. **No inventar datos del negocio** (precios, horarios, entregas, sabores). Si falta un dato, se pregunta.
7. **Página nueva:** un solo `h1`, título de hasta 60 caracteres, descripción de hasta 160, canonical, Open Graph, JSON-LD y su URL en `sitemap.xml`.
8. **Imágenes:** formato webp, máximo 1600 px de ancho y 300 KB, con `alt`, `width` y `height`.
9. **`AGENTS.md`, `GEMINI.md` y `CLAUDE.md` tienen el mismo contenido.** Al editar uno, copiarlo a los otros dos. `.cursorrules` y `.github/copilot-instructions.md` son un resumen, también iguales entre sí.

---

## 🔎 Optimizaciones SEO/GEO aplicadas

SEO es aparecer en Google; GEO es que asistentes como ChatGPT, Gemini o Claude entiendan y recomienden el negocio. No deshacer lo siguiente:

| Qué se hizo | Por qué |
| --- | --- |
| Menú en HTML en lugar de un PDF incrustado, sin redirección automática en celular | Google y los asistentes leen productos y precios directamente, y en celular ya no hay que abrir un PDF |
| Encabezado y pie estáticos | Muchos asistentes no ejecutan JavaScript: antes no veían la navegación, el teléfono ni el horario |
| Nombre, dirección y teléfono como texto en el pie de todas las páginas | Es la señal básica para búsquedas locales |
| JSON-LD `Bakery` con teléfono, horario, coordenadas, mapa, menú y perfiles | Le dice a los buscadores exactamente qué es el negocio y dónde está |
| JSON-LD `WebSite`, `Menu` y `BreadcrumbList` | Conecta el sitio, el menú con precios y la ubicación de cada página |
| `h1`, título y texto de inicio con "Puebla" y "Ex Hacienda Mayorazgo" | Son las palabras que usa quien busca cerca |
| Canonical en cada página, sin `.html` | Evita versiones duplicadas y apunta a la dirección final, no a una redirección |
| Open Graph y Twitter Card con fotos reales (`assets/images/og/`) | El enlace se ve bien al compartirlo en WhatsApp y redes |
| Sin `meta keywords` | Google la ignora |
| `llms.txt` | Resumen corto del negocio para asistentes de IA |
| `_config.yml` | Excluye los archivos de trabajo, pero solo en GitHub Pages. El sitio está en Cloudflare, que lo ignora: **esos archivos sí son públicos** |
| Imágenes comprimidas y con medidas | Carga más rápida y sin saltos de contenido |

---

## 📌 Pendiente (fuera del código)

- [ ] Perfil de Empresa de Google: completar y mantener al día horario, fotos, menú y categoría.
- [ ] Bing Places y Apple Business Connect.
- [ ] Google Search Console y Bing Webmaster Tools: dar de alta el sitio y enviar `sitemap.xml`.
- [ ] Pedir reseñas a clientes y responderlas.
- [ ] Mismo nombre, dirección y teléfono en Rappi e Instagram.
- [ ] Confirmar si abren los domingos (el sitio no lo menciona).
- [ ] Pasteles personalizados: agregar tamaños, sabores, precio desde y días de anticipación, más preguntas frecuentes, cuando la dirección dé los datos.
