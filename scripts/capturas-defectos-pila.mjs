// Desafíos de Defecto con una partida avanzada (mitad de la Capa 1 + Lecho infinito, "Comprimir sola al llegar a la meta"
// tildada): entra a cada Defecto por la interfaz y mira que la ráfaga de compresiones de la entrada termine, que la pila crezca
// y que la skin se vea. Captura a 1 s (en la ráfaga) y a 7 s, también con Reducir destellos.
// uso: node scripts/capturas-defectos-pila.mjs url carpeta ancho alto [perfil]
import { spawn } from 'node:child_process'
import { writeFileSync, mkdirSync, rmSync } from 'node:fs'
import { resolve } from 'node:path'

const [url, out, W = '1366', H = '768', perfil = resolve(out, 'perfil')] = process.argv.slice(2)
mkdirSync(out, { recursive: true })
rmSync(perfil, { recursive: true, force: true })
const edge = spawn('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', [
  '--headless=new', '--remote-debugging-port=9338', `--user-data-dir=${perfil}`, `--window-size=${W},${H}`, '--use-angle=d3d11', 'about:blank',
])
const espera = (ms) => new Promise((r) => setTimeout(r, ms))
let pag
for (let i = 0; i < 100 && !pag; i++) { await espera(300); try { pag = await (await fetch('http://127.0.0.1:9338/json/new?about:blank', { method: 'PUT' })).json() } catch {} }
const ws = new WebSocket(pag.webSocketDebuggerUrl)
await new Promise((r) => (ws.onopen = r))
let id = 0
const pend = new Map(), errores = []
ws.onmessage = (m) => {
  const d = JSON.parse(m.data)
  if (d.id && pend.has(d.id)) { pend.get(d.id)(d); pend.delete(d.id) }
  if (d.method === 'Runtime.exceptionThrown') errores.push(d.params.exceptionDetails.exception?.description ?? d.params.exceptionDetails.text)
  if (d.method === 'Runtime.consoleAPICalled' && ['error', 'warning'].includes(d.params.type)) errores.push(d.params.args.map((a) => a.value ?? a.description).join(' '))
}
const cdp = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })) })
const ev = async (expr) => {
  const r = (await cdp('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true })).result
  if (r?.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text)
  return r?.result?.value
}
const foto = async (n) => writeFileSync(`${out}/${n}-${W}x${H}.png`, Buffer.from((await cdp('Page.captureScreenshot', { format: "png" })).result.data, 'base64'))

await cdp('Runtime.enable'); await cdp('Page.enable')
await cdp('Emulation.setDeviceMetricsOverride', { width: +W, height: +H, deviceScaleFactor: +W < 768 ? 2 : 1, mobile: +W < 768 })
await cdp('Page.navigate', { url })
for (let i = 0; i < 60 && !(await ev(`!!document.querySelector('.titulo button')`)); i++) await espera(500)
await ev(`document.querySelector('.titulo input[type=checkbox]')?.click()`)
await ev(`document.querySelector('.titulo button')?.click()`); await espera(900)
await ev(`document.querySelector('.titulo button')?.click()`)
await espera(1500)
const modulo = (m) => `import(performance.getEntriesByType('resource').map((r) => r.name).find((n) => n.includes('/src/ui/${m}')) ?? '/src/ui/${m}')`
await ev(`${modulo('juego.svelte.ts')}.then(async ({ reemplazarPartida }) => {
  const g = await import('/src/guardado/guardado.ts')
  const p = g.deserializar(await (await fetch('/tests/fixtures/mitad_capa1.json')).text())
  p.guardadoEn = Date.now()
  reemplazarPartida(p)
})`)
await espera(2500)
for (let i = 0; i < 60 && !(await ev(`!!document.querySelector('.titulo button')`)); i++) await espera(500)
await ev(`document.querySelector('.titulo button')?.click()`)
await espera(3500)
await ev(`${modulo('juego.svelte.ts')}.then((m) => { window.__m = m; window.__j = m.juego; window.__base = m.juego.s; m.juego.panel = null })`)
const DEFECTOS = ['vacancia', 'dislocacion', 'macla', 'impureza', 'fatiga', 'frontera', 'inclusion', 'vidrio']
// Sale del Defecto anterior y deja la partida lista para entrar a `id` (los anteriores hechos, sus requisitos, Lecho infinito).
// Vuelve a cargar la partida cada vez: así no arrastra lo del Defecto anterior.
const preparar = (id) => ev(`(() => {
  if (__j.s.defectos.actual) __m.abandonarDefectoYa()
  const s = { ...window.__base, energia: __j.s.energia.constructor.fromNumber(0) }, L = ${JSON.stringify(DEFECTOS)}
  __j.s = { ...s, red: { ...s.red, defectos: 4, defectos2: 4 }, estratos: { ...s.estratos, abiertos: 8 },
    ...(L.indexOf('${id}') >= 4 && { cristalesTotales: new (s.cristales.constructor)('1e160') }), // requisito de Defectos II
    auto: { ...s.auto, compresion_auto: true }, automat: { ...s.automat, compresion: { modo: 'umbral', segundos: 0 } },
    defectos: { ...s.defectos, completos: L.slice(0, L.indexOf('${id}')), actual: '' },
    fuego: { ...s.fuego, fundiciones: 1, nodos: ['sedimentacion'] } }
  // Vacancia (meta 1e237) con esta partida se gana al instante: para verla adentro, una partida de ~2,6 h (Memoria 3) a ×15.
  if ('${id}' === 'vacancia') {
    const red = Object.fromEntries(Object.keys(s.red).map((k) => [k, 0]))
    __j.s = { ...__j.s, red: { ...red, memoria: 3, defectos: 1, sedimentacion: 1 }, mutaciones: { caudal: 0, colores: 0, expansion: 0, cascada: 0 }, fuego: s.fuego }
  }
  __j.velocidad = '${id}' === 'vacancia' ? 15 : 1
  __m.entrarDefectoYa('${id}')
  __j.panel = null
  return __j.s.defectos.actual
})()`)
const estado = () => ev(`JSON.stringify({ d: __j.s.defectos.actual, c: __j.s.compresiones, E: Math.round(__j.s.energia.log10()), g: Math.round(__j.s.granos), r: document.querySelector('.rafaga, [class*=seguidas]')?.textContent ?? '' })`)
const resumen = {}
async function tanda(sufijo) {
  for (const id of DEFECTOS) {
    const entro = await preparar(id)
    const linea = [await estado()]
    await espera(1000); await foto(`${id}-1s${sufijo}`); linea.push(await estado())
    await espera(3000); linea.push(await estado())
    await espera(3000); await foto(`${id}-7s${sufijo}`); linea.push(await estado())
    resumen[id + sufijo] = { entro, linea: linea.map((x) => JSON.parse(x)) }
    console.log(id + sufijo, entro, linea.join(' '))
  }
}
await tanda('')
await ev(`${modulo('ajustes.svelte.ts')}.then(({ ajustes }) => { ajustes.reducirDestellos = true })`)
await tanda('-reducido')
// Ritmo de cuadros de la página con la pila en un Defecto (headless: sin vsync, es solo una idea).
const fps = await ev(`new Promise((r) => { let n = 0; const t0 = performance.now(); const f = () => { n++; performance.now() - t0 < 2000 ? requestAnimationFrame(f) : r(Math.round(n / 2)) }; requestAnimationFrame(f) })`)
console.log('scroll', await ev(`JSON.stringify([document.documentElement.scrollHeight - innerHeight, document.documentElement.scrollWidth - innerWidth])`), 'rAF/s', fps)
writeFileSync(`${out}/resumen-${W}x${H}.json`, JSON.stringify(resumen, null, 1))
console.log('errores', JSON.stringify(errores))
await cdp('Browser.close'); edge.kill(); process.exit(0)
