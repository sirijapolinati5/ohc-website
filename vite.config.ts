import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, type Plugin } from 'vite'

/** Same cross-site redirects as public/.htaccess, so /go/* also works in `npm run dev` and `vite preview`. */
const GO: Record<string, string> = {
  '/go/one-health': 'https://biofactorglobal.com/one-health/?utm_source=plant2planetohc&utm_medium=referral&utm_campaign=initiative-badge',
}
function goRedirects(): Plugin {
  const handle = (req: { url?: string }, res: import('node:http').ServerResponse, next: () => void) => {
    const path = (req.url ?? '').split('?')[0].replace(/\/+$/, '')
    const to = GO[path]
    if (!to) return next()
    res.statusCode = 302
    res.setHeader('Location', to)
    res.end()
  }
  return {
    name: 'go-redirects',
    configureServer: s => { s.middlewares.use(handle) },
    configurePreviewServer: s => { s.middlewares.use(handle) },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), goRedirects()],
})
