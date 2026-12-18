// Pruebas del sitio. Se corren con: npm test  (solo Node, sin dependencias)
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, dirname, extname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { generar as generarEstilos } from '../tools/estilos-en-linea.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const BASE = 'https://bakemeup.mx/';
const leer = ruta => readFileSync(join(ROOT, ruta), 'utf8').replace(/\r\n/g, '\n');

const todasLasHtml = readdirSync(ROOT).filter(f => f.endsWith('.html'));
// 404.html no es una página del sitio: no va en sitemap ni lleva canonical
const paginas = todasLasHtml.filter(f => f !== '404.html');

// ---------- utilidades de HTML ----------
const sinComentarios = html => html.replace(/<!--[\s\S]*?-->/g, '');
const sinScripts = html => sinComentarios(html)
    .replace(/<script\b[\s\S]*?<\/script>/gi, '')
    .replace(/<style\b[\s\S]*?<\/style>/gi, '');
const decodificar = s => s
    .replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const texto = html => decodificar(sinScripts(html).replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();

function atributos(etiqueta) {
    const attrs = {};
    for (const m of etiqueta.matchAll(/([\w:@-]+)\s*=\s*("([^"]*)"|'([^']*)')/g)) {
        attrs[m[1].toLowerCase()] = decodificar(m[3] ?? m[4]);
    }
    return attrs;
}
const etiquetas = (html, nombre) =>
    [...sinComentarios(html).matchAll(new RegExp(`<${nombre}\\b[^>]*>`, 'gi'))].map(m => m[0]);
const meta = (html, clave) => etiquetas(html, 'meta').map(atributos)
    .find(a => a.name === clave || a.property === clave)?.content;
const jsonld = html =>
    [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)].map(m => m[1]);
const bloque = (html, nombre, clase) =>
    sinScripts(html).match(new RegExp(`<${nombre} class="${clase}">[\\s\\S]*?</${nombre}>`))?.[0];

// El hosting redirige /menu.html a /menu: la dirección oficial va sin .html
const urlDePagina = f => (f === 'index.html' ? BASE : BASE + f.replace(/\.html$/, ''));

function archivos(dir = ROOT) {
    return readdirSync(dir, { withFileTypes: true }).flatMap(e => {
        if (['.git', 'node_modules'].includes(e.name)) return [];
        const ruta = join(dir, e.name);
        return e.isDirectory() ? archivos(ruta) : [relative(ROOT, ruta).replaceAll('\\', '/')];
    });
}

test('existen las páginas principales', () => {
    for (const f of ['index.html', 'menu.html', 'custom-cake.html', 'club.html', 'about.html']) {
        assert.ok(paginas.includes(f), `falta ${f}`);
    }
});

for (const pagina of paginas) {
    describe(pagina, () => {
        const html = leer(pagina);

        test('idioma, h1, título y descripción', () => {
            assert.equal(atributos(etiquetas(html, 'html')[0]).lang, 'es');
            assert.equal(etiquetas(html, 'h1').length, 1, 'debe haber exactamente un h1');

            const titulo = decodificar(html.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? '').trim();
            assert.ok(titulo.length > 0 && titulo.length <= 60, `título de ${titulo.length} caracteres (1 a 60)`);

            const desc = meta(html, 'description') ?? '';
            assert.ok(desc.length > 0 && desc.length <= 160, `descripción de ${desc.length} caracteres (1 a 160)`);
        });

        test('canonical y Open Graph', () => {
            const canonicals = etiquetas(html, 'link').map(atributos).filter(a => a.rel === 'canonical');
            assert.equal(canonicals.length, 1, 'debe haber un solo canonical');
            assert.equal(canonicals[0].href, urlDePagina(pagina));
            assert.equal(meta(html, 'og:url'), urlDePagina(pagina));
            for (const clave of ['og:title', 'og:description', 'og:image']) {
                assert.ok(meta(html, clave), `falta ${clave}`);
            }
            const imagen = meta(html, 'og:image');
            assert.ok(imagen.startsWith(BASE), 'og:image debe ser una URL absoluta del sitio');
            assert.ok(existsSync(join(ROOT, decodeURI(imagen.slice(BASE.length)))), `no existe ${imagen}`);
        });

        test('los datos estructurados son JSON válido', () => {
            const bloques = jsonld(html);
            assert.ok(bloques.length > 0, 'falta JSON-LD');
            for (const b of bloques) assert.doesNotThrow(() => JSON.parse(b), 'JSON-LD inválido');
        });

        test('encabezado y pie están en el HTML, no los inyecta JavaScript', () => {
            const header = bloque(html, 'header', 'header');
            const footer = bloque(html, 'footer', 'footer');
            assert.ok(header, 'falta <header class="header">');
            assert.ok(footer, 'falta <footer class="footer">');
            for (const destino of ['/', '/menu', '/custom-cake', '/club', '/about']) {
                assert.ok(header.includes(`href="${destino}"`), `la navegación no enlaza a ${destino}`);
            }
            const pie = texto(footer);
            for (const dato of ['+52 1 221 362 6142', 'Lunes a Viernes', '09:00 - 21:00', 'Sábados', '9:00 - 19:00']) {
                assert.ok(pie.includes(dato), `el pie no muestra "${dato}"`);
            }
            assert.equal(header, bloque(leer('index.html'), 'header', 'header'), 'encabezado distinto al de index.html');
            assert.equal(footer, bloque(leer('index.html'), 'footer', 'footer'), 'pie distinto al de index.html');
        });

    });
}

