import { defineConfig } from 'vite';

export default defineConfig({
  // Keep the same build portable between a custom domain and a Pages subpath.
  base: './',
  plugins: [{
    name: 'remove-tachyons-ie-clearfix',
    enforce: 'pre',
    transform(css, id) {
      if (!id.endsWith('/tachyons/css/tachyons.css')) return;
      // Keep the standard clearfix pseudo-elements and drop only the IE hack.
      return css.replace('.cf { *zoom: 1; }', '');
    },
  }],
});
