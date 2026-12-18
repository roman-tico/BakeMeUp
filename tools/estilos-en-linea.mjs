// Copia los estilos de assets/css/ dentro de cada página HTML.
//
// Por qué: con mala conexión el HTML puede llegar sin sus archivos .css y la página
// se ve plana. Con los estilos dentro del HTML, lo que llega siempre se ve con diseño
// y no hay que esperar descargas extra antes de mostrar la página.
//
// Los archivos de assets/css/ siguen siendo la fuente: se editan ahí y luego se corre
//   npm run css
// npm test falla si alguna página quedó con estilos distintos a los archivos.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const RAIZ = fileURLToPath(new URL('..', import.meta.url));
const INICIO = /<!-- ESTILOS: ([^>]*?) \(los genera npm run css[^>]*-->/;
const BLOQUE = /([ \t]*)<!-- ESTILOS: [^>]*-->\n[\s\S]*?<!-- \/ESTILOS -->/;
const FUENTES = ['/assets/fonts/Armany-Regular.woff2', '/assets/fonts/BakeScript.woff2'];

export function compactar(css) {
    return css
        .replace(/\/\*[\s\S]*?\*\//g, '')
        .replace(/url\((['"]?)\.\.\/fonts\//g, 'url($1/assets/fonts/')
        .replace(/\s+/g, ' ')
        .replace(/\s*([{};])\s*/g, '$1')
        .replace(/;}/g, '}')
        .trim();
}

export function bloque(archivos, sangria = '    ') {
    const css = archivos.map(a => compactar(readFileSync(join(RAIZ, a), 'utf8'))).join('\n');
    const precargas = FUENTES.map(f => `${sangria}<link rel="preload" href="${f}" as="font" type="font/woff2" crossorigin>`).join('\n');
    return `${sangria}<!-- ESTILOS: ${archivos.map(a => '/' + a).join(' ')} (los genera npm run css; no editar aquí) -->\n`
        + `${precargas}\n${sangria}<style>\n${css}\n${sangria}</style>\n${sangria}<!-- /ESTILOS -->`;
}

export function archivosDe(html) {
    const m = html.match(INICIO);
    if (m) return m[1].split(' ').map(a => a.replace(/^\//, ''));
    return [...html.matchAll(/<link rel="stylesheet" href="\/?(assets\/css\/[^"]+)">/g)].map(m => m[1]);
}

export function generar(html) {
    const archivos = archivosDe(html);
    if (!archivos.length) throw new Error('la página no tiene estilos');
    if (BLOQUE.test(html)) return html.replace(BLOQUE, (_, s) => bloque(archivos, s));
    // Primera vez: cambia las etiquetas <link> (y su comentario) por el bloque
    const links = /(?:[ \t]*<!-- CSS [^>]*-->\n)?[ \t]*<link rel="stylesheet" href="[^"]+">\n(?:\n?(?:[ \t]*<!-- CSS [^>]*-->\n)?[ \t]*<link rel="stylesheet" href="[^"]+">\n)*/;
    return html.replace(links, bloque(archivos) + '\n');
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
    for (const f of readdirSync(RAIZ).filter(f => f.endsWith('.html'))) {
        const antes = readFileSync(join(RAIZ, f), 'utf8');
        const despues = generar(antes);
        if (despues !== antes) writeFileSync(join(RAIZ, f), despues);
        console.log(`${despues !== antes ? 'actualizada' : 'sin cambios'}: ${f}`);
    }
}
