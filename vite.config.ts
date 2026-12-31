import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const deferGeneratedStylesheet = () => ({
  name: 'defer-generated-stylesheet',
  transformIndexHtml: {
    order: 'post' as const,
    handler(html: string) {
      return html.replace(
        /<link rel="stylesheet" crossorigin href="([^"]+)">/g,
        (_, href: string) => `<link rel="preload" as="style" href="${href}" crossorigin onload="this.onload=null;this.rel='stylesheet'"><noscript><link rel="stylesheet" crossorigin href="${href}"></noscript>`,
      )
    },
  },
})

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), deferGeneratedStylesheet()],
})
