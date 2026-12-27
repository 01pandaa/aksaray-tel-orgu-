/** İşletme bilgileri. Telefon, adres, sosyal medya değişirse yalnızca burayı düzenleyin. */
export const site = {
  name: 'Aksaray Tel Çit',
  altName: 'Aksaray Tel Örgü',
  phone: '0537 302 39 26',
  phoneIntl: '+905373023926',
  whatsapp: '905373023926',
  whatsappText: 'Merhaba, Aksaray tel örgü ve çit fiyat almak istiyorum.',
  email: 'aksaray_tel6868@gmail.com',
  address: {
    street: 'Bahçesaray Mah. 8627. Sk. No:3/E/1',
    postalCode: '68100',
    city: 'Aksaray',
    full: 'Bahçesaray Mah. 8627. Sk. No:3/E/1, 68100 Aksaray',
  },
  geo: { lat: 38.30982359475316, lng: 33.999842509246534 },
  /** Eski sitede yayında olan hesaplar. Boş bırakılan alan sitede görünmez. */
  social: {
    Facebook: 'https://www.facebook.com/aksaray.tel/',
    Instagram: 'https://www.instagram.com/aksaray_tel/',
    YouTube: '',
    TikTok: '',
  } as Record<string, string>,
  /** Eski sitedeki Google Tag Manager kabı. Yalnızca gtmHost üzerinde yüklenir; kapatmak için '' yapın. */
  gtmId: 'GTM-P9D8279W',
  gtmHost: 'aksaraytelorgu.com',
  /** Ads Takip (webportalfaaliyetleri.com) tıklama takibi. Kapatmak için siteKey'i '' yapın. */
  adsTakip: {
    src: 'https://www.webportalfaaliyetleri.com/ads-takip/tracker.js',
    siteKey: 'fe949110438562ceb8303b57',
    api: 'https://uabeahpwhlujxzrsfgfq.supabase.co/functions/v1/ads-takip',
  },
  metrics: [
    { value: '500+', label: 'tamamlanan proje' },
    { value: '20+', label: 'yıl deneyim' },
    { value: '%100', label: 'müşteri memnuniyeti' },
  ],
  nearbyProvinces: ['Konya', 'Karaman', 'Sivas', 'Ankara', 'Yozgat', 'Kırşehir', 'Niğde', 'Nevşehir'],
};

export const tel = `tel:${site.phoneIntl}`;
export const wa = (text: string = site.whatsappText) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
/** Ürün ve ilçeye göre hazır ölçü mesajı */
export const waMeasure = (service?: string, place?: string) =>
  wa(
    `Merhaba, ${place ? place + ' için ' : ''}${service ?? 'tel çit'} ölçüsü gönderip fiyat almak istiyorum.\nUzunluk (m): \nYükseklik (m): \nKonum: `,
  );
export const mapsLink = `https://www.google.com/maps?q=${site.geo.lat},${site.geo.lng}`;
export const mapsEmbed = `${mapsLink}&z=16&hl=tr&output=embed`;
