import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [react()],
  // La API no tiene CORS: en desarrollo el navegador le habla a Vite y Vite reenvía.
  server: {
    // El túnel de Cloudflare llega con este nombre; vite preview hereda esta lista y el proxy.
    allowedHosts: ['panel.emifalconek.win'],
    proxy: Object.fromEntries(
      ['/hoy', '/chats', '/propuestas'].map((ruta) => [ruta, 'http://localhost:8000']),
    ),
  },
  test: {
    environment: 'jsdom',
    globals: true,
    css: { include: /tokens\.css/ },
    setupFiles: './src/pruebas.setup.ts',
  },
})
