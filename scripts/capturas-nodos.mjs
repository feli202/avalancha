// Capturas de la compra rápida de nodos de la Red: el aro y el brillo de cada compra congelados a mitad, con y sin
// Reducir destellos, en 1366×768, 390×844 y 360×640. Edge headless por CDP, sin dependencias.
// uso: node scripts/capturas-nodos.mjs http://localhost:5185 capturas/nodos_mejora
import { spawn } from 'node:child_process'
import { writeFileSync, mkdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { tmpdir } from 'node:os'

const [url, out] = process.argv.slice(2)
mkdirSync(out, { recursive: true })
const edge = spawn('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', [
  '--headless=new', '--remote-debugging-port=9345', `--user-data-dir=${resolve(tmpdir(), 'avalancha-capturas-nodos5')}`, '--window-size=1366,768',
  '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--use-angle=d3d11', 'about:blank',
])
const espera = (ms) => new Promise((r) => setTimeout(r, ms))
let pag
for (let i = 0; i < 100 && !pag; i++) {
  await espera(300)
  try { pag = await (await fetch('http://127.0.0.1:9345/json/new?about:blank', { method: 'PUT' })).json() } catch {}
}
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

const foto = async (nombre) => writeFileSync(`${out}/${nombre}.png`, Buffer.from((await cdp('Page.captureScreenshot', { format: 'png' })).result.data, 'base64'))

await cdp('Runtime.enable'); await cdp('Page.enable')
for (const [W, H] of [[1366, 768], [390, 844], [360, 640]]) {
  await cdp('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: W < 768 ? 2 : 1, mobile: W < 768 })
  await cdp('Page.navigate', { url })
  await espera(3000)
  // Tarjeta de estadísticas del primer arranque: sin mandar nada.
  await ev(`(() => { const c = document.querySelector('.titulo input[type=checkbox]'); if (c?.checked) c.click(); [...document.querySelectorAll('button')].find((b) => b.textContent.trim() === 'Continuar')?.click() })()`)
  await espera(800)
  await ev(`document.querySelector('.titulo button')?.click()`)
  await espera(1500)
  await ev(`import(performance.getEntriesByType('resource').map((r) => r.name).find((n) => n.includes('/src/ui/juego.svelte.ts')) ?? '/src/ui/juego.svelte.ts').then(({ juego: j }) => {
    window.__j = j
    const s = j.s
    j.vistos = { ...j.vistos, cristales: true, cascada: true, mutaciones: true, c1_cristales: true, c1_relicario: true, c1_red: true, c1_estratos: true, c1_automat: true }
    j.s = { ...s, infinitos: 4, cristales: s.cristales.mul(0).add(1e30), cristalesTotales: s.cristalesTotales.mul(0).add(1e30), compresiones: 17,
      red: { ...s.red, memoria: 2, eco: 2, ruptura: 1, cascada_plus: 1, cristalografia: 3 } }
    j.capa = 'cristalizacion'; j.pantalla = 'red'
  })`)
  await espera(1500)
  for (const quieto of [false, true]) {
    await ev(`import(performance.getEntriesByType('resource').map((r) => r.name).find((n) => n.includes('/src/ui/ajustes.svelte.ts')) ?? '/src/ui/ajustes.svelte.ts').then(({ ajustes }) => { ajustes.reducirDestellos = ${quieto}})`)
    await espera(600)
    // Doble toque sobre Eco (sube un nivel) y foto con el aro a mitad de camino.
    await ev(`(async () => {
      const w = (ms) => new Promise((r) => setTimeout(r, ms))
      document.getAnimations().forEach((a) => { if (a.effect?.target?.closest?.('[data-nodo]')) a.cancel() })
      window.__j.s = { ...window.__j.s, red: { ...window.__j.s.red, eco: 2 } }
      await w(400)
      const el = document.querySelector('[data-nodo="eco"]')
      if (!el) return
      el.dispatchEvent(new MouseEvent('click', { bubbles: true, detail: 1 })); await w(80)
      el.dispatchEvent(new MouseEvent('click', { bubbles: true, detail: 2 })); await w(120)
      document.getAnimations().forEach((a) => { if (a.effect?.target?.closest?.('[data-nodo]')) a.pause() })
    })()`)
    await espera(300)
    await foto(`${W}x${H}${quieto ? '_reducir' : ''}`)
  }
  const scroll = await ev(`document.scrollingElement.scrollHeight > innerHeight + 1`)
  if (scroll) errores.push(`${W}x${H}: la página scrollea`)
}
console.log(errores.length ? errores.join(' | ') : 'sin errores')
ws.close(); edge.kill()
