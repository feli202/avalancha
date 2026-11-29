// Beta: Fundir en la Arena. uso: node scripts/capturas-fundir.mjs url carpeta ancho alto [perfil]
// (base: capturas-foco.mjs, Edge headless por CDP) Partida beta en la Capa 1: Fundir bloqueado, listo (con y sin Reducir destellos),
// la confirmación con la tabla, el resumen de la primera Fundición y la confirmación corta de la segunda. Imprime scroll, si el botón
// entra en pantalla y los errores de la consola.
import { spawn } from 'node:child_process'
import { writeFileSync, mkdirSync, rmSync } from 'node:fs'
import { resolve } from 'node:path'

const [url, out, W = '1366', H = '768', perfil = resolve(out, 'perfil')] = process.argv.slice(2)
mkdirSync(out, { recursive: true })
rmSync(perfil, { recursive: true, force: true })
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
const foto = async (n) => writeFileSync(`${out}/${n}-${W}x${H}.png`, Buffer.from((await cdp('Page.captureScreenshot', { format: 'png' })).result.data, 'base64'))
const medir = () => ev(`JSON.stringify({ scroll: document.documentElement.scrollHeight - innerHeight, boton: (() => { const r = document.querySelector('button.fundir')?.getBoundingClientRect(); return r && [Math.round(r.top), Math.round(r.bottom), r.bottom <= innerHeight] })(), latido: getComputedStyle(document.querySelector('button.fundir .nombre') ?? document.body).animationName, barra: [...document.querySelectorAll('nav.capas button span')].map((s) => s.textContent).filter(Boolean) })`)

await cdp('Runtime.enable'); await cdp('Page.enable')
await cdp('Emulation.setDeviceMetricsOverride', { width: +W, height: +H, deviceScaleFactor: +W < 768 ? 2 : 1, mobile: +W < 768 })
await cdp('Page.navigate', { url })
for (let i = 0; i < 60 && !(await ev(`!!document.querySelector('.titulo button')`)); i++) await espera(500)
await ev(`document.querySelector('.titulo input[type=checkbox]')?.click()`) // sin estadísticas anónimas
await ev(`document.querySelector('.titulo button')?.click()`); await espera(900)
await ev(`document.querySelector('.titulo button')?.click()`)
await espera(1500)
const modulo = (m) => `import(performance.getEntriesByType('resource').map((r) => r.name).find((n) => n.includes('/src/ui/${m}')) ?? '/src/ui/${m}')`
// La partida real a mitad de la Capa 1 (tests/fixtures), marcada como beta, con 1e60 Cristales totales; entra por la carga normal.
await ev(`${modulo('juego.svelte.ts')}.then(async ({ reemplazarPartida }) => {
  const g = await import('/src/guardado/guardado.ts')
  const p = g.deserializar(await (await fetch('/tests/fixtures/mitad_capa1.json')).text())
  const D = p.estado.cristales.constructor
  p.beta = { codigo: 'ABCD2345', desde: Date.now() }; p.guardadoEn = Date.now()
  p.estado = { ...p.estado, cristalesTotales: new D('1e60') }
  reemplazarPartida(p)
})`)
await espera(2500)
for (let i = 0; i < 60 && !(await ev(`!!document.querySelector('.titulo button')`)); i++) await espera(500)
await ev(`document.querySelector('.titulo button')?.click()`)
await espera(3500)
await ev(`${modulo('juego.svelte.ts')}.then(({ juego: j }) => { window.__j = j; j.capa = 'arena'; j.panel = null })`)
await espera(1500)
await foto('1-bloqueado'); console.log(`${W}x${H} bloqueado`, await medir(), 'beta', await ev(`!!__j.beta`))
const tope = `(() => { const D = __j.s.cristales.constructor; __j.s = { ...__j.s, cristales: new D('1.8e308'), cristalesTotales: new D('1.8e308') } })()`
await ev(tope)
await espera(8000) // la cinemática del fin de la Capa 1 (6,4 s): en la beta vuelve a la Arena
await foto('2-listo-calma'); console.log('listo', await medir(), 'capa', await ev(`__j.capa`))
await ev(`${modulo('ajustes.svelte.ts')}.then(({ ajustes }) => { ajustes.calma = false })`)
await espera(1300); await foto('3-listo-sin-calma')
await ev(`document.querySelector('button.fundir').click()`); await espera(600)
await foto('4-confirmar-primera')
await ev(`document.querySelector('[aria-labelledby=fundir-titulo] .gema').click()`)
await espera(2500); await foto('5-cinematica')
await espera(4500)
await foto('6-resumen'); console.log('resumen', await ev(`document.querySelector('[aria-labelledby=resumen-titulo]')?.innerText.split(String.fromCharCode(10)).join(' | ')`))
await ev(`[...document.querySelectorAll('[aria-labelledby=resumen-titulo] button')].at(-1).click()`); await espera(600)
await foto('7-despues'); console.log('despues', await medir(), await ev(`__j.s.fuego.fundiciones`))
await ev(tope)
await espera(1200)
await ev(`document.querySelector('button.fundir').click()`); await espera(600)
await foto('8-confirmar-otra')
await ev(`document.querySelector('[aria-labelledby=fundir-titulo] .gema').click()`); await espera(7000)
console.log('segunda: fundiciones', await ev(`__j.s.fuego.fundiciones`), 'pop-up', await ev(`!!document.querySelector('[aria-labelledby=resumen-titulo]')`))
console.log('errores', JSON.stringify(errores))
await cdp('Browser.close'); edge.kill(); process.exit(0)
