import { defineConfig } from 'astro/config';

// SITE_URL  : kanonik alan adı (sitemap, canonical, JSON-LD bunu kullanır)
// BASE_PATH : GitHub Pages proje adresinde "/aksaray-tel-orgu-", özel alan adında boş.
//             İş akışı bu değeri kendisi doldurur.
export default defineConfig({
  site: process.env.SITE_URL || 'https://www.telorguaksaray.com',
  base: process.env.BASE_PATH || '/',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
});
