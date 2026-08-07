import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
  optimizeDeps: {
    // maplibre-gl bootstraps its tile-parsing Web Worker via a
    // `new Worker(new URL(...))` pattern that Vite's esbuild pre-bundler
    // does not resolve correctly — it emits a request for a worker file
    // under node_modules/.vite/deps/ that never actually gets generated
    // (404), so no vector tiles are ever parsed and the map renders as a
    // blank canvas. Excluding it from pre-bundling serves it as real ESM
    // and fixes the worker URL resolution.
    exclude: ['maplibre-gl'],
  },
})
