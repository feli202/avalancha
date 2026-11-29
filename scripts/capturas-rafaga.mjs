// Compresiones seguidas (Lecho infinito, beta): una compresión por cuadro con la pila llena; captura la animación y el ×N.
// uso: node scripts/capturas-rafaga.mjs http://localhost:5173 <carpeta> [ancho alto] [quieto]
// (base: capturas-foco.mjs; Edge headless por CDP, sin dependencias). Imprime el estado de la pila en cada captura y los errores.
import { spawn } from 'node:child_process'
import { writeFileSync, mkdirSync, rmSync } from 'node:fs'
import { resolve } from 'node:path'

const [url, out, W = '1366', H = '768', modo = ''] = process.argv.slice(2)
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
  if (d.method === 'Runtime.consoleAPICalled' && ['error', 'warning'].includes(d.params.type)) errores.push(d.params.args.map((a) => a.value ?? a.description).join(' '))
}
const cdp = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })) })
const ev = async (expr) => {
  const r = (await cdp('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true })).result
  if (r?.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text)
  return r?.result?.value
}
const foto = async (n) => writeFileSync(`${out}/${n}.png`, Buffer.from((await cdp('Page.captureScreenshot', { format: 'png' })).result.data, 'base64'))
const estado = () => ev(`(() => { const p = document.querySelector('.pila'), c = p.querySelector(':scope > canvas'), cs = getComputedStyle(c)
  return JSON.stringify({ comp: __j.s.compresiones, implota: p.classList.contains('implota'), transform: cs.transform.slice(0, 30), mask: cs.maskImage !== 'none',
    contador: document.querySelector('.seguidas')?.textContent ?? '', ligeras: document.querySelectorAll('.estela.ligera').length, completas: document.querySelectorAll('.estela:not(.ligera)').length,
    scroll: document.documentElement.scrollHeight - innerHeight }) })()`)

await cdp('Runtime.enable'); await cdp('Page.enable')
await cdp('Emulation.setDeviceMetricsOverride', { width: +W, height: +H, deviceScaleFactor: +W < 768 ? 3 : 1, mobile: +W < 768 })
await cdp('Page.navigate', { url })
for (let i = 0; i < 60 && !(await ev(`!!document.querySelector('.titulo button')`)); i++) await espera(500)
await ev(`document.querySelector('.titulo button')?.click()`); await espera(900)
await ev(`document.querySelector('.titulo button')?.click()`)
await espera(1200)
const modulo = (m) => `import(performance.getEntriesByType('resource').map((r) => r.name).find((n) => n.includes('/src/ui/${m}')) ?? '/src/ui/${m}')`
await ev(`Promise.all([${modulo('juego.svelte.ts')}, ${modulo('ajustes.svelte.ts')}]).then(([{ juego: j }, { ajustes }]) => {
  window.__j = j
  ajustes.reducirDestellos = ${modo === 'quieto'}
  j.beta = { codigo: 'PRUEBA' }
  j.vistos = { ...j.vistos, compresion: true, punado: true }
  j.vistos = { ...j.vistos, cristales: true }
  j.s = { ...j.s, infinitos: 5, compresiones: 20, granos: 400000, caudal: 40, fuego: { ...j.s.fuego, nodos: [...j.s.fuego.nodos, 'sedimentacion'] } } // Lecho infinito
})`)
await espera(3000)
await foto(`0-antes-${W}`)
// Una compresión por cuadro, como con Lecho infinito y producción enorme: la Energía y la pila de la corrida vuelven a cero.
await ev(`window.__rafaga = true; window.__bajas = []; (function paso() { if (!__rafaga) return; if (__j.s.compresiones < (window.__c ?? 0)) __bajas.push([__c, __j.s.compresiones, __j.s.infinitos, __j.cinematica, __j.capa].join(' ')); window.__c = __j.s.compresiones + 1; __j.s = { ...__j.s, compresiones: __j.s.compresiones + 1, granos: 0, energia: new (__j.s.energia.constructor)(0) }; requestAnimationFrame(paso) })()`)
const t0 = Date.now()
for (const [ms, n] of [[300, '1-completa'], [1700, '2-ligera-remolino'], [2350, '3-ligera-densidad'], [4000, '4-ligera'], [6500, '5-sigue']]) {
  await espera(Math.max(0, ms - (Date.now() - t0)))
  await foto(`${n}-${W}`)
  console.log(n, Date.now() - t0, await estado())
}
await ev(`window.__rafaga = false`)
await espera(3600)
await foto(`6-despues-${W}`)
console.log('6-despues', await estado())
console.log('bajas', await ev('JSON.stringify(__bajas)'))
console.log('errores', errores.length ? errores : 'ninguno')
ws.close(); edge.kill()
