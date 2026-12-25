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

/** Gerçekçi ama temsili kapak görselleri (public/images/foto/). Referans işi olarak gösterilmez. */
const photos = {
  yol: ['beton-direkli-tel-orgu', 'Yol kenarında beton direkli tel örgü ve üstünde iki sıra dikenli tel'],
  spor: ['spor-sahasi-tel-orgu', 'Tenis kortu çevresinde yeşil kaplı tel örgü ve boru direkler'],
  bahce: ['bahce-cim-cit', 'Villa bahçesinde tel çit üzerine kaplanmış yeşil çim çit'],
  kapi: ['panel-cit-bahce-kapisi', 'Çakıllı girişte yeşil 3D panel çit bahçe kapısı ve yaya kapısı'],
  jiletli: ['jiletli-tel-duvar', 'Beton çevre duvarı üstünde Y konsollu jiletli tel helezonu'],
  panjur: ['panjur-cit-villa', 'Taş kaplı evin önünde antrasit panjur çit ve araç kapısı'],
  demir: ['demir-direk-galvaniz', 'Bozkır arazide betonlanmış galvanizli demir direkler ve gergi telleri'],
  osb: ['osb-guvenlik-citi-fabrika', 'Fabrika çevresinde antrasit panel çit ve üstünde konsollu helezon güvenlik teli'],
} as const;
export type PhotoKey = keyof typeof photos;
export function photo(key: PhotoKey, context = ''): Img {
  const [file, text] = photos[key];
  const f = `/images/foto/${file}`;
  return { src: safe(`${f}.webp`), srcset: exists(`${f}-800.webp`) ? `${f}-800.webp 800w, ${f}.webp 1600w` : undefined, alt: `${context ? context + ': ' : ''}${text}, temsili görsel`, illustration: true };
}
const servicePhotos: Record<string, PhotoKey> = {
  'kafes-tel': 'spor', 'beton-direk': 'yol', 'dikenli-tel': 'yol', 'tarim-arazisi-cevreleme': 'yol', 'panel-cit': 'kapi', 'cim-cit': 'bahce',
  'jiletli-tel': 'jiletli', 'panjur-cit': 'panjur', 'demir-direk': 'demir', 'osb-guvenlik-citi': 'osb',
};
/** Hizmetin gerçekçi kapağı; henüz yoksa null döner ve çizim sahne kullanılır. */
export const servicePhoto = (slug: string, context = '', district = false): Img | null => {
  const key = district && slug === 'kafes-tel' ? 'yol' : servicePhotos[slug];
  return key ? photo(key, context) : null;
};
