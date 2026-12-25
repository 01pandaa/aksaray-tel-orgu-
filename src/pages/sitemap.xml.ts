import type { APIRoute } from 'astro';
import { services } from '../data/services';
import { districts } from '../data/districts';
import { posts } from '../data/posts';
import { scene, servicePhoto } from '../lib/images';
import { abs } from '../lib/url';
export const GET: APIRoute = () => {
  const day = new Date().toISOString().slice(0, 10);
  const urls: { path: string; image?: string; mod?: string }[] = [
    { path: '/', image: '/images/foto/beton-direkli-tel-orgu.webp' }, { path: '/hizmetler/' }, { path: '/bolgeler/' }, { path: '/referanslar/' }, { path: '/blog/' }, { path: '/hakkimizda/' }, { path: '/iletisim/' },
    ...services.map((s) => ({ path: `/hizmetler/${s.slug}/`, image: (servicePhoto(s.slug) ?? scene(s.cover, s.slug, s.name)).src })),
    ...districts.map((d) => ({ path: `/bolgeler/${d.slug}/`, image: `/images/sahneler/${d.slug}-${d.recommended[0].service}.webp` })),
    ...districts.flatMap((d) => services.map((s) => ({ path: `/bolgeler/${d.slug}/${s.slug}/`, image: (servicePhoto(s.slug, '', true) ?? scene(d.slug, s.slug, s.name)).src }))),
    ...posts.map((p) => ({ path: `/blog/${p.slug}/`, mod: p.updated })),
  ];
  const body = urls.map((x) => `<url><loc>${abs(x.path)}</loc><lastmod>${x.mod ?? day}</lastmod>${x.image ? `<image:image><image:loc>${abs(x.image)}</image:loc></image:image>` : ''}</url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${body}\n</urlset>\n`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
