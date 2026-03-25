// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://insights.vryfid.com',
  markdown: {
    shikiConfig: {
      theme: 'github-light',
    },
  },
});
