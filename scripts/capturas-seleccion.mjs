// Selección del estrato: el salto de los granos (cuadros durante la animación), el brillo y la lluvia. uso: node scripts/capturas-seleccion.mjs url carpeta ancho alto
// (base: capturas-estratos.mjs) Bloque 11: capturas de la pantalla de Estratos en 2D (Edge headless por CDP, sin dependencias).
// uso: node scripts/capturas-estratos.mjs http://localhost:5173 <carpeta> [ancho alto]
// Estado: 3 estratos abiertos con granos (el 1 al tope), Cristales para abrir el 4; captura, abre el 4 (roca que se rompe),
// cambia la paleta y captura de nuevo. Imprime si hay scroll de página y los errores de la consola.
import { spawn } from 'node:child_process'
import { writeFileSync, mkdirSync, rmSync } from 'node:fs'
import { resolve } from 'node:path'

const [url, out, W = '1366', H = '768'] = process.argv.slice(2)
mkdirSync(out, { recursive: true })
rmSync(resolve(out, 'perfil'), { recursive: true, force: true }) // partida limpia: sin el cartel de "mientras no estabas"
const edge = spawn('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', [
  '--headless=new', '--remote-debugging-port=9336', `--user-data-dir=${resolve(out, 'perfil')}`, `--window-size=${W},${H}`, '--use-angle=d3d11', 'about:blank',
])
const espera = (ms) => new Promise((r) => setTimeout(r, ms))
let pag
for (let i = 0; i < 100 && !pag; i++) { await espera(300); try { pag = await (await fetch('http://127.0.0.1:9336/json/new?about:blank', { method: 'PUT' })).json() } catch {} }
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
const foto = async (n) => writeFileSync(`${out}/${n}.png`, Buffer.from((await cdp('Page.captureScreenshot', { format: 'png' })).result.data, 'base64'))
const scroll = () => ev(`JSON.stringify({ alto: document.documentElement.scrollHeight - innerHeight, ancho: document.documentElement.scrollWidth - innerWidth })`)

await cdp('Runtime.enable'); await cdp('Page.enable')
await cdp('Emulation.setDeviceMetricsOverride', { width: +W, height: +H, deviceScaleFactor: +W < 768 ? 3 : 1, mobile: +W < 768 })
await cdp('Page.navigate', { url })
for (let i = 0; i < 60 && !(await ev(`!!document.querySelector('.titulo button')`)); i++) await espera(500)
console.log(await ev(`location.href + ' ' + document.body.innerHTML.length`))
await ev(`document.querySelector('.titulo button')?.click()`); await espera(900)
await ev(`document.querySelector('.titulo button')?.click()`)
await espera(1200)
const modulo = (m) => `import(performance.getEntriesByType('resource').map((r) => r.name).find((n) => n.includes('/src/ui/${m}')) ?? '/src/ui/${m}')`
await ev(`${modulo('juego.svelte.ts')}.then(({ juego: j }) => {
  window.__j = j
  const s = j.s, D = s.cristales.constructor
  j.vistos = { ...j.vistos, cristales: true }
  j.s = { ...s, infinitos: 3, granos: 600000, caudal: 12, cristales: new D('2e7'), cristalesTotales: new D('3e7'),
    red: { ...s.red, estratos: 3 }, fuego: { ...s.fuego, nodos: [...s.fuego.nodos, 'estratos'] }, estratos: { abiertos: 5, s: [13, 11.5, 9.4, 7, 4.2, 0, 0, 0], perm: [6, 3, 1, 1, 0, 0, 0, 0], pres: [4, 2, 0, 0, 0, 0, 0, 0] } }
  j.capa = 'cristalizacion'; j.pantalla = 'estratos'
})`)
await espera(3500)
console.log(`${W}x${H} scroll`, await scroll())
const paso = (n) => ev(`[...document.querySelectorAll('.estratos .paso')].at(${n < 0 ? -1 : 0}).click()`)
await foto(`a-foco1-${W}`)
await paso(-1); await espera(40); await foto(`b-salto-a-${W}`)
await espera(120); await foto(`c-salto-b-${W}`)
await espera(150); await foto(`d-salto-c-${W}`)
await espera(1400); await foto(`e-brillo2-${W}`)
// fps y ms por cuadro con el brillo y un salto en medio (el salto dura 0,56 s)
console.log('fps', await ev(`new Promise((r) => { let n = 0, peor = 0, u = performance.now(); const t0 = u
  const f = (t) => { n++; peor = Math.max(peor, t - u); u = t; if (t - t0 < 2000) requestAnimationFrame(f); else r(JSON.stringify({ fps: Math.round(n / ((t - t0) / 1000)), peorMs: Math.round(peor) })) }
  requestAnimationFrame(f); setTimeout(() => [...document.querySelectorAll('.estratos .paso')].at(0).click(), 500) })`))
await paso(-1); await paso(-1); await espera(250); await foto(`f-salto4-${W}`)
await espera(1600); await foto(`g-brillo4-${W}`)
for (let i = 0; i < 5; i++) await paso(-1)
await espera(300); await foto(`h-horno-${W}`)
await ev(`${modulo('ajustes.svelte.ts')}.then(({ ajustes }) => { ajustes.reducirDestellos = true })`).catch(() => {})
for (let i = 0; i < 6; i++) await paso(0)
await espera(200); await foto(`i-reducido-${W}`)
console.log('errores', JSON.stringify(errores))
await cdp('Browser.close'); edge.kill(); process.exit(0)
