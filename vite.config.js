import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('react-router-dom')) return 'router'
            if (id.includes('react') || id.includes('react-dom')) return 'vendor'
            if (id.includes('framer-motion')) return 'motion'
            if (id.includes('firebase')) return 'firebase'
            return 'vendor-libs'
          }
        },
      },
    },
  },
})
