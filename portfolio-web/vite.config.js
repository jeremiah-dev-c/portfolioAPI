import fs from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const heeftCertificaat =
    fs.existsSync('./localhost.key') && fs.existsSync('./localhost.pem')

export default defineConfig({
  plugins: [react()],
  server: {
    https: heeftCertificaat
        ? {
          key: fs.readFileSync('./localhost.key'),
          cert: fs.readFileSync('./localhost.pem'),
        }
        : undefined,
    proxy: {
      '/api': {
        target: 'https://localhost:7175',
        secure: false,
      },
    },
  },
})