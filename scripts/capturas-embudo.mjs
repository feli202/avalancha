// Capturas del Segundo embudo y la Resonancia (galaxy.click). Edge headless por CDP, sin dependencias, como medir-destellos.mjs.
//   node scripts/capturas-embudo.mjs http://localhost:5183 <carpeta-salida>
import { spawn } from 'node:child_process'
import { writeFileSync, mkdirSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { tmpdir } from 'node:os'

const [url, out] = process.argv.slice(2)
mkdirSync(out, { recursive: true })
const PUERTO = 9551 + (process.pid % 200)
const perfil = join(tmpdir(), `edge-embudo-${process.pid}`)
const espera = (ms) => new Promise((r) => setTimeout(r, ms))
const edge = spawn('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', [
  '--headless=new', `--remote-debugging-port=${PUERTO}`, `--user-data-dir=${perfil}`, '--window-size=1366,768',
  '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--use-angle=d3d11', 'about:blank',
])
let pag
for (let i = 0; i < 100 && !pag; i++) {
  await espera(300)
  try { pag = await (await fetch(`http://127.0.0.1:${PUERTO}/json/new?about:blank`, { method: 'PUT' })).json() } catch {}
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
const foto = async (n) => writeFileSync(`${out}/${n}.png`, Buffer.from((await cdp('Page.captureScreenshot', { format: 'png' })).result.data, 'base64'))
const modulo = (n) => `import(performance.getEntriesByType('resource').map((r) => r.name).find((x) => x.includes('${n}')) ?? '${n}')`
const estado = () => ev(`({ embudo: __j.s.embudo, resonancia: __j.s.resonancia, granos: Math.round(__j.s.granos), t: Math.round(__j.s.tiempoCorrida),
  filas: [...document.querySelectorAll('.fila .nombre')].map((b) => b.textContent.trim()), flotante: [...document.querySelectorAll('.efectos *, .flota, .texto')].map((e) => e.textContent.trim()).filter(Boolean).slice(-3),
  scroll: document.documentElement.scrollHeight - innerHeight })`)

await cdp('Runtime.enable'); await cdp('Page.enable')
for (const [W, H] of [[1366, 768], [390, 844]]) {
  await cdp('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: W < 768 })
  await cdp('Page.navigate', { url })
  await espera(2500)
  await ev(`localStorage.clear(); localStorage.setItem('avalancha.instalar', '1')`)
  await cdp('Page.navigate', { url })
  for (let i = 0; i < 60 && !(await ev(`!!document.querySelector('.titulo button')`)); i++) await espera(500)
  await ev(`document.querySelector('.titulo button')?.click()`)
  await espera(2500)
  // Corrida 2 recién empezada: Compresión 1 hecha, Caudal 2.048/s, tres colores comprados.
  await ev(`${modulo('/src/ui/juego.svelte.ts')}.then(({ juego: j }) => { window.__j = j
    j.vistos = { ...j.vistos, tienda: true, derrumbes: true, punado: true, compresion: true, color0: true, color1: true, color2: true, anillos: true }
    j.s = { ...j.s, compresiones: 1, granos: 0, caudal: 11, colores: [6, 4, 2, 0], coloresDesbloqueados: 3, tiempoCorrida: 0,
      energia: j.s.energia.mul(0).add('3e9'), maxEnergia: j.s.energia.mul(0).add('1e10') } })`)
  await espera(1500)
  await foto(`${W}-1-tienda`)
  // En el celular la hoja de la tienda puede estar baja: si la fila no se ve, se compra por el núcleo (lo mismo que el clic).
  const comprar = (nombre, id) => ev(`(() => { const b = [...document.querySelectorAll('.fila')].find((b) => b.textContent.includes('${nombre}') && b.offsetParent)
    if (b) return b.click(), 'clic'
    return ${modulo('/src/core/index.ts')}.then((c) => { __j.s = c.comprar(__j.s, '${id}'); return 'núcleo' }) })()`)
  console.log(W, 'comprar embudo:', await comprar('mbudo', 'embudo'))
  await espera(4000)
  console.log(W, 'dos mandalas', JSON.stringify(await estado()))
  await foto(`${W}-2-dos-mandalas`)
  await espera(9000)
  console.log(W, 'se tocan', JSON.stringify(await estado()))
  await foto(`${W}-3-se-tocan`)
  console.log(W, 'comprar resonancia:', await comprar('Resonan', 'resonancia'))
  await ev(`__j.s = { ...__j.s, colores: [6, 4, 2, 0], tiempoCorrida: 29.6 }`)
  await espera(900)
  console.log(W, 'resonancia', JSON.stringify(await estado()))
  await foto(`${W}-4-resonancia`)
  await espera(3500)
  await foto(`${W}-5-despues`)
}
console.log('errores:', errores.filter((e) => !/403|Failed to load resource/.test(e)).slice(0, 5))
edge.kill()
try { rmSync(perfil, { recursive: true, force: true }) } catch {} // Edge puede seguir cerrándose
process.exit(0)
