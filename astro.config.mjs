import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://genge.dev',
  integrations: [
    starlight({
      title: 'Genge · Central de ajuda',
      defaultLocale: 'root',
      locales: { root: { label: 'Português', lang: 'pt-BR' } },
      social: {
        github: 'https://github.com/guaxinin101',
      },
      sidebar: [
        {
          label: 'Central de ajuda',
          autogenerate: { directory: 'ajuda' },
        },
      ],
      customCss: [],
    }),
  ],
});
