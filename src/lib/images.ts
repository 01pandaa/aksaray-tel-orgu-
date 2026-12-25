import fs from 'node:fs';
import path from 'node:path';
import manifest from '../data/image-manifest.json';

export type Img = { src: string; alt: string; srcset?: string; illustration?: boolean };
const pub = path.resolve('public');
const exists = (p: string) => fs.existsSync(path.join(pub, p));
const FALLBACK = '/images/yedek.svg';

/** Dosya yoksa kırık görsel yerine yedek görsel döner. */
export function safe(p: string): string {
  if (exists(p)) return p;
  console.warn(`[görsel] bulunamadı, yedek kullanılıyor: ${p}`);
  return FALLBACK;
}

const products = manifest.products as Record<string, { file: string; alt: string }>;
export function productImage(slug: string): Img | null {
  const m = products[slug];
  return m ? { src: safe(m.file), alt: m.alt } : null;
}

const sceneNames: Record<string, string> = {
  merkez: 'Hasan Dağı manzaralı Aksaray ovasında',
  osb: 'Aksaray OSB fabrika sahasında',
  ortakoy: 'Ortaköy bozkırında',
  eskil: 'Eskil Tuz Gölü ovasında',
  sultanhani: 'Sultanhanı kervansarayı yakınındaki arazide',
  gulagac: 'Gülağaç patates tarlasında',
  guzelyurt: 'Güzelyurt kaya oluşumları önünde',
  sariyahsi: 'Sarıyahşi baraj kıyısındaki arsada',
  agacoren: 'Ağaçören tepelerinde',
  villa: 'villa bahçesinde',
  okul: 'okul bahçesinde',
};
/** Çizim sahne: <bölge>-<çit>. Gerçek fotoğraf değildir, sayfada "temsili" olarak etiketlenir. */
export function scene(place: string, service: string, serviceName: string): Img {
  const f = `/images/sahneler/${place}-${service}`;
  const src = safe(`${f}.webp`);
  return {
    src,
    srcset: exists(`${f}-800.webp`) ? `${f}-800.webp 800w, ${f}.webp 1600w` : undefined,
    alt: `${sceneNames[place]} ${serviceName.toLocaleLowerCase('tr')} uygulaması, temsili çizim`,
    illustration: true,
  };
}

/** public/images/uygulamalar/<klasör>/ içine atılan gerçek fotoğraflar galeriye otomatik girer. */
export function realPhotos(folder: string, context: string): Img[] {
  const dir = path.join(pub, 'images/uygulamalar', folder);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => /\.(webp|jpe?g|png|avif)$/i.test(f))
    .sort()
    .map((f) => ({
      src: `/images/uygulamalar/${folder}/${encodeURIComponent(f)}`,
      alt: `${context}: ${f.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ')}`,
    }));
}
