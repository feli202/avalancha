// Skins de los Defectos sobre la pila: una captura por Defecto (dos con un segundo de diferencia, para ver que se mueve) y
// otra tanda con Reducir destellos. uso: node scripts/capturas-defectos.mjs http://localhost:5173 <carpeta> [ancho alto]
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
await ev(`document.querySelector('.titulo button')?.click()`); await espera(900)
await ev(`document.querySelector('.titulo button')?.click()`)
await espera(1200)
const modulo = (m) => `import(performance.getEntriesByType('resource').map((r) => r.name).find((n) => n.includes('/src/ui/${m}')) ?? '/src/ui/${m}')`
const DEFECTOS = ['vacancia', 'dislocacion', 'macla', 'impureza', 'fatiga', 'frontera', 'inclusion', 'vidrio']
const entrar = (id) => ev(`${modulo('juego.svelte.ts')}.then(({ juego: j }) => {
  const s = j.s
  j.s = { ...s, granos: 3e7, caudal: 1e6, tiempoCorrida: 1200, defectos: { ...s.defectos, actual: '${id}' } }
  j.capa = 'arena'; j.pantalla = 'arena'
})`)
await entrar('vacancia'); await espera(9000)
console.log(`${W}x${H} scroll`, await scroll())
for (const id of DEFECTOS) {
  await entrar(id); await espera(1500); await foto(`${id}-${W}`)
  await espera(1000); await foto(`${id}-${W}-b`)
}
await ev(`${modulo('ajustes.svelte.ts')}.then(({ ajustes }) => { ajustes.reducirDestellos = true })`)
for (const id of DEFECTOS) { await entrar(id); await espera(1200); await foto(`${id}-${W}-reducido`) }
console.log('errores', JSON.stringify(errores))
await cdp('Browser.close'); edge.kill(); process.exit(0)
