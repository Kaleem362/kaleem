import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, loadEnv } from 'vite'
import { createContactHandler } from './api/contact.js'

export default defineConfig(({ mode, isSsrBuild }) => {
  const { GMAIL_APP_PASSWORD } = loadEnv(mode, process.cwd(), 'GMAIL_')
  const contact = createContactHandler(GMAIL_APP_PASSWORD)

  return {
    build: { copyPublicDir: !isSsrBuild },
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'local-contact-api',
        configureServer(server) {
          server.middlewares.use('/api/contact', contact)
        },
        configurePreviewServer(server) {
          server.middlewares.use('/api/contact', contact)
        },
      },
    ],
  }
})
