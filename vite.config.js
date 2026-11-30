import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      // Actualiza el service worker solo, sin pedirle nada al usuario.
      registerType: 'autoUpdate',
      manifest: {
        name: 'TrabajITO',
        short_name: 'TrabajITO',
        description: 'Encuentra trabajadores de confianza para tu hogar.',
        lang: 'es',
        start_url: '/',
        scope: '/',
        display: 'standalone',
        background_color: '#ffffff',
        theme_color: '#2563eb',
        icons: [
          {
            src: '/icon-192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: '/icon-512.png',
            sizes: '512x512',
            type: 'image/png',
          },
          {
            src: '/icon-maskable-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
      workbox: {
        // La SPA sirve index.html en las navegaciones, también sin conexión.
        navigateFallback: 'index.html',
        navigateFallbackDenylist: [/^\/api\//, /^\/_/, /[^/?]+\.[^/]+$/],
        // La API no se cachea: los datos siempre van a la red.
      },
    }),
  ],
})
