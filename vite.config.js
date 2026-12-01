import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// Served from the root of https://abimanyutech.github.io/ on GitHub Pages.
export default defineConfig({
  plugins: [react()],
  base: '/',
})
