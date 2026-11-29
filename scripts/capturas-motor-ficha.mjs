// Motor (beta): la ficha de los íconos cerrados del anillo. Edge headless por CDP, sin dependencias (base: capturas-foco.mjs).
// uso: node scripts/capturas-motor-ficha.mjs http://localhost:5173 <carpeta> [ancho alto]
// Partida beta en la primera vuelta: 3 Brasas, nodo Estratos nv2, Frío nv4, Engarces nv1, ningún fuego encendido. Con mouse
// (PC) pasa por cada ícono cerrado; en celular (< 768 px) los toca con el dedo. Después, con Reducir destellos. Imprime si la
// página scrollea, si la ficha se sale de la ventana y los errores de la consola.
import { spawn } from 'node:child_process'
import { writeFileSync, mkdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const [url, out, W = '1366', H = '768'] = process.argv.slice(2)
const cel = +W < 768
mkdirSync(out, { recursive: true })
const perfil = join(tmpdir(), `avalancha-ficha-${Date.now()}`) // partida limpia en cada corrida
const edge = spawn('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', [
  '--headless=new', '--remote-debugging-port=9337', `--user-data-dir=${perfil}`, `--window-size=${W},${H}`, '--use-angle=d3d11', 'about:blank',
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
  if (d.method === 'Runtime.consoleAPICalled' && ['error', 'warning'].includes(d.params.type)) errores.push(d.params.args.map((a) => a.value ?? a.description).join(' '))
}
const cdp = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })) })
const ev = async (expr) => {
  const r = (await cdp('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true })).result
  if (r?.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text)
  return r?.result?.value
}
const foto = async (n) => writeFileSync(`${out}/${n}.png`, Buffer.from((await cdp('Page.captureScreenshot', { format: 'png' })).result.data, 'base64'))

await cdp('Runtime.enable'); await cdp('Page.enable')
await cdp('Emulation.setDeviceMetricsOverride', { width: +W, height: +H, deviceScaleFactor: cel ? 3 : 1, mobile: cel })
if (cel) await cdp('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 })
await cdp('Page.navigate', { url })
for (let i = 0; i < 60 && !(await ev(`!!document.querySelector('.titulo button')`)); i++) await espera(500)
await ev(`document.querySelector('.titulo button')?.click()`); await espera(900)
await ev(`document.querySelector('.titulo button')?.click()`); await espera(1200)
const modulo = (m) => `import(performance.getEntriesByType('resource').map((r) => r.name).find((n) => n.includes('/src/ui/${m}')) ?? '/src/ui/${m}')`
await ev(`${modulo('juego.svelte.ts')}.then(({ juego: j }) => {
  const s = j.s
  j.beta = { codigo: 'PRUEBA23', desde: 1.7e12 }
  j.s = { ...s, infinitos: 3, red: { ...s.red, memoria: 4, estratos: 2, frio: 4, engarces: 1 }, fuego: { ...s.fuego, fundiciones: 1, brasas: 3, brasasTotales: 32, nodos: [] } }
  j.capa = 'motor'
})`)
await ev(`document.querySelectorAll('details').forEach((d) => (d.style.display = 'none'))`) // el panel de debug tapa el anillo en 360
await espera(2500)

const centro = (k) => ev(`(() => { const g = [...document.querySelectorAll('.enchufe.cerrado')].find((g) => g.getAttribute('aria-label').startsWith('${k}')); const r = g.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2] })()`)
async function mirar(k) {
  const [x, y] = await centro(k)
  if (cel) {
    await cdp('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] })
    await cdp('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
  } else {
    await cdp('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 5, y: 5 }); await espera(100)
    await cdp('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y })
  }
  await espera(400)
  return ev(`(() => { const f = document.querySelector('#mot-ficha'); if (!f) return 'sin ficha'; const r = f.getBoundingClientRect();
    return JSON.stringify({ texto: f.innerText.replaceAll('\\n', ' | '), adentro: r.left >= 0 && r.top >= 0 && r.right <= innerWidth && r.bottom <= innerHeight, anim: getComputedStyle(f).animationName }) })()`)
}
console.log(`${W}x${H} scroll`, await ev(`JSON.stringify({ alto: document.documentElement.scrollHeight - innerHeight, ancho: document.documentElement.scrollWidth - innerWidth })`))
await foto(`motor-${W}`)
for (const k of ['Estratos', 'Escarcha', 'Relicario']) { console.log(k, await mirar(k)); await foto(`${k.toLowerCase()}-${W}`) }
// Un toque afuera la cierra (celular); el mouse afuera también.
if (cel) { await cdp('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 10, y: 10 }] }); await cdp('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }) }
else await cdp('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 5, y: 5 })
await espera(300)
console.log('afuera', await ev(`document.querySelector('#mot-ficha') ? 'sigue abierta' : 'cerrada'`))
await ev(`${modulo('ajustes.svelte.ts')}.then(({ ajustes }) => { ajustes.calma = true })`)
console.log('Reducir destellos', await mirar('Estratos')); await foto(`calma-${W}`)
console.log('errores', JSON.stringify(errores))
await cdp('Browser.close'); await espera(800); edge.kill(); process.exit(0)
