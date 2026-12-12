import { defineConfig, type Connect } from 'vite'
import react from '@vitejs/plugin-react'
import { guide } from './src/clinic'

// Reproduz o trailingSlash da Vercel antes que o Vite entregue o HTML da home.
const redirectGuide: Connect.NextHandleFunction = (req, res, next) => {
  const url = req.originalUrl ?? ''
  const pathname = url.split('?')[0]
  if (pathname !== guide.slice(0, -1)) return next()
  res.writeHead(308, { Location: guide + url.slice(pathname.length) })
  res.end()
}

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'canonical-guide',
      configureServer(server) { server.middlewares.use(redirectGuide) },
      configurePreviewServer(server) { server.middlewares.use(redirectGuide) },
    },
  ],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
})
