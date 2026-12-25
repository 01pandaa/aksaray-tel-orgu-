import { site, mapsLink } from '../config/site';
import { districts } from '../data/districts';
import type { Faq, Service } from '../data/services';
import { abs } from './url';
export const businessId = abs('/') + '#isletme';
export const business = () => ({
  '@type': 'LocalBusiness', '@id': businessId, name: site.name, alternateName: site.altName, url: abs('/'),
  image: abs('/images/foto/beton-direkli-tel-orgu.webp'), logo: abs('/favicon.svg'), telephone: site.phoneIntl, email: site.email,
  address: { '@type': 'PostalAddress', streetAddress: site.address.street, postalCode: site.address.postalCode, addressLocality: site.address.city, addressRegion: 'Aksaray', addressCountry: 'TR' },
  geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng }, hasMap: mapsLink,
  areaServed: districts.map((d) => ({ '@type': 'AdministrativeArea', name: d.slug === 'merkez' || d.slug === 'osb' ? d.name : `${d.name}, Aksaray` })),
  sameAs: Object.values(site.social).filter(Boolean),
});
export const service = (s: Service, path: string, area?: string, description?: string) => ({
  '@type': 'Service', name: area ? `${area} ${s.name}` : s.name, serviceType: s.name, description: description ?? s.intro, url: abs(path),
  provider: { '@id': businessId }, areaServed: { '@type': 'AdministrativeArea', name: area ?? 'Aksaray' },
});
export const crumbs = (items: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList', itemListElement: items.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: abs(c.path) })),
});
export const faqPage = (f: Faq[]) => ({ '@type': 'FAQPage', mainEntity: f.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })) });
