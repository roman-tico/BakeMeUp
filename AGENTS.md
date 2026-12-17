# Directrices Operativas: Bake Me Up (BMU) 🧁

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
* **Hosting y DNS:** GitHub Pages (rama `main`) con DNS en Cloudflare
* **Arquitectura:** HTML5, CSS3 modular (`assets/css/`) y JavaScript sin dependencias (`assets/js/`).
* **Servidor local:** `python -m http.server 8080 --bind 127.0.0.1` y abrir `http://localhost:8080/`