for (const pagina of todasLasHtml) {
    describe(`${pagina}: rutas e imágenes`, () => {
        const html = leer(pagina);

        test('todas las imágenes tienen alt', () => {
            for (const img of etiquetas(html, 'img')) assert.match(img, /\salt="/, `sin alt: ${img}`);
        });

        test('las rutas locales empiezan con / (si no, en direcciones como /menu/ la página se ve sin estilos)', () => {
            for (const etiqueta of etiquetas(html, '[a-z][a-z0-9]*')) {
                const a = atributos(etiqueta);
                for (const ref of [a.href, a.src]) {
                    if (!ref || /^([a-z][a-z0-9+.-]*:|\/\/|\/|#)/i.test(ref)) continue;
                    assert.fail(`ruta relativa "${ref}": escríbela como "/${ref}"`);
                }
            }
        });

        test('los enlaces y archivos locales existen', () => {
            for (const etiqueta of etiquetas(html, '[a-z][a-z0-9]*')) {
                const a = atributos(etiqueta);
                for (const ref of [a.href, a.src]) {
                    if (!ref || /^([a-z][a-z0-9+.-]*:|\/\/)/i.test(ref)) continue;
                    const [ruta, ancla] = ref.split('#');
                    let archivo = decodeURIComponent(ruta.split('?')[0]).replace(/^\//, '') || (ruta ? 'index.html' : pagina);
                    // El hosting sirve /menu desde menu.html
                    if (!existsSync(join(ROOT, archivo)) && existsSync(join(ROOT, archivo + '.html'))) archivo += '.html';
                    assert.ok(existsSync(join(ROOT, archivo)), `no existe ${ref}`);
                    if (ancla && archivo.endsWith('.html')) {
                        assert.ok(leer(archivo).includes(`id="${ancla}"`), `no existe el ancla ${ref}`);
                    }
                }
            }
        });
    });
}

test('cada página trae sus estilos dentro y al día con assets/css', () => {
    for (const f of todasLasHtml) {
        const html = leer(f);
        assert.match(html, /<!-- ESTILOS: [^>]*-->\s*(<link rel="preload"[^>]*>\s*)*<style>[\s\S]{2000,}?<\/style>\s*<!-- \/ESTILOS -->/,
            `${f} no tiene el bloque de estilos: corre npm run css`);
        assert.doesNotMatch(html, /<link rel="stylesheet" href="\/?assets\//, `${f} carga estilos como archivo aparte: corre npm run css`);
        assert.equal(html, generarEstilos(html), `${f} tiene estilos viejos: editaste assets/css? corre npm run css`);
    }
});

test('404.html: existe, no se indexa y tiene el mismo encabezado y pie', () => {
    assert.ok(existsSync(join(ROOT, '404.html')), 'falta 404.html: sin ella Cloudflare responde con el inicio');
    const html = leer('404.html');
    assert.equal(meta(html, 'robots'), 'noindex');
    assert.equal(etiquetas(html, 'h1').length, 1);
    assert.equal(bloque(html, 'header', 'header'), bloque(leer('index.html'), 'header', 'header'));
    assert.equal(bloque(html, 'footer', 'footer'), bloque(leer('index.html'), 'footer', 'footer'));
    assert.ok(!leer('sitemap.xml').includes('404'), '404 no debe ir en el sitemap');
});

test('sitemap.xml y las páginas coinciden', () => {
    const urls = [...leer('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1].trim());
    for (const p of paginas) assert.ok(urls.includes(urlDePagina(p)), `${p} no está en sitemap.xml`);
    const validas = paginas.map(urlDePagina);
    for (const u of urls) assert.ok(validas.includes(u), `el sitemap apunta a algo que no existe: ${u}`);
});

test('no hay documentos internos en el repositorio', () => {
    for (const carpeta of ['docs', 'scripts']) {
        assert.ok(!existsSync(join(ROOT, carpeta)), `la carpeta ${carpeta}/ no debe existir: el repositorio es público`);
    }
    const prohibidos = archivos().filter(f => ['.docx', '.xlsx', '.py'].includes(extname(f).toLowerCase()));
    assert.deepEqual(prohibidos, [], 'archivos internos encontrados');
});

test('no hay CURP ni RFC en los archivos de texto', () => {
    const datoPersonal = /\b[A-Z]{4}\d{6}[HM][A-Z]{5}[A-Z0-9]\d\b|\b[A-ZÑ&]{3,4}\d{6}[A-Z0-9]{3}\b/;
    const conTexto = archivos().filter(f => ['.html', '.md', '.txt', '.json', '.js', '.css', '.xml', '.yml'].includes(extname(f)));
    for (const f of conTexto) assert.doesNotMatch(leer(f), datoPersonal, `dato personal en ${f}`);
});

test('las instrucciones para IAs son iguales en los tres archivos', () => {
    assert.equal(leer('GEMINI.md'), leer('AGENTS.md'), 'GEMINI.md y AGENTS.md difieren');
    assert.equal(leer('CLAUDE.md'), leer('AGENTS.md'), 'CLAUDE.md y AGENTS.md difieren');
});

test('todas las instrucciones para IAs mandan a leer SEO-GEO.md', () => {
    assert.ok(existsSync(join(ROOT, 'SEO-GEO.md')), 'falta SEO-GEO.md');
    for (const f of ['AGENTS.md', '.cursorrules', '.github/copilot-instructions.md']) {
        assert.ok(leer(f).slice(0, 600).includes('SEO-GEO.md'), `${f} debe mencionar SEO-GEO.md al inicio`);
    }
    assert.equal(leer('.github/copilot-instructions.md'), leer('.cursorrules'), 'el resumen para Copilot y Cursor difiere');
});

test('llms.txt tiene el teléfono, el horario y todas las páginas', () => {
    const llms = leer('llms.txt');
    const pie = texto(bloque(leer('index.html'), 'footer', 'footer'));
    const telefono = pie.match(/\+52[\d ]+\d/)?.[0];
    assert.ok(telefono && llms.includes(telefono), `llms.txt no tiene el teléfono del pie (${telefono})`);
    const horas = [...pie.matchAll(/(\d{1,2}:\d{2}) - (\d{1,2}:\d{2})/g)].map(m => `de ${m[1].padStart(5, '0')} a ${m[2].padStart(5, '0')}`);
    assert.ok(horas.length > 0, 'no se encontró el horario en el pie');
    for (const h of horas) assert.ok(llms.includes(h), `llms.txt no tiene el horario del pie: "${h}"`);
    for (const p of paginas.filter(p => p !== 'index.html')) {
        assert.ok(llms.includes(`(${urlDePagina(p)})`), `llms.txt no enlaza a ${p}`);
    }
});

test('lastmod de sitemap.xml está al día con los cambios de cada página', t => {
    const git = (...args) => execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    try {
        if (git('rev-parse', '--is-shallow-repository') === 'true') return t.skip('historial de git incompleto');
    } catch {
        return t.skip('git no está disponible');
    }
    const fechas = xml => Object.fromEntries([...xml.matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)].map(m => [m[1], m[2]]));
    const fechasEn = ref => {
        try { return fechas(git('show', `${ref}:sitemap.xml`)); } catch { return {}; }
    };
    const actual = fechas(leer('sitemap.xml'));
    const d = new Date();
    const hoy = [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-');

    for (const p of paginas) {
        const url = urlDePagina(p);
        assert.match(actual[url] ?? '', /^\d{4}-\d{2}-\d{2}$/, `${p} no tiene lastmod en sitemap.xml`);
        // Vale si la fecha alcanza a la del cambio, o si el mismo cambio ya la movió
        // (así no falla al fusionar un PR días después).
        if (git('status', '--porcelain', '--', p)) {
            assert.ok(actual[url] >= hoy || actual[url] !== fechasEn('HEAD')[url],
                `${p} tiene cambios: pon su lastmod en ${hoy}`);
            continue;
        }
        const [commit, fecha] = git('log', '-1', '--format=%H %as', '--', p).split(' ');
        assert.ok(actual[url] >= fecha || fechasEn(commit)[url] !== fechasEn(`${commit}^`)[url],
            `${p} cambió el ${fecha} y su lastmod es ${actual[url]}`);
    }
});

describe('menú', () => {
    const html = leer('menu.html');
    const visible = texto(html);
    const menu = jsonld(html).map(b => JSON.parse(b)).find(d => d['@type'] === 'Menu');
    const productos = s => [...(s.hasMenuItem ?? []), ...(s.hasMenuSection ?? []).flatMap(productos)];

    test('está escrito como texto en el HTML', () => {
        const filas = sinScripts(html).match(/<li class="menu-item">[\s\S]*?<\/li>/g) ?? [];
        assert.ok(filas.length >= 10, `solo hay ${filas.length} productos en el HTML`);
        for (const fila of filas) assert.match(texto(fila), /\$\d+/, `producto sin precio: ${texto(fila)}`);
        assert.doesNotMatch(html, /<(iframe|embed|object)\b/i, 'el menú no debe ser un PDF incrustado');
        assert.ok(html.includes('assets/documents/menu.pdf'), 'falta el enlace para descargar el PDF');
    });

    test('los datos estructurados coinciden con el menú visible, en el mismo orden', () => {
        assert.ok(menu, 'falta el JSON-LD de tipo Menu');
        const enDatos = productos(menu).map(p => [p.name, ...p.offers.map(o => {
            assert.equal(o.priceCurrency, 'MXN', `moneda incorrecta en ${p.name}`);
            return o.price;
        })].join(' | '));
        const enHtml = sinScripts(html).match(/<li class="menu-item">[\s\S]*?<\/li>/g).map(fila => [
            decodificar(fila.match(/class="menu-nombre">([^<]+)</)[1]),
            ...[...fila.matchAll(/\$(\d+(?:\.\d+)?)/g)].map(m => m[1])
        ].join(' | '));
        assert.deepEqual(enDatos, enHtml);
        assert.ok(visible.includes(productos(menu)[0].name));
    });
});

test('negocio: teléfono y horario coinciden con el pie', () => {
    const negocio = jsonld(leer('index.html')).map(b => JSON.parse(b)).find(d => d['@type'] === 'Bakery');
    assert.ok(negocio, 'falta el JSON-LD de tipo Bakery');
    assert.equal(negocio.telephone, '+522213626142');
    const horario = {};
    for (const h of negocio.openingHoursSpecification) {
        for (const dia of [h.dayOfWeek].flat()) horario[dia] = `${h.opens}-${h.closes}`;
    }
    assert.deepEqual(horario, {
        Monday: '09:00-21:00', Tuesday: '09:00-21:00', Wednesday: '09:00-21:00',
        Thursday: '09:00-21:00', Friday: '09:00-21:00', Saturday: '09:00-19:00'
    });
});

test('ninguna imagen usada en las páginas pesa más de 300 KB', () => {
    for (const p of paginas) {
        for (const img of etiquetas(leer(p), 'img')) {
            const src = atributos(img).src;
            if (!src || /^https?:/.test(src)) continue;
            const kb = Math.round(statSync(join(ROOT, decodeURIComponent(src))).size / 1024);
            assert.ok(kb <= 300, `${src} pesa ${kb} KB (usada en ${p})`);
        }
    }
});
