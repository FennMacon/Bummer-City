import { defineConfig } from 'vite';

export default defineConfig({
  // Keep the same build portable between a custom domain and a Pages subpath.
  base: './',
});
