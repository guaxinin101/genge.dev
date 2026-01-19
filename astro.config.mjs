import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://genge.dev',
  integrations: [
    starlight({
      title: 'Genge Docs',
      social: {
        github: 'https://github.com/guaxinin101',
      },
      sidebar: [
        {
          label: 'Getting Started',
          autogenerate: { directory: '.' },
        },
      ],
      customCss: [],
    }),
  ],
});
