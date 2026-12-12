import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

/**
 * GitHub Pages serves the project from /<repository>/ rather than the domain
 * root. The deploy workflow sets GITHUB_ACTIONS=true, which switches the base
 * path automatically; local development and preview stay at "/".
 */
const base = process.env.GITHUB_ACTIONS === 'true' ? '/safac-website/' : '/'

export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2022',
    sourcemap: false,
    cssCodeSplit: true,
  },
  server: {
    port: 5173,
    open: false,
  },
  preview: {
    port: 4173,
  },
})
