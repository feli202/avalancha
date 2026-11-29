// Motor de Brasas (beta): capturas del fuego, las placas que se cierran y las chispas, en una partida nueva con la marca de
// beta y una Fundición. Edge headless por CDP, sin dependencias. uso: node scripts/capturas-motor.mjs url carpeta ancho alto [brasas] [nodos]
// Saca: abierto, cerrándose, el golpe (chispas), cerrado, con Reducir destellos y con Reducir movimiento. Imprime los ms por
// cuadro medidos con requestAnimationFrame y los errores de la consola.
import { spawn } from 'node:child_process'
import { writeFileSync, mkdirSync, rmSync } from 'node:fs'
import { resolve } from 'node:path'

const [url, out, W = '1366', H = '768', brasas = '1500', nodos = 'estratos,frio,engarces'] = process.argv.slice(2)
mkdirSync(out, { recursive: true })
rmSync(resolve(out, 'perfil'), { recursive: true, force: true })
const edge = spawn('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', [
  '--headless=new', '--remote-debugging-port=9337', `--user-data-dir=${resolve(out, 'perfil')}`, `--window-size=${W},${H}`, '--use-angle=d3d11', 'about:blank',
])
const espera = (ms) => new Promise((r) => setTimeout(r, ms))
let pag
for (let i = 0; i < 100 && !pag; i++) { await espera(300); try { pag = await (await fetch('http://127.0.0.1:9337/json/new?about:blank', { method: 'PUT' })).json() } catch {} }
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

await cdp('Runtime.enable'); await cdp('Page.enable')
await cdp('Emulation.setDeviceMetricsOverride', { width: +W, height: +H, deviceScaleFactor: +W < 768 ? 3 : 1, mobile: +W < 768 })
await cdp('Page.navigate', { url })
for (let i = 0; i < 60 && !(await ev(`!!document.querySelector('.titulo button')`)); i++) await espera(500)
await ev(`document.querySelector('.titulo button')?.click()`); await espera(900)
await ev(`document.querySelector('.titulo button')?.click()`); await espera(1200)
const modulo = (m) => `import(performance.getEntriesByType('resource').map((r) => r.name).find((n) => n.includes('/src/ui/${m}')) ?? '/src/ui/${m}')`
await ev(`${modulo('ajustes.svelte.ts')}.then(({ ajustes }) => { ajustes.calma = false; ajustes.bateria = false; ajustes.reducirDestellos = false })`)
await ev(`${modulo('juego.svelte.ts')}.then(({ juego: j }) => {
  window.__j = j
  j.beta = { codigo: 'ABCDEFGH', desde: Date.now() }
  j.s = { ...j.s, fuego: { ...j.s.fuego, fundiciones: 1, brasas: ${+brasas}, brasasTotales: ${+brasas}, nodos: '${nodos}'.split(',').filter(Boolean) } }
  j.capa = 'motor'
})`)
await espera(2500)
await ev(`document.querySelectorAll('.avisos, [role=status]').forEach((e) => e.style.display = 'none')`).catch(() => {})
console.log(`${W}x${H} scroll`, await ev(`JSON.stringify({ alto: document.documentElement.scrollHeight - innerHeight, ancho: document.documentElement.scrollWidth - innerWidth, gl: !!document.querySelector('canvas.gl') })`))
// Fotos a lo largo de un ciclo entero (≤ 7,5 s): cada 0,25 s, y se guardan las que caen abiertas, cerrándose, en el golpe y cerradas.
const ms = await ev(`new Promise((r) => { const t = []; let a = performance.now(); const f = (b) => { t.push(b - a); a = b; t.length < 90 ? requestAnimationFrame(f) : r(t) }; requestAnimationFrame(f) })`)
console.log('ms entre rAF (mediana)', ms.sort((a, b) => a - b)[45].toFixed(1))
const vib = () => ev(`new Promise((r) => { let m = 0; const c = document.querySelector('.circulo'); const f = () => { const x = c.style.transform.replace(/[^0-9.,-]/g, '').split(',').map((v) => Math.abs(+v || 0)); m = Math.max(m, ...x) }; const i = setInterval(f, 20); setTimeout(() => { clearInterval(i); r(m) }, 8000) })`)
for (let k = 0; k < 32; k++) { await foto(`ciclo${String(k).padStart(2, '0')}`); await espera(250) }
console.log('vibración máx en un ciclo (px)', await vib())
await ev(`${modulo('ajustes.svelte.ts')}.then(({ ajustes }) => { ajustes.calma = true })`)
console.log('vibración máx con Reducir destellos (px)', await vib())
for (let k = 0; k < 4; k++) { await espera(1500); await foto(`calma${k}`) }
await ev(`${modulo('ajustes.svelte.ts')}.then(({ ajustes }) => { ajustes.reducirDestellos = true })`)
await espera(800); await foto('quieto')
console.log('vibración con Reducir movimiento (px)', await vib())
console.log('errores', JSON.stringify(errores))
await cdp('Browser.close'); edge.kill(); process.exit(0)
