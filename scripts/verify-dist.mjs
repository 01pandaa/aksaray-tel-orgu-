// Derleme sonrası denetim: kırık iç bağlantı/görsel, eksik alt, noindex, başlık tekrarı, geçersiz JSON-LD.
import fs from 'node:fs';
import path from 'node:path';
const base = (process.env.BASE_PATH || '').replace(/\/$/, '');
const pages = [];
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).forEach((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith('.html') && pages.push(path.join(d, e.name))));
walk('dist');
const errors = [];
const titles = new Map(), descs = new Map();
let content = 0;
for (const file of pages) {
  const html = fs.readFileSync(file, 'utf8');
  const targets = [...html.matchAll(/(?:href|src)="(\/[^"]*)"/g)].map((m) => m[1]);
  for (const m of html.matchAll(/srcset="([^"]+)"/g)) targets.push(...m[1].split(',').map((s) => s.trim().split(' ')[0]));
  for (const raw of targets) {
    if (base && !raw.startsWith(base + '/')) { errors.push(`${file}: alt klasör eksik ${raw}`); continue; }
    let p = decodeURIComponent(raw.slice(base.length).split(/[?#]/)[0]);
    if (p.endsWith('/')) p += 'index.html';
    if (!fs.existsSync(path.join('dist', p))) errors.push(`${file}: kırık ${raw}`);
  }
  if (html.includes('http-equiv="refresh"')) continue;
  content++;
  for (const img of html.match(/<img[^>]*>/g) ?? []) if (!/ alt(=|\s|>)/.test(img)) errors.push(`${file}: alt yok ${img}`);
  if ((html.match(/<h1/g) ?? []).length !== 1) errors.push(`${file}: tek h1 olmalı`);
  if (!file.endsWith('404.html') && /name="robots" content="noindex/.test(html)) errors.push(`${file}: noindex`);
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(m[1]);
  const t = html.match(/<title>(.*?)<\/title>/)[1], d = html.match(/name="description" content="([^"]*)"/)[1];
  for (const [map, k] of [[titles, t], [descs, d]]) { if (map.has(k)) errors.push(`${file}: tekrar eden "${k}" (${map.get(k)})`); map.set(k, file); }
}
const sitemap = [...fs.readFileSync('dist/sitemap.xml', 'utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
for (const p of sitemap) if (!fs.existsSync(path.join('dist', p, 'index.html'))) errors.push(`sitemap: sayfa yok ${p}`);
if (errors.length) { console.error(errors.slice(0, 40).join('\n')); console.error(`${errors.length} hata`); process.exit(1); }
console.log(`Denetim tamam: ${content} içerik sayfası, ${pages.length - content} yönlendirme, sitemap'te ${sitemap.length} adres.`);
