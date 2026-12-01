import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// Served from https://abimanyutech.github.io/bookingapp/ on GitHub Pages.
// If a custom domain is added later, change base to '/'.
export default defineConfig({
  plugins: [react()],
  base: '/bookingapp/',
})
