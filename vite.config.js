import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { header, footer } from './src/shared.js'
import { home } from './src/main.js'
import { mission } from './src/mission.js'
import { involved } from './src/involved.js'
import { faq } from './src/faq.js'

const pages = {
  'index.html': home,
  'mission/index.html': mission,
  'involved/index.html': involved,
  'faq/index.html': faq,
}

// Render the same HTML in development and on GitHub Pages. Only interaction
// handlers ship to the browser. Vite watches the imported templates as config.
export default defineConfig({
  base: '/',
  appType: 'mpa',
  plugins: [
    tailwindcss(),
    {
      name: 'society-pages',
      transformIndexHtml: {
        order: 'pre',
        handler(html, { path }) {
          const key = path.slice(1) + (path.endsWith('/') ? 'index.html' : '')
          const render = pages[key]
          if (!render) throw new Error(`Missing page for ${path}`)
          const content = `${header(key)}
          <main id="main" tabindex="-1">${render()}</main>
          ${footer()}`
          return html.replace('<!-- page -->', () => content)
        },
      },
    },
  ],
  build: {
    rollupOptions: { input: Object.keys(pages) },
  },
})
