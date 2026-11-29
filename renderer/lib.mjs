// Shared renderer utilities: project loading, design tokens, a static server and the browser.
import { readFile, writeFile, access } from 'fs/promises';
import { createServer } from 'http';
import { existsSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/* ---------- project ---------- */
// A project is a folder with scene.html and project.json:
// { "name": "feature-fatigue", "author": "../../author-profile", "size": [1080, 1350], "motion": true, "fps": 25 }
export async function loadProject(dir) {
  const abs = path.resolve(dir);
  if (!abs.startsWith(ROOT + path.sep)) throw new Error(`Projects must live inside the ThoughtCraft folder (e.g. workspaces/<author>/projects/<name>) so the renderer can serve them: ${abs}`);
  await access(path.join(abs, 'scene.html')).catch(() => { throw new Error(`No scene.html in ${abs}`); });
  const cfg = existsSync(path.join(abs, 'project.json')) ? JSON.parse(await readFile(path.join(abs, 'project.json'), 'utf8')) : {};
  return { dir: abs, rel: path.relative(ROOT, abs).split(path.sep).join('/'), name: cfg.name || path.basename(abs), size: cfg.size || [1080, 1350],
    motion: cfg.motion !== false, fps: cfg.fps || 25, author: cfg.author ? path.resolve(abs, cfg.author) : path.join(ROOT, 'design-systems/author-template') };
}

/* ---------- design tokens → tokens.css + author.js ---------- */
const COLOR_KEYS = ['bg', 'card', 'ink', 'muted', 'line', 'soft', 'problem', 'problem-soft', 'problem-deep', 'fix', 'fix-soft', 'fix-deep', 'on-fix',
  'neutral', 'rule', 'frame', 'band', 'band-ink', 'band-text', 'band-small'];
export async function buildTokens(project) {
  const file = path.join(project.author, 'tokens.json');
  const T = JSON.parse(await readFile(file, 'utf8'));
  const missing = COLOR_KEYS.filter(k => !T.colors?.[k]);
  if (missing.length) throw new Error(`${file} is missing colours: ${missing.join(', ')}`);
  const fontFaces = (T.fonts?.files || []).map(f => {
    const url = '/' + path.relative(ROOT, path.resolve(project.author, f.src)).split(path.sep).join('/');
    return `@font-face{font-family:"${f.family}";src:url("${url}");font-weight:${f.weight || '100 900'};font-style:${f.style || 'normal'};font-display:block}`;
  }).join('\n');
  const css = `/* generated from ${path.relative(project.dir, file)} by renderer/lib.mjs — edit tokens.json, not this file */
${fontFaces}
:root{
  --palette-name:"${T.name || 'author'}";
${COLOR_KEYS.map(k => `  --${k}:${T.colors[k]};`).join('\n')}
  --serif:"${T.fonts?.display || 'Newsreader'}",Georgia,serif;
  --sans:"${T.fonts?.text || 'Inter'}",-apple-system,"Helvetica Neue",Arial,sans-serif;
}
`;
  const author = { name: T.author?.name || '', initials: T.author?.initials || '', publication: T.author?.publication || '', handle: T.author?.handle || '' };
  await writeFile(path.join(project.dir, 'tokens.css'), css);
  await writeFile(path.join(project.dir, 'author.js'), `// generated from tokens.json\nwindow.AUTHOR = ${JSON.stringify(author)};\n`);
  return T;
}

/* ---------- static server rooted at the ThoughtCraft folder ---------- */
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf', '.otf': 'font/otf', '.gif': 'image/gif', '.mp4': 'video/mp4' };
export function serve(port = 0) {
  const server = createServer(async (req, res) => {
    const p = path.normalize(path.join(ROOT, decodeURIComponent(new URL(req.url, 'http://x').pathname)));
    if (!p.startsWith(ROOT) || p.includes(`${path.sep}.git${path.sep}`)) { res.writeHead(403).end(); return; }
    try { const body = await readFile(p); res.writeHead(200, { 'content-type': TYPES[path.extname(p).toLowerCase()] || 'application/octet-stream', 'cache-control': 'no-store' }).end(body); }
    catch { res.writeHead(404).end('not found'); }
  });
  return new Promise(r => server.listen(port, '127.0.0.1', () => r({ url: `http://127.0.0.1:${server.address().port}`, close: () => server.close() })));
}

/* ---------- browser: installed Chrome/Chromium/Edge, or Playwright's own Chromium ---------- */
export function chromePath() {
  if (process.env.CHROME) return process.env.CHROME;
  const c = ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge', '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'];
  return c.find(existsSync); // undefined → Playwright's bundled Chromium (npx playwright-core install chromium)
}
