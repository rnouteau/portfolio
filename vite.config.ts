import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// VITE_BASE lets the same code be built for a sub-folder (e.g. a static preview).
// Netlify serves the site from the root, so the default is '/'.
export default defineConfig({
  base: process.env.VITE_BASE ?? '/',
  plugins: [react(), tailwindcss()],
  // react-dom alone is ~180 kB; pages are already split per route.
  build: { chunkSizeWarningLimit: 550 },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.test.{ts,tsx}'],
    css: false,
    coverage: { include: ['src/**'], exclude: ['src/test/**', 'src/main.tsx', '**/*.d.ts'] },
  },
})
