import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/paws-preferences/',
  plugins: [
    react(),
    tailwindcss(),
  ],
})