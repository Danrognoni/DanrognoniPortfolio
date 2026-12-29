import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://danrognoni.github.io',
  base: '/PortfolioDefinitivo',
  output: 'static',
  build: {
    inlineStylesheets: 'auto',
  },
  image: {
    responsiveStyles: false,
  },
});
