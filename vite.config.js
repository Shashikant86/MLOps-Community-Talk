import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' makes the build work on any GitHub Pages subpath
// (e.g. https://<user>.github.io/memory-layer-talk/) without extra config.
export default defineConfig({
  base: './',
  plugins: [react()],
})
