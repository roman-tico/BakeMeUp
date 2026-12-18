// Servidor local que imita a Cloudflare: /menu sirve menu.html y lo que no existe da 404.html.
// Uso: npm start  y abrir http://localhost:8080/
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { join, extname, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = fileURLToPath(new URL('..', import.meta.url));
const PUERTO = Number(process.env.PORT) || 8080;
const TIPOS = {
    '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
    '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.xml': 'application/xml',
    '.txt': 'text/plain; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.pdf': 'application/pdf'
};

async function existe(ruta) {
    try { return (await stat(ruta)).isFile(); } catch { return false; }
}

createServer(async (req, res) => {
    const ruta = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^(\.\.[\\/])+/, '');
    const candidatos = ruta.endsWith('/') || ruta.endsWith('\\') ? [join(ruta, 'index.html')] : [ruta, ruta + '.html'];
    for (const c of candidatos) {
        const archivo = join(RAIZ, c);
        if (archivo.startsWith(RAIZ) && await existe(archivo)) {
            res.writeHead(200, { 'Content-Type': TIPOS[extname(archivo).toLowerCase()] ?? 'application/octet-stream' });
            return res.end(await readFile(archivo));
        }
    }
    res.writeHead(404, { 'Content-Type': TIPOS['.html'] });
    res.end(await readFile(join(RAIZ, '404.html')));
}).listen(PUERTO, '127.0.0.1', () => console.log(`Bake Me Up en http://localhost:${PUERTO}/`));
