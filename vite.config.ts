import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// `npm run build`         -> dist/      (static site, any web server)
// `npm run build:offline` -> offline/   (one self-contained index.html, opens by double-click)
export default defineConfig(({ mode }) => {
  const offline = mode === 'offline';
  return {
    base: './',
    plugins: [react(), ...(offline ? [viteSingleFile()] : [])],
    build: {
      outDir: offline ? 'offline' : 'dist',
      emptyOutDir: true,
      assetsInlineLimit: offline ? 100_000_000 : 4096,
      chunkSizeWarningLimit: 4000,
    },
  };
});
