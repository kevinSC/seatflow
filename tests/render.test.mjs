import test from 'node:test'
import assert from 'node:assert/strict'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'

test('uses neutral Spanish and Colombian pesos for seat prices', async t => {
  const vite = await createServer({
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true },
  })
  t.after(() => vite.close())
  const { App } = await vite.ssrLoadModule('/src/main.tsx')
  const html = renderToStaticMarkup(createElement(App))
  assert.match(html, /Elige tus asientos/)
  assert.match(html, /pesos colombianos/)
  assert.match(html, /aria-label="A1, COP\s18\.000"/)
  assert.match(html, /aria-label="C1, COP\s14\.000"/)
  assert.match(html, /aria-label="E1, COP\s10\.000"/)
  assert.match(html, /Total<span>COP\s0<\/span>/)
})
