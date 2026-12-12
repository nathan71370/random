// Random's server: serves `public/` to everyone, with no account and no server-side data.
// Exposed on the Internet: read-only, any malformed request gets a 400.
// The only dependency is Inkrr (the design base), served as static files from node_modules.
import http from 'node:http';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'public');
const PORT = Number(process.env.PORT || 3000);

// Inkrr without a bundler: its ready-made stylesheet (fonts next to it) and its browser module.
const INKRR = path.resolve(path.dirname(fileURLToPath(import.meta.resolve('@azrodorza/inkrr'))), '..');
const MOUNTS = [
  ['/inkrr/', path.join(INKRR, 'standalone')],
  ['/inkrr-js/', path.join(INKRR, 'dist')],
];
const { bootScript } = await import('@azrodorza/inkrr');
// Theme and language are set before first paint by a script inlined in the page; the CSP allows it by its hash.
const BOOT = bootScript('random');
const BOOT_HASH = crypto.createHash('sha256').update(BOOT).digest('base64');
const INDEX = Buffer.from(fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8').replace('<!--inkrr-boot-->', `<script>${BOOT}</script>`));

const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8',
  '.webmanifest': 'application/manifest+json', '.json': 'application/json',
  '.png': 'image/png', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.css': 'text/css; charset=utf-8', '.woff2': 'font/woff2',
};

// Everything comes from the same origin; styles set by the script go through `style-src 'unsafe-inline'`.
const SECURITY_HEADERS = {
  'Content-Security-Policy': `default-src 'self'; script-src 'self' 'sha256-${BOOT_HASH}'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'`,
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'no-referrer',
  'Strict-Transport-Security': 'max-age=31536000',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()',
};

function end(res, status, text = '') {
  res.writeHead(status, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end(text);
}

function serveStatic(req, res, pathname) {
  let rel;
  try { rel = decodeURIComponent(pathname); } catch { return end(res, 400, 'Bad request'); }
  if (rel.includes('\0')) return end(res, 400, 'Bad request');
  if (rel.endsWith('/')) rel += 'index.html';
  if (rel === '/index.html') {
    res.writeHead(200, { 'Content-Type': MIME['.html'], 'Content-Length': INDEX.length, 'Cache-Control': 'no-cache' });
    res.end(req.method === 'HEAD' ? undefined : INDEX);
    return;
  }
  let root = ROOT;
  for (const [prefix, dir] of MOUNTS) if (rel.startsWith(prefix)) { root = dir; rel = rel.slice(prefix.length - 1); }
  const file = path.normalize(path.join(root, rel));
  if (!file.startsWith(root + path.sep)) return end(res, 403);
  // No hidden file (.env, .git…) even if one slipped into a served folder.
  if (path.relative(root, file).split(path.sep).some((part) => part.startsWith('.'))) return end(res, 404, 'Not found');
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) return end(res, 404, 'Not found');
    const immutable = rel.startsWith('/icons/') || rel.startsWith('/fonts/');
    res.writeHead(200, {
      'Content-Type': MIME[path.extname(file)] || 'application/octet-stream',
      'Content-Length': st.size,
      'Cache-Control': immutable ? 'public, max-age=2592000' : 'no-cache',
    });
    if (req.method === 'HEAD') { res.end(); return; }
    const stream = fs.createReadStream(file);
    stream.on('error', () => res.destroy());
    stream.pipe(res);
  });
}

const server = http.createServer((req, res) => {
  try {
    for (const [name, value] of Object.entries(SECURITY_HEADERS)) res.setHeader(name, value);
    const pathname = (req.url ?? '/').split(/[?#]/, 1)[0];
    if (pathname === '/api/health') { res.setHeader('Content-Type', 'application/json'); res.end('{"ok":true}'); return; }
    if (req.method !== 'GET' && req.method !== 'HEAD') { res.setHeader('Allow', 'GET, HEAD'); return end(res, 405); }
    if (!pathname.startsWith('/')) return end(res, 400, 'Bad request');
    serveStatic(req, res, pathname);
  } catch (e) {
    console.error('[random]', e);
    if (!res.headersSent) end(res, 500); else res.destroy();
  }
});

// Slow or silent connections are cut, so the sockets cannot be exhausted.
server.headersTimeout = 10_000;
server.requestTimeout = 15_000;
server.keepAliveTimeout = 5_000;
server.maxHeadersCount = 100;

server.listen(PORT, () => console.log(`[random] http://localhost:${PORT} (public, no account)`));
