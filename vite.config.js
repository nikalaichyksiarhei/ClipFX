import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import fs from 'node:fs'
import path from 'node:path'

/**
 * Generates HTTP 200 static route entrypoints for GitHub Pages so direct hits to
 * /ClipFX/privacy/ and /ClipFX/support/ (e.g. from App Store Connect or iOS)
 * load the Vue SPA cleanly without a 404 redirect.
 */
function githubPagesSpaRoutes(routes) {
  return {
    name: 'github-pages-spa-routes',
    closeBundle() {
      const outDir = path.resolve(__dirname, 'docs')
      const indexHtml = path.join(outDir, 'index.html')
      if (!fs.existsSync(indexHtml)) return

      const html = fs.readFileSync(indexHtml, 'utf8')
      for (const route of routes) {
        const routeDir = path.join(outDir, route)
        fs.mkdirSync(routeDir, { recursive: true })
        fs.writeFileSync(path.join(routeDir, 'index.html'), html, 'utf8')
      }
      fs.writeFileSync(path.join(outDir, '404.html'), html, 'utf8')
    }
  }
}

export default defineConfig({
  base: '/ClipFX/',
  plugins: [vue(), githubPagesSpaRoutes(['privacy', 'support'])],
  build: {
    outDir: 'docs',
    emptyOutDir: true
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src')
    }
  }
})
