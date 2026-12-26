import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { imagetools } from 'vite-imagetools'

// imagetools turns the large photos in /images into small, fast WebP copies.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), imagetools({ include: /^[^?]+\.(jpe?g|png|webp|avif)(\?.*)?$/i })],
})
