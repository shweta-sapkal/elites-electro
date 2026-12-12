import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  // Site is served from the domain root on the company's own hosting.
  // If it is ever placed in a sub-folder (e.g. /fire/), change base to '/fire/'.
  base: '/elites-electro/',
  plugins: [react(), tailwindcss()],
  ssgOptions: {
    script: 'defer',
    formatting: 'minify',
    dirStyle: 'nested', // /about/index.html  -> works on any static host, no rewrite rules needed
  },
  build: {
    chunkSizeWarningLimit: 700,
  },
})
