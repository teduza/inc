import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, Plugin} from 'vite';

function injectHreflangPlugin(): Plugin {
  return {
    name: 'inject-hreflang-links',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        const file = (ctx.filename || '').replace(/\\/g, '/');
        let enPath = '/index.html';
        let ruPath = '/ru/index.html';
        if (file.endsWith('/founder.html')) {
          enPath = '/founder.html';
          ruPath = '/ru/founder.html';
        } else if (file.endsWith('/contact.html')) {
          enPath = '/contact.html';
          ruPath = '/ru/contact.html';
        }
        const tags = [
          `    <link rel="alternate" hreflang="en" href="${enPath}" />`,
          `    <link rel="alternate" hreflang="ru" href="${ruPath}" />`,
          `    <link rel="alternate" hreflang="x-default" href="${enPath}" />`,
        ].join('\n');
        return html.replace('</head>', `${tags}\n  </head>`);
      },
    },
  };
}

export default defineConfig(() => {
  return {
    base: './',
    plugins: [react(), tailwindcss(), injectHreflangPlugin()],
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'index.html'),
          founder: path.resolve(__dirname, 'founder.html'),
          contact: path.resolve(__dirname, 'contact.html'),
          ruMain: path.resolve(__dirname, 'ru/index.html'),
          ruFounder: path.resolve(__dirname, 'ru/founder.html'),
          ruContact: path.resolve(__dirname, 'ru/contact.html'),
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
