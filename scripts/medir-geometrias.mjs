// Capa 4, prompt 8: cuadros por segundo de cada geometría de la pila en un celular emulado (390×844, densidad 3, CPU 4× más lenta) sobre un build.
// uso: npm run dev · npx vite build --outDir <carpeta> · node scripts/medir-geometrias.mjs <carpeta> [url dev]
// Por geometría y escena: cuadros dibujados por segundo, el 5 % peor (ms entre cuadros) y cuánto trabaja el worker de la pila (ms por segundo).
import { chromium } from 'playwright-core'
import { createServer } from 'node:http'
import { existsSync, readFileSync } from 'node:fs'
import { extname, join } from 'node:path'

const [dir, dev = 'http://localhost:5173'] = process.argv.slice(2), espera = (ms) => new Promise((r) => setTimeout(r, ms)), SEG = 3
const TIPOS = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' }
const srv = createServer((q, r) => { const f = join(dir, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html')); existsSync(f) ? r.writeHead(200, { 'content-type': TIPOS[extname(f)] ?? 'application/octet-stream' }).end(readFileSync(f)) : r.writeHead(404).end() }).listen(8098)
const b = await chromium.launch({ channel: 'msedge', args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] })

const p0 = await b.newPage(); await p0.goto(`${dev}/privacidad.html`)
const partidas = await p0.evaluate(async () => {
  const g = await import('/src/guardado/guardado.ts'), c = await import('/src/core/index.ts'), i = c.estadoInicial(), ui = {}
  for (const k of ['tienda', 'derrumbes', 'punado', 'anillos', 'compresion', 'cristales', 'capa3', 'capa4', 'c4_tabla', 'c4_nucleo', 'c4_familias', 'c4_vacio', 'c4_pi', 'c4_geometrias', 'guias']) ui[k] = true
  return [0, 1, 2, 3, 4].map((cifras) => g.serializar({ guardadoEn: Date.now() + 6e5, vistos: ui, record: 0, beta: { codigo: 'ABCD2345', desde: 1.71e12 }, logros: {}, estado: { ...i, tiempoTotal: 9e5, infinitos: 2, granos: 3e6, caudal: 60,
    estrella: { ...i.estrella, encendida: true, colapsos: 9, masa: 240, masaTotal: 900, elementos: 11, tRecord: 2e4, vacio: { ...i.estrella.vacio, cifras } }, fuego: { ...i.fuego, fundiciones: 3, tAct: 9e3, tMax: 1.2e4 } } }))
})
await p0.close()

for (const [i, partida] of partidas.entries()) {
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, serviceWorkers: 'block', locale: 'es-AR' }), p = await ctx.newPage()
  p.on('pageerror', (e) => console.log('ERROR', e.message))
  await p.addInitScript(([t]) => {
    if (location.pathname !== '/') return
    localStorage.setItem('avalancha.guardado', t); localStorage.setItem('avalancha.instalar', '1'); localStorage.setItem('avalancha.ajustes', JSON.stringify({ estadisticas: false, estadisticasElegidas: true }))
    const m = (window.__m = { cuadros: [], worker: 0 }), o = WebGL2RenderingContext.prototype.drawArrays
    let en = -1
    const raf = window.requestAnimationFrame.bind(window); let ahora = 0
    window.requestAnimationFrame = (f) => raf((x) => { ahora = x; f(x) })
    WebGL2RenderingContext.prototype.drawArrays = function (...a) { if (ahora !== en) m.cuadros.push((en = ahora)); return o.apply(this, a) }
    const W = window.Worker
    window.Worker = class extends W { constructor(...a) { super(...a); this.addEventListener('message', (e) => { if (typeof e.data?.ms === 'number') m.worker += e.data.ms }) } }
  }, [partida])
  await p.goto('http://localhost:8098/'); await p.getByRole('button', { name: 'Continuar' }).click(); await espera(2500)
  const cdp = await ctx.newCDPSession(p); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 })
  const medir = async () => {
    await espera(700); await p.evaluate(() => { __m.cuadros.length = 0; __m.worker = 0 }); await espera(SEG * 1000)
    return p.evaluate((s) => { const c = __m.cuadros, d = c.slice(1).map((x, k) => x - c[k]).sort((a, b) => a - b); return `${((1000 * d.length) / ((c.at(-1) - c[0]) || 1)).toFixed(0).padStart(3)} fps, peor 5 % ${(d[Math.floor(d.length * 0.95)] ?? 0).toFixed(0).padStart(3)} ms, worker ${(__m.worker / s).toFixed(0).padStart(3)} ms/s` }, SEG)
  }
  const arena = await medir()
  await p.locator('nav.capas .capa4').click(); const colapso = await medir()
  await p.getByRole('button', { name: 'Vacío' }).click(); await espera(500); await p.locator('.puerta .gema').click(); const vacio = await medir()
  console.log(`${['cruz', 'espiral', 'hexagonal', 'diagonal', 'radial'][i].padEnd(10)} Arena ${arena} | Colapso ${colapso} | Vacío ${vacio}`)
  await ctx.close()
}
await b.close(); srv.close()
