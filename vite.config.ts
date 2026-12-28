import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'
import { nitro } from 'nitro/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  server: { port: 3000 },
  plugins: [
    tanstackStart(),
    nitro({
      routeRules: {
        '/ingest/static/**': { proxy: 'https://eu-assets.i.posthog.com/static/**' },
        '/ingest/**': { proxy: 'https://eu.i.posthog.com/**' },
      },
    }),
    viteReact(),
  ],
})
