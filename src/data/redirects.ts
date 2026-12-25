import { services } from './services';
/** Eski sitede Google'a kayıtlı adreslerin yeni karşılıkları. */
const map: Record<string, string> = { urunler: '/hizmetler/', 'urunler/tel-cit': '/hizmetler/panel-cit/', projeler: '/referanslar/' };
for (const s of services) if (s.product) map[`urunler/${s.slug}`] = `/hizmetler/${s.slug}/`;
for (const il of ['nigde', 'nevsehir', 'kirsehir', 'konya', 'yozgat', 'kayseri', 'sivas'])
  for (const p of ['jiletli-tel', 'panel-cit', 'dikenli-tel', 'kafes-tel', 'cim-cit', 'panjur-cit']) map[`blog/${il}-${p}`] = `/hizmetler/${p}/`;
export const redirects = map;
