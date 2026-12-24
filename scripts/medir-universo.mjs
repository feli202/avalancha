// Capa 4, prompt 11: cuadros por segundo y memoria con la grilla en su tamaño máximo, contra la misma partida sin Expansión, en un celular emulado
// (390×844, densidad 3, CPU 4× más lenta) sobre un build. uso: npm run dev · npx vite build --outDir <carpeta> · node scripts/medir-universo.mjs <carpeta> [url dev] [solo el caso n, 0 a 3]
// Cuadros dibujados por segundo, el 5 % peor (ms entre cuadros), ms por segundo del worker, y memoria: de la página con sus workers, y de los procesos (página y GPU).
import { chromium } from 'playwright-core'
import { execFileSync } from 'node:child_process'
import { createServer } from 'node:http'
import { existsSync, readFileSync } from 'node:fs'
import { extname, join } from 'node:path'

const [dir, dev = 'http://localhost:5173', solo] = process.argv.slice(2), espera = (ms) => new Promise((r) => setTimeout(r, ms)), SEG = 3
const TIPOS = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' }
const srv = createServer((q, r) => { const f = join(dir, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html')); existsSync(f) ? r.writeHead(200, { 'content-type': TIPOS[extname(f)] ?? 'application/octet-stream', 'cross-origin-opener-policy': 'same-origin', 'cross-origin-embedder-policy': 'require-corp' }).end(readFileSync(f)) : r.writeHead(404).end() }).listen(8098)
const abrir = () => chromium.launch({ channel: 'msedge', args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--enable-blink-features=ForceEagerMeasureMemory'] })
let b = await abrir()

const p0 = await b.newPage(); await p0.goto(`${dev}/privacidad.html`)
const partidas = await p0.evaluate(async () => {
  const g = await import('/src/guardado/guardado.ts'), c = await import('/src/core/index.ts'), i = c.estadoInicial(), ui = {}
  for (const k of ['tienda', 'derrumbes', 'punado', 'anillos', 'compresion', 'cristales', 'capa3', 'capa4', 'c4_tabla', 'c4_nucleo', 'c4_familias', 'c4_vacio', 'c4_pi', 'c4_geometrias', 'c4_oscura', 'c4_apuntar', 'c4_colapso_solo', 'c4_expansion', 'guias']) ui[k] = true
  return [[0, 0], [0, 1e5], [4, 0], [4, 1e5]].map(([cifras, expansion]) => g.serializar({ guardadoEn: Date.now() + 6e5, vistos: ui, record: 0, beta: { codigo: 'ABCD2345', desde: 1.71e12 }, logros: {}, estado: { ...i, tiempoTotal: 9e5, infinitos: 2, granos: 3e6, caudal: 60,
    estrella: { ...i.estrella, encendida: true, colapsos: 9, masa: 4e6, masaTotal: 5e6, elementos: expansion ? 25 : 24, tRecord: 2e4, expansion, vacio: { ...i.estrella.vacio, cifras } }, fuego: { ...i.fuego, fundiciones: 3, tAct: 9e3, tMax: 1.2e4 } } }))
})
await b.close()

for (const [i, partida] of partidas.entries()) {
  if (solo && +solo !== i) continue
  b = await abrir() // un navegador por caso: la memoria de uno no ensucia al otro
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
  const nav = await b.newBrowserCDPSession(), MB = (x) => `${(x / 2 ** 20).toFixed(0)} MB`
  const memoria = async () => {
    const js = await p.evaluate(async () => (await performance.measureUserAgentSpecificMemory()).bytes), { processInfo } = await nav.send('SystemInfo.getProcessInfo'), de = (tipo) => processInfo.filter((x) => x.type === tipo).map((x) => x.id)
    const priv = (ids) => +execFileSync('powershell', ['-NoProfile', '-Command', `(Get-Process -Id ${ids.join(',')} | Measure-Object PrivateMemorySize64 -Sum).Sum`]).toString()
    return `${MB(js)} la página, procesos ${MB(priv(de('renderer')))} + GPU ${MB(priv(de('GPU')))}`
  }
  const lado = await p.evaluate(() => new Promise((r) => requestAnimationFrame(() => r(document.querySelector('canvas').width))))
  console.log(`${['cruz sin Expansión', 'cruz al máximo', 'radial sin Expansión', 'radial al máximo'][i].padEnd(21)} (lienzo ${lado} px)`); console.log(`  Arena     ${await medir()} | ${await memoria()}`)
  await p.locator('nav.capas .capa4').click(); console.log(`  Colapso   ${await medir()}`)
  if (i % 2) { await p.getByRole('button', { name: 'Expansión' }).click(); console.log(`  Expansión llenándose ${await medir()}`); await espera(9000); console.log(`  Expansión ya llena   ${await medir()} | ${await memoria()}`) }
  await b.close()
}
srv.close()
