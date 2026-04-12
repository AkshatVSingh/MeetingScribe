import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/MeetingScribe/',
  build: {
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      output: {
        manualChunks: {
          react:    ['react', 'react-dom'],
          charts:   ['recharts'],
          i18n:     ['./src/i18n/translations.js'],
        },
      },
    },
  },
})
