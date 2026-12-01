import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, Plugin} from 'vite';

const SITE_ORIGIN = 'https://sarkisian-inc.us';

function injectCanonicalAndHreflangPlugin(): Plugin {
  return {
    name: 'inject-canonical-and-hreflang',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        const file = (ctx.filename || '').replace(/\\/g, '/');
        const isRu = file.includes('/ru/');
        let enUrl = `${SITE_ORIGIN}/`;
        let ruUrl = `${SITE_ORIGIN}/ru/`;
        if (file.endsWith('/founder/index.html')) {
          enUrl = `${SITE_ORIGIN}/founder/`;
          ruUrl = `${SITE_ORIGIN}/ru/founder/`;
        } else if (file.endsWith('/contact/index.html')) {
          enUrl = `${SITE_ORIGIN}/contact/`;
          ruUrl = `${SITE_ORIGIN}/ru/contact/`;
        }
        const canonicalUrl = isRu ? ruUrl : enUrl;
        const tags = [
          `    <link rel="canonical" href="${canonicalUrl}" />`,
          `    <link rel="alternate" hreflang="en" href="${enUrl}" />`,
          `    <link rel="alternate" hreflang="ru" href="${ruUrl}" />`,
          `    <link rel="alternate" hreflang="x-default" href="${enUrl}" />`,
        ].join('\n');
        return html.replace('</head>', `${tags}\n  </head>`);
      },
    },
  };
}

export default defineConfig(() => {
  return {
    base: './',
    plugins: [react(), tailwindcss(), injectCanonicalAndHreflangPlugin()],
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'index.html'),
          founder: path.resolve(__dirname, 'founder/index.html'),
          contact: path.resolve(__dirname, 'contact/index.html'),
          ruMain: path.resolve(__dirname, 'ru/index.html'),
          ruFounder: path.resolve(__dirname, 'ru/founder/index.html'),
          ruContact: path.resolve(__dirname, 'ru/contact/index.html'),
        },
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
