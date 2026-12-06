import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://genge.dev',
  base: '/piloto-gen',
  outDir: '../dist/piloto-gen',
  integrations: [starlight({
    title: 'Genge · Central experimental',
    defaultLocale: 'root',
    locales: { root: { label: 'Português', lang: 'pt-BR' } },
    sidebar: [{ label: 'Central experimental', autogenerate: { directory: '' } }],
  })],
});
