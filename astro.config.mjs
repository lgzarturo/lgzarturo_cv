import { execSync } from 'node:child_process';
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';

function gitLastmod(relativePath) {
  try {
    const out = execSync(`git log -1 --format=%cI -- ${relativePath}`, {
      encoding: 'utf8',
    }).trim();
    return out ? new Date(out) : new Date();
  } catch {
    return new Date();
  }
}

const privacidadLastmod = gitLastmod('src/pages/privacidad.astro');

export default defineConfig({
  site: 'https://lgzarturo.com',
  trailingSlash: 'always',
  vite: {
    plugins: [tailwindcss()]
  },
  integrations: [
    sitemap({
      serialize(item) {
        if (item.url === 'https://lgzarturo.com/privacidad/') {
          item.lastmod = privacidadLastmod;
        }
        return item;
      },
    }),
  ],
  redirects: {
    '/about-me': '/recursos/',
  }
});
