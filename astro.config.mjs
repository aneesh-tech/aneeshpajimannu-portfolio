import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://aneeshpajimannu-portfolio.vercel.app',
  markdown: { syntaxHighlight: { type: 'shiki', excludeLangs: ['mermaid'] } },
});
