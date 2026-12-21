// Capturas de la lámina de arte de la Capa 4 (docs/capa4/arte.md), en PC y celular.
// uso: npm run dev · node scripts/capturas-capa4.mjs [url base] [carpeta]
import { chromium } from 'playwright-core'
import { mkdirSync } from 'node:fs'

const [url = 'http://localhost:5173', out = 'capturas/capa4_arte'] = process.argv.slice(2)
mkdirSync(out, { recursive: true })
const b = await chromium.launch({ channel: 'msedge' })
const errores = []
const tomas = [['colapso', 21300], ['colapso', 5778], ['tabla', 21300], ['vacio', 21300]]
await Promise.all([[1366, 768, 'pc'], [390, 844, 'celu']].map(async ([width, height, n]) => {
  const p = await b.newPage({ viewport: { width, height }, deviceScaleFactor: n === 'pc' ? 1 : 2 })
  p.on('pageerror', (e) => errores.push(`${n}: ${e.message}`)); p.on('console', (m) => m.type() === 'error' && errores.push(`${n}: ${m.text()}`))
  for (const [m, t] of tomas) {
    await p.goto(`${url}/src/capas/capa4/lamina/index.html?limpia&m=${m}&t=${t}`); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300)
    await p.screenshot({ path: `${out}/${m}-${t}K-${n}.png` })
    const sale = await p.evaluate(() => document.documentElement.scrollHeight > innerHeight || document.documentElement.scrollWidth > innerWidth)
    if (sale) errores.push(`${n} ${m}: la página scrollea`)
  }
}))
await b.close()
console.log(errores.length ? errores.join('\n') : 'sin errores')
