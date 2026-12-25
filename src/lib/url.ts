const base = import.meta.env.BASE_URL.replace(/\/$/, '');
/** Site içi yol: alt klasörde (GitHub Pages) de özel alan adında da doğru çalışır. */
export const u = (path = '/') => `${base}${path.startsWith('/') ? path : '/' + path}`;
/** Kanonik mutlak adres (alt klasör eklenmez; alan adı kökü esas alınır). */
export const abs = (path = '/') => new URL(path, import.meta.env.SITE).href;
export const json = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c');
