import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  // Projekt liegt auf einem Netzlaufwerk (Y:) – dort funktioniert der native
  // Datei-Watcher nicht. Polling macht den Dev-Server stabil.
  server: {
    watch: { usePolling: true },
  },
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg'],
      manifest: {
        name: 'Smart Shopping Manager',
        short_name: 'Einkauf',
        description: 'Einkaufslisten, Angebote, Notizen & Ausgaben – als App auf dem Startbildschirm.',
        lang: 'de',
        theme_color: '#2e7d32',
        background_color: '#ffffff',
        display: 'standalone',
        start_url: '/',
        scope: '/',
        icons: [
          { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' },
          { src: 'maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
    }),
  ],
})
