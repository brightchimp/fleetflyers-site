// Fleet Flyers site build. No dependencies: `node build.mjs` writes the site to _site/.
// Pages live in src/pages/*.mjs, the shared header and footer in src/layout.mjs,
// and everything that changes each season in src/data/*.json.
import { readFile, writeFile, mkdir, readdir, cp, rm } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const src = join(root, 'src');
const out = join(root, '_site');
// BASE is the path the site is served under, e.g. /fleetflyers-site on GitHub Pages
// without a custom domain. Leave it unset when the site is served from the domain root.
const BASE = (process.env.BASE || '').replace(/\/$/, '');
const rebase = html => BASE ? html.replace(/\b(href|src|action)="\/(?!\/)/g, `$1="${BASE}/`) : html;

const data = {};
for (const f of await readdir(join(src, 'data'))) {
  if (f.endsWith('.json')) data[f.replace('.json', '')] = JSON.parse(await readFile(join(src, 'data', f), 'utf8'));
}

const { layout } = await import(pathToFileURL(join(src, 'layout.mjs')));

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
for (const dir of ['img', 'css']) await cp(join(src, dir), join(out, dir), { recursive: true });
for (const f of ['favicon.svg', 'robots.txt']) await cp(join(src, f), join(out, f));

const pages = (await readdir(join(src, 'pages'))).filter(f => f.endsWith('.mjs')).sort();
const urls = [];
for (const f of pages) {
  const page = await import(pathToFileURL(join(src, 'pages', f)));
  const html = layout({ ...page.meta, body: page.body(data) }, data);
  const file = page.meta.path === '/' ? 'index.html' : page.meta.path === '/404' ? '404.html' : join(page.meta.path.slice(1), 'index.html');
  await mkdir(dirname(join(out, file)), { recursive: true });
  await writeFile(join(out, file), rebase(html));
  if (!page.meta.noindex) urls.push(page.meta.path);
  console.log('built', page.meta.path);
}

const base = data.site.url.replace(/\/$/, '');
await writeFile(join(out, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url><loc>${base}${u === '/' ? '/' : u + '/'}</loc></url>`).join('\n')}\n</urlset>\n`);
console.log(`done: ${pages.length} pages`);
