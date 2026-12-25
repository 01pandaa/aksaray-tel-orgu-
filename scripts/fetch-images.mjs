// Eski sitedeki ürün görsellerini image-manifest.json'a göre indirir.
// Erişilemeyen dosyada mevcut yerel kopya korunur; işlem derlemeyi asla kırmaz.
import fs from 'node:fs/promises';
import path from 'node:path';
const manifest = JSON.parse(await fs.readFile('src/data/image-manifest.json', 'utf8'));
let ok = 0;
for (const [slug, item] of Object.entries(manifest.products)) {
  const url = manifest.sourceOrigin + item.source;
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(20000) });
    const type = res.headers.get('content-type') ?? '';
    if (!res.ok || !type.startsWith('image/')) throw new Error(`${res.status} ${type}`);
    const out = path.join('public', item.file);
    await fs.mkdir(path.dirname(out), { recursive: true });
    await fs.writeFile(out, Buffer.from(await res.arrayBuffer()));
    ok++;
    console.log('indirildi ', slug);
  } catch (e) {
    console.warn('atlandı   ', slug, '- yerel kopya korunuyor:', String(e));
  }
}
console.log(`${ok}/${Object.keys(manifest.products).length} görsel güncellendi.`);
