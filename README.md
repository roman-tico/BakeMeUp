# Bake Me Up 🧁 - Documentación Técnica y Arquitectura

Bienvenido a la documentación oficial y detallada del proyecto **Bake Me Up**. Este repositorio contiene el código fuente de una aplicación web estática, altamente optimizada y sin dependencias externas complejas (sin React, Angular, ni Node.js modules). Está construida puramente con **HTML5, CSS3 y JavaScript Vanilla**.

El objetivo de esta arquitectura es ofrecer un rendimiento altísimo, ser fácilmente indexable por motores de búsqueda (SEO) y mantener una curva de aprendizaje mínima para futuros desarrollos.

---

## 📁 Arquitectura Completa del Repositorio

El proyecto está dividido en **Vistas Principales (HTML)**, **Recursos Estáticos (`assets/`)** y **Pruebas (`tests/`)**.

> Antes de cambiar algo, lee las **Reglas obligatorias** de [`AGENTS.md`](AGENTS.md). Todo cambio debe pasar `npm test`.

A continuación se detalla cada componente y cómo contribuye al ecosistema del sitio web:

### 1. Vistas Principales (Raíz)
Estos son los archivos de entrada o "páginas" a las que acceden los usuarios directamente.
- `index.html`: La página de inicio (Landing Page). Contiene el gancho visual (Hero), un resumen de la esencia de la marca, una cuadrícula con productos destacados y la información de horarios/ubicación.
- `about.html`: Página "Sobre nosotras". Cuenta con un diseño alternado por colores (crema, verde oliva, oscuro) que narra la historia, misión, visión y valores de la marca mediante un diseño tipográfico de columnas.
- `menu.html`: El menú de bebidas con precios, escrito en HTML. El PDF (`assets/documents/menu.pdf`) es solo una descarga adicional.
- `club.html`: Programa de lealtad Bake Me Up Club.
- `custom-cake.html`: Página interactiva y detallada sobre la personalización de pasteles.

### 2. Recursos Estáticos (`/assets`)
Aquí vive toda la capa visual, interactiva y de medios visuales. Todo lo que embellece y da funcionalidad a la página está aquí.

#### `/assets/css/` (Hojas de Estilo Modulares)
El CSS no está en un solo archivo gigante, sino que está modularizado para evitar conflictos y facilitar la lectura:
- **`styles.css`:** Es el "Corazón del Diseño". Aquí se definen:
  - **Variables Globales (`:root`)**: Los colores oficiales de la marca (`--verde-oliva`, `--dorado`, `--cafe-oscuro`, `--crema`, `--blanco`). Si cambias un color aquí, cambiará en todo el sitio de forma automática.
  - **Tipografía Global y Reseteos**: Asegura que la fuente `Armany` se vea igual en todos los navegadores.
  - **Estilos de Componentes Compartidos**: Estilos del menú de navegación, botones globales (`.btn-primary`), títulos de secciones y el diseño del Footer y Header.
- **`home.css`:** Contiene clases estrictamente utilizadas en `index.html` (ej. el Hero principal, la cuadrícula de productos, sección Welcome).
- **`about.css`:** Estilos exclusivos para la narración visual de `about.html` (textos en columnas, tarjetas con sombras dinámicas sobre fondos verdes).
- **`custom-cake.css`:** Reglas CSS dedicadas únicamente al diseño de la página de pasteles personalizados.
- **`menu.css`** y **`club.css`:** Estilos de `menu.html` y `club.html`.

#### `/assets/js/` (Lógica e Interactividad)
- **`main.js`:** El único controlador de JavaScript. Su función es vital y se divide en:
  1. **Interacciones UI:** Activa el menú de hamburguesa en pantallas de celular y marca la página actual en la navegación.
  2. **Animaciones al hacer Scroll (Intersection Observer):** Detecta cuando el usuario baja por la página y hace aparecer suavemente las tarjetas de productos (`.producto-card`) desde abajo.
  3. **Navegación Suave (Smooth Scroll):** Para los anclajes de la página.

#### `/assets/images/` y `/assets/fonts/`
- **`fonts/`:** Tipografías locales (`Armany` y `Bake Script`). Al estar locales en el repositorio, la web no depende de Google Fonts, aumentando la velocidad de carga y privacidad.
- **`images/`:** Fotografías de productos (optimizadas en formato `.webp` para que pesen poco), íconos SVG y logotipos en alta resolución.

### 3. Encabezado y pie de página
El encabezado y el pie son HTML estático repetido en cada página, para que Google y los asistentes de IA los lean sin ejecutar JavaScript. **Al cambiarlos, hay que cambiarlos en todas las páginas.** Las pruebas fallan si alguna queda distinta.

### 4. Pruebas (`/tests`)
`npm test` revisa títulos, descripciones, datos estructurados, enlaces, imágenes, menú, sitemap y que no haya documentos internos. Solo necesita Node 20 o superior, sin instalar nada. También corre en GitHub en cada push y pull request.

---

## 🛠️ Guía de Desarrollo Local

Para ver el sitio igual que en producción, levanta un servidor local ligero:

### Método 1: Python (Para Mac/Linux o Windows con Python instalado)
1. Abre tu terminal (Símbolo del sistema, PowerShell, Terminal de MacOS).
2. Navega con el comando `cd` hasta la carpeta donde descargaste este repositorio.
3. Ejecuta el comando mágico:
   ```bash
   python -m http.server 8080
   ```
4. Abre tu navegador favorito y escribe: `http://localhost:8080`.

### Método 2: VS Code (La forma más visual)
1. Descarga el editor **Visual Studio Code**.
2. Instala la extensión llamada **"Live Server"** (de Ritwick Dey).
3. Abre la carpeta de este proyecto en VS Code.
4. Haz clic derecho sobre el archivo `index.html` y selecciona **"Open with Live Server"**. Se abrirá una ventana automática en tu navegador.

---

## 🚀 Despliegue en Producción

El sitio es estático, lo que significa que el alojamiento puede ser completamente gratuito, extremadamente rápido e inmune a los clásicos ataques de bases de datos.

Recomendamos **GitHub Pages** (es gratis y está integrado):
1. Sube este repositorio a tu cuenta de GitHub.
2. Ve a la pestaña **Settings** (Configuración) de tu repositorio.
3. Selecciona **Pages** en el menú lateral izquierdo.
4. En **Source** o **Branch**, selecciona la rama `main` y guarda.
5. GitHub procesará tu código y en menos de 2 minutos tu página estará viva en Internet en el enlace proporcionado.

---
*Documentación técnica redactada para garantizar la escalabilidad y mantenibilidad de Bake Me Up a futuro.*
