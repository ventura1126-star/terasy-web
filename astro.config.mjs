import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://terasyodtesaru.cz',
  trailingSlash: 'never',
  build: { format: 'file' },
});
