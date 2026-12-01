// Limpieza de la Capa 2 (pulido/limpieza.md): todas las pantallas de la Capa 2 con una partida beta avanzada (la real de fin de
// la Capa 1 marcada beta y fuego de prueba): Arena, Motor (y sus tarjetas en el celular), Relicario resumen, Red, Estratos y Horno,
// Defectos, Escarcha y Automatización → Fuego. Edge headless por CDP, sin dependencias.
// uso: node scripts/capturas-limpieza.mjs url carpeta ancho alto [solo]
// Imprime el scroll de la página en cada pantalla y los errores de la consola.
import { spawn, spawnSync } from 'node:child_process'
import { writeFileSync, mkdirSync, rmSync } from 'node:fs'
import { resolve } from 'node:path'
import { tmpdir } from 'node:os'

const [url, out, W = '1366', H = '768'] = process.argv.slice(2)
mkdirSync(out, { recursive: true })
const perfil = resolve(tmpdir(), `avalancha-limpieza-${W}`) // perfil de Edge fuera del repo (cookies, sesiones)
rmSync(perfil, { recursive: true, force: true })
const puerto = 9500 + (+W % 97)
const edge = spawn('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', [
  '--headless=new', `--remote-debugging-port=${puerto}`, `--user-data-dir=${perfil}`, `--window-size=${W},${H}`, '--use-angle=d3d11', 'about:blank',
])
const espera = (ms) => new Promise((r) => setTimeout(r, ms))
let pag
for (let i = 0; i < 100 && !pag; i++) { await espera(300); try { pag = await (await fetch(`http://127.0.0.1:${puerto}/json/new?about:blank`, { method: 'PUT' })).json() } catch {} }
const ws = new WebSocket(pag.webSocketDebuggerUrl)
await new Promise((r) => (ws.onopen = r))
let id = 0
const pend = new Map(), errores = []
ws.onmessage = (m) => {
  const d = JSON.parse(m.data)
  if (d.id && pend.has(d.id)) { pend.get(d.id)(d); pend.delete(d.id) }
  if (d.method === 'Runtime.exceptionThrown') errores.push(d.params.exceptionDetails.exception?.description ?? d.params.exceptionDetails.text)
  if (d.method === 'Runtime.consoleAPICalled' && d.params.type === 'error') errores.push(d.params.args.map((a) => a.value ?? a.description).join(' '))
}
const cdp = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })) })
const ev = async (expr) => {
  const r = (await cdp('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true })).result
  if (r?.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text)
  return r?.result?.value
}
const foto = async (n) => writeFileSync(`${out}/${n}-${W}x${H}.png`, Buffer.from((await cdp('Page.captureScreenshot', { format: 'png' })).result.data, 'base64'))
const scroll = (n) => ev(`JSON.stringify({ alto: document.documentElement.scrollHeight - innerHeight, ancho: document.documentElement.scrollWidth - innerWidth })`).then((x) => console.log(`${W}x${H} ${n} scroll`, x))
const fps = (n) => ev(`new Promise((r) => { const t = []; let a = performance.now(); const f = (b) => { t.push(b - a); a = b; t.length < 90 ? requestAnimationFrame(f) : r(t) }; requestAnimationFrame(f) })`)
  .then((ms) => console.log(`${W}x${H} ${n} ms entre rAF (mediana)`, ms.sort((a, b) => a - b)[45].toFixed(1)))

await cdp('Runtime.enable'); await cdp('Page.enable')
await cdp('Emulation.setDeviceMetricsOverride', { width: +W, height: +H, deviceScaleFactor: +W < 768 ? 3 : 1, mobile: +W < 768 })
await cdp('Page.navigate', { url })
for (let i = 0; i < 60 && !(await ev(`!!document.querySelector('.titulo button')`)); i++) await espera(500)
await ev(`document.querySelector('.titulo input[type=checkbox]:checked')?.click()`) // sin estadísticas
await ev(`document.querySelector('.titulo button')?.click()`); await espera(900)
await ev(`document.querySelector('.titulo button')?.click()`); await espera(1200)
const modulo = (m) => `import(performance.getEntriesByType('resource').map((r) => r.name).find((n) => n.includes('/src/${m}')) ?? '/src/${m}')`
await ev(`${modulo('ui/ajustes.svelte.ts')}.then(({ ajustes }) => { ajustes.calma = false; ajustes.bateria = false; ajustes.reducirDestellos = false; window.__a = ajustes })`)
await ev(`Promise.all([${modulo('ui/juego.svelte.ts')}, ${modulo('guardado/guardado.ts')}, ${modulo('core/index.ts')}]).then(async ([{ juego: j }, g, c]) => {
  window.__j = j; window.__c = c
  const e = g.importar(await (await fetch('/docs/capa2/partidas/mi_partida_fin_capa1.txt')).text()).estado
  j.beta = { codigo: 'ABCDEFGH', desde: Date.now() }
  // Sin la cinemática del fin de la Capa 1 ni la Fundición automática (la partida está en 1e308): que no salte a la Arena.
  window.__e = { ...e, auto: { ...e.auto, fundicion: false } }
  j.vistos = { ...j.vistos, capa2: true, cristales: true }
  j.s = { ...window.__e, fuego: { ...e.fuego, fundiciones: 3, brasas: 5, brasasTotales: 12, nodos: ['estratos'] } }
})`)
await espera(1500)
await ev(`[...document.querySelectorAll('button')].find((b) => /Seguir|Continue/.test(b.textContent))?.click()`)
await espera(500)
const solo = process.argv[6]
// Partida avanzada: 400 Fundiciones, todo el fuego, Temple, Óptica, Escarcha eterna, cargas hechas y reliquias de varios niveles.
await ev(`(() => { const j = window.__j, c = window.__c, e = window.__e
  const piezas = [[1,'cauce',6],[2,'cascada',5],[3,'mutaciones',5],[4,'cauce',4],[5,'cascada',3],[6,'mutaciones',0],[7,'cauce',0]].map(([id, tipo, nivel]) => ({ id, tipo, nivel, foto: '', inf: id }))
  j.s = { ...e, auto: { ...e.auto, fundicion: false },
    relicario: { ...e.relicario, piezas, equipadas: [1, 2, 3], espera: [], pendiente: 0 },
    escarcha: { ...e.escarcha, abierta: true, esquirlas: 3e7, total: 9e7 },
    fuego: { ...e.fuego, fundiciones: 400, brasas: 2400, brasasTotales: 90000, nodos: [...c.NODOS_FUEGO], temple: 180, ciclos: 30, refrigerante: 6,
      horno: { ...e.fuego.horno, temperatura: 6, tiro: 3, crisol: 4, calor_latente: 3, templado: 5 }, optica: { lupa: 3, prisma: 2, espejo: 1, lente: 2 },
      cargas: [5, 4, 4, 3, 2, 1, 1, 1], tMax: 4200, compras: { geoda: 4 }, vidrio: window.__c.estadoInicial().fuego.vidrio.add(1e40) } }
  const teq = c.tEquilibrio(j.s)
  j.s = { ...j.s, fuego: { ...j.s.fuego, tAct: 0.8 * teq, pico: 0.8 * teq, valle: 0.3 * teq, alto: true } }
})()`)
await espera(800)
// Sin las guías de la primera vez ni el panel de debug (tapan lo que se quiere mirar).
const limpiar = () => ev(`(() => { window.__j.guias = []; for (const d of document.querySelectorAll('details')) if (/Debug/.test(d.textContent)) d.style.display = 'none' })()`)
const pant = async (capa, pantalla) => {
  await ev(`(() => { window.__j.capa = '${capa}'; ${pantalla ? `window.__j.pantalla = '${pantalla}'` : ''} })()`); await espera(400); await limpiar(); await espera(1400); await limpiar()
}
const toma = async (n) => { if (solo && !n.includes(solo)) return; await foto(n); await scroll(n) }
await pant('arena'); await toma('1-arena')
await pant('motor'); await toma('2-motor')
if (+W < 768 && (!solo || 'motor'.includes(solo))) {
  const k = await ev(`document.querySelectorAll('.motor .puntos button').length`)
  for (let i = 1; i < k; i++) { await ev(`document.querySelectorAll('.motor .puntos button')[${i}].click()`); await espera(700); await foto(`2-motor-tarjeta${i}`) }
}
await pant('cristalizacion', 'relicario'); await toma('3-relicario')
await pant('cristalizacion', 'red'); await toma('4-red')
await pant('cristalizacion', 'estratos'); await toma('5-estratos')
for (let i = 0; i < 8; i++) { await ev(`document.querySelector('.estratos .gema.paso[aria-label]:last-of-type')?.click()`); await espera(120) }
await ev(`[...document.querySelectorAll('.estratos button')].filter((b) => b.textContent.trim() === '↓')[0]?.click()`)
for (let i = 0; i < 9; i++) { await ev(`[...document.querySelectorAll('.estratos button')].find((b) => b.textContent.trim() === '↓')?.click()`); await espera(150) }
await espera(1200); await toma('6-horno')
await pant('cristalizacion', 'defectos'); await toma('7-defectos')
await pant('cristalizacion', 'escarcha'); await toma('8-escarcha')
await ev(`window.__a.pestanaAutomat = 'fuego'`); await pant('automatizacion'); await toma('9-automat')
console.log(`${W}x${H} errores`, JSON.stringify(errores))
spawnSync('taskkill', ['/pid', String(edge.pid), '/T', '/F'])
process.exit(0)
