import { createServer } from 'node:http';
import { createReadStream, statSync } from 'node:fs';
import { resolve, sep, extname } from 'node:path';
import { createAccessMiddleware } from './access.mjs';

const root = resolve('dist');
const port = Number(process.env.PORT ?? 4173);
const access = createAccessMiddleware();
const types = {
    '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8',
    '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp',
    '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.ico': 'image/x-icon',
};

createServer((req, res) => access(req, res, () => {
    if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405).end(); return; }
    let pathname;
    try { pathname = decodeURIComponent(new URL(req.url ?? '/', 'http://localhost').pathname); }
    catch { res.writeHead(400).end(); return; }
    const candidate = resolve(root, `.${pathname}`);
    if (candidate !== root && !candidate.startsWith(root + sep)) { res.writeHead(403).end(); return; }
    let file = candidate;
    try { if (!statSync(file).isFile()) file = resolve(root, 'index.html'); }
    catch { file = resolve(root, 'index.html'); }
    res.setHeader('Content-Type', types[extname(file).toLowerCase()] ?? 'application/octet-stream');
    if (req.method === 'HEAD') { res.writeHead(200).end(); return; }
    createReadStream(file).on('error', () => { if (!res.headersSent) res.writeHead(404); res.end(); }).pipe(res);
})).listen(port, '0.0.0.0', () => console.log(`Portfolio server listening on http://127.0.0.1:${port}`));
