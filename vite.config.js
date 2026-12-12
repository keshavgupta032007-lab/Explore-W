import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Keep stable entry and stylesheet names used by all original HTML pages.
// ES modules allow Rollup to emit independent lazy page chunks.
export default defineConfig({
  plugins: [react()],
  define: { 'process.env.NODE_ENV': JSON.stringify('production') },
  build: {
    outDir: 'react-dist',
    emptyOutDir: true,
    lib: {
      entry: 'react/main.jsx',
      formats: ['es'],
      fileName: () => 'explore-react.js',
      cssFileName: 'explore-react',
    },
    rollupOptions: { output: { chunkFileNames: 'chunks/[name]-[hash].js' } },
  },
});
