// Destellos por segundo de las escenas vivas de la Capa 4, con la cuenta de WCAG 2.3.1 de medir-destellos.mjs (máximo permitido: 3).
// uso: npm run dev · node scripts/medir-destellos-capa4.mjs [url base] [escena,escena…]   Sale con error si alguna se pasa con "Reducir destellos" (viene puesto); sin él, solo se informa.
import { chromium } from 'playwright-core'
import { readFileSync } from 'node:fs'

const [url = 'http://localhost:5173', solo] = process.argv.slice(2)
const ANALIZAR = readFileSync('scripts/medir-destellos.mjs', 'utf8').match(/const ANALIZAR = `([\s\S]*?)`\r?\n/)[1]
const espera = (ms) => new Promise((r) => setTimeout(r, ms))
// Se achica promediando ('high'): WCAG no cuenta el dibujo fino y parejo de menos de 0,1° (3,4 px), y sin promediar una celda de 2 px parpadea sola.
// Un cuadro son varios dibujos (la tela y la estrella): se copia una vez, al terminar el cuadro, sobre negro como en la pantalla.
const SONDA = `(() => {
  const R = window.__r = { grabar: false, t: [], lum: [], w: 0, h: 0, celda: 4 }, lin = Array.from({ length: 256 }, (_, i) => { const x = i / 255; return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4 })
  let cx, listo = false
  const o = WebGL2RenderingContext.prototype.drawArrays
  WebGL2RenderingContext.prototype.drawArrays = function (...a) {
    o.apply(this, a)
    const c = this.canvas
    if (!R.grabar || listo || this.getParameter(this.FRAMEBUFFER_BINDING) !== null || !(c instanceof HTMLCanvasElement) || c.classList.contains('marco') || !c.closest(R.donde)) return
    listo = true
    queueMicrotask(() => {
      listo = false
      const r = c.getBoundingClientRect(), w = Math.round(r.width / R.celda), h = Math.round(r.height / R.celda)
      if (!w || !h) return
      if (!cx || R.w !== w || R.h !== h) { cx = new OffscreenCanvas(w, h).getContext('2d', { willReadFrequently: true }); cx.imageSmoothingQuality = 'high'; R.w = w; R.h = h; R.t = []; R.lum = [] }
      cx.fillStyle = '#000'; cx.fillRect(0, 0, w, h); cx.drawImage(c, 0, 0, w, h)
      const p = cx.getImageData(0, 0, w, h).data, l = new Uint8Array(w * h)
      for (let i = 0; i < l.length; i++) l[i] = Math.round(255 * (0.2126 * lin[p[4 * i]] + 0.7152 * lin[p[4 * i + 1]] + 0.0722 * lin[p[4 * i + 2]]))
      R.t.push(performance.now()); R.lum.push(l)
    })
  }
})()`
const adentro = (cifras) => ['vacio', { cifras, adentro: true, reloj: 400, total: 20, niveles: { granos: 5, seguido: 5, lugar: 5 } }]
const ESCENAS = {
  'vacio-cruz': adentro(0), 'vacio-espiral': adentro(1), 'vacio-hexagonal': adentro(2), 'vacio-diagonal': adentro(3), 'vacio-radial': adentro(4),
  'vacio-recien': ['vacio', { cifras: 4, adentro: true }],
  'vacio-suelta': [...adentro(4), (s) => ({ ...s, estrella: { ...s.estrella, vacio: { ...s.estrella.vacio, pico: 5 } } })],
  antiarena: ['antiarena', { cifras: 4 }, (s) => ({ ...s, estrella: { ...s.estrella, antiarena: { ...s.estrella.antiarena, antigranos: 0, centro: 60 } } })],
  expansion: ['expansion', { cifras: 4 }], espacio: ['espacio', { cifras: 4 }, (s) => ({ ...s, estrella: { ...s.estrella, espacio: { ...s.estrella.espacio, reloj: 0 } } })],
  // La cámara: la pila llena pasa a valer ×10 (salto de escala); `entrada`, desde el título, va siempre.
  'arena-escala': ['arena', { cifras: 0 }, (s) => ({ ...s, granos: s.granos * 10 })],
  arena: ['arena', { cifras: 4 }], 'arena-espiral': ['arena', { cifras: 1 }], 'arena-cruz': ['arena', { cifras: 0 }], colapso: ['colapso', { cifras: 4 }],
}
const b = await chromium.launch({ channel: 'msedge', args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] })
const pasados = []
/** Con `partida` (texto de un guardado) no hay Capa 4: solo la entrada y 8 s de su Arena, con las Compresiones y los Infinitos automáticos. */
async function medir(modo, ajustes, lista, partida) {
  const p = await (await b.newContext({ viewport: { width: 1366, height: 768 }, serviceWorkers: 'block', locale: 'es-AR' })).newPage()
  await p.addInitScript(SONDA)
  const contar = async (n) => {
    const r = await p.evaluate(`(__r.grabar = false, __r.t.length > 2 ? ${ANALIZAR} : { destellosPorSeg: 0, dibujosPorSeg: 0 })`)
    if (r.destellosPorSeg > 3 && modo !== 'sin-calma') pasados.push(`${modo} ${n}`)
    console.log(`${modo.padEnd(9)} ${n.padEnd(16)} ${String(r.destellosPorSeg).padStart(4)} destellos/s   área ${r.peorAreaSimultanea ?? 0}   ${r.dibujosPorSeg} cuadros/s`)
  }
  await p.goto(`${url}/privacidad.html`)
  await p.evaluate(async ([aj, partida]) => {
    const g = await import('/src/guardado/guardado.ts'), c = await import('/src/core/index.ts'), i = c.estadoInicial()
    localStorage.setItem('avalancha.ajustes', JSON.stringify({ estadisticas: false, estadisticasElegidas: true, ...aj }))
    if (partida) return localStorage.setItem('avalancha.guardado', g.serializar({ ...g.deserializar(partida), guardadoEn: Date.now() }))
    localStorage.setItem('avalancha.guardado', g.serializar({ guardadoEn: Date.now(), record: 0, logros: {}, beta: { codigo: 'ABCD2345', desde: 1 }, vistos: { guias: true, tienda: true, derrumbes: true, punado: true, cristales: true, capa3: true, capa4: true },
      estado: { ...i, tiempoTotal: 9e5, granos: 3e6, caudal: 14, fuego: { ...i.fuego, tAct: 9e3, tMax: 1e4 }, estrella: { ...i.estrella, encendida: true, colapsos: 20, masa: 1e6, masaTotal: 1e7, elementos: 25, expansion: 3e3, tVuelta: 2e6 } } }))
  }, [ajustes, partida])
  await p.goto(url, { waitUntil: 'domcontentloaded' })
  const continuar = p.getByRole('button', { name: 'Continuar' })
  await continuar.waitFor(); await espera(1000)
  await p.evaluate(() => { __r.donde = '.pila'; __r.t = []; __r.lum = []; __r.grabar = true })
  await continuar.click(); await espera(2500)
  await contar('entrada')
  await p.evaluate(async () => { window.J = (await import(performance.getEntriesByType('resource').find((e) => /ui\/juego\.svelte\.ts/.test(e.name)).name)).juego; setInterval(() => (J.guias = []), 100); J.panel = J.ausencia = null })
  if (partida) { await p.evaluate(() => { J.capa = 'arena'; __r.t = []; __r.lum = []; __r.grabar = true }); await espera(8000); return contar('rafaga') }
  for (const n of lista) {
    const [donde, vacio, golpe] = ESCENAS[n]
    // Se graba desde que se abre: la pila llenándose también cuenta.
    await p.evaluate(([d, v]) => {
      const base = { segundos: 0, reloj: 0, total: 0, pico: 0, gastado: 0, niveles: { granos: 0, seguido: 0, lugar: 0 }, adentro: false }
      J.capa = 'automatizacion'; J.s = { ...J.s, estrella: { ...J.s.estrella, vacio: { ...J.s.estrella.vacio, ...base, ...v } } }
      __r.donde = d === 'arena' ? '.pila' : 'main.capa4'; __r.t = []; __r.lum = []; __r.grabar = true
      setTimeout(() => { if (d === 'arena') J.capa = d; else { J.sistema = d; J.capa = 'capa4' } }, 100)
    }, [donde, vacio])
    await espera(2000)
    if (golpe) await p.evaluate((f) => (J.s = eval(f)(J.s)), golpe.toString())
    await espera(3000)
    await contar(n)
  }
}
const lista = solo ? solo.split(',') : Object.keys(ESCENAS)
if (!solo || solo === 'rafaga') await medir('normal', { calma: true, bateria: false }, [], readFileSync('tests/fixtures/mitad_capa2.json', 'utf8'))
if (solo !== 'rafaga') await Promise.all([medir('normal', { calma: true, bateria: false }, lista), medir('sin-calma', { calma: false, bateria: false }, lista), medir('ahorro', { calma: true, bateria: true }, lista)])
await b.close()
console.log(pasados.length ? `MÁS DE 3 DESTELLOS POR SEGUNDO: ${pasados.join(', ')}` : 'ninguna pasa de 3 destellos por segundo')
process.exit(pasados.length ? 1 : 0)
