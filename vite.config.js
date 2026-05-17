import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    outDir: '../dermapanel-backend/dist',
    emptyOutDir: true,
  },
  server: {
    proxy: {
      '/nova-api': {
        target: 'http://localhost:7001',
        changeOrigin: true,
        rewrite: path => path.replace(/^\/nova-api/, '/api'),
      },
    },
  },
})
