// 2.1: la Capa 2 vuelve a la beta. uso: node scripts/capturas-vuelta-beta.mjs url carpeta ancho alto
// (base: capturas-fundir.mjs, Edge headless por CDP) Con la partida real de mitad de Capa 1:
// A) ya fundió sin marca (la 2.0 pública): queda marcada sola, el aviso sale una vez y no en la recarga siguiente;
// B) llegó a 1e308 sin fundir: fin de la Capa 1 con "Jugar beta", la tarjeta, un código inválido;
// C) entrar a la beta (salteando el hash, que prueba tests/beta.test.ts): Fundir en la Arena y "volver" en Ajustes; y volver.
// Imprime scroll de la página y los errores de la consola.
import { spawn } from 'node:child_process'
import { writeFileSync, mkdirSync, rmSync } from 'node:fs'
import { resolve } from 'node:path'

const [url, out, W = '1366', H = '768'] = process.argv.slice(2)
const perfil = resolve(out, `perfil-${W}`)
mkdirSync(out, { recursive: true })
rmSync(perfil, { recursive: true, force: true })
const PUERTO = 9340 + (+W % 7)
const edge = spawn('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', [
  '--headless=new', `--remote-debugging-port=${PUERTO}`, `--user-data-dir=${perfil}`, `--window-size=${W},${H}`, 'about:blank',
])
const espera = (ms) => new Promise((r) => setTimeout(r, ms))
let pag
for (let i = 0; i < 100 && !pag; i++) { await espera(300); try { pag = await (await fetch(`http://127.0.0.1:${PUERTO}/json/new?about:blank`, { method: 'PUT' })).json() } catch {} }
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
const medir = () => ev(`JSON.stringify({ scroll: document.documentElement.scrollHeight - innerHeight, capa: window.__j?.capa, beta: window.__j?.beta?.codigo ?? null,
  fundir: !!document.querySelector('button.fundir'), jugarBeta: [...document.querySelectorAll('button')].some((b) => /Jugar beta|Play beta/.test(b.textContent)),
  barra: [...document.querySelectorAll('nav.capas button span')].map((s) => s.textContent).filter(Boolean) })`)
const modulo = (m) => `import(performance.getEntriesByType('resource').map((r) => r.name).find((n) => n.includes('/src/ui/${m}')) ?? '/src/ui/${m}')`
const titulo = async () => {
  for (let i = 0; i < 60 && !(await ev(`!!document.querySelector('.titulo button')`)); i++) await espera(500)
  await ev(`document.querySelector('.titulo input[type=checkbox]')?.click()`)
  await ev(`document.querySelector('.titulo button')?.click()`); await espera(900)
  await ev(`document.querySelector('.titulo button')?.click()`)
  await espera(1200)
  await ev(`${modulo('juego.svelte.ts')}.then(({ juego: j }) => { window.__j = j })`)
}
/** Guarda la partida del fixture con `cambio` (texto JS sobre p y D) y recarga. */
const cargarCon = async (cambio) => {
  await ev(`${modulo('juego.svelte.ts')}.then(async ({ reemplazarPartida }) => {
    const g = await import('/src/guardado/guardado.ts')
    const p = g.deserializar(await (await fetch('/tests/fixtures/mitad_capa1.json')).text())
    const D = p.estado.cristales.constructor
    p.guardadoEn = Date.now(); delete p.beta
    ${cambio}
    reemplazarPartida(p)
  })`)
  await espera(2500)
  await titulo()
}
const aviso = () => ev(`[...document.querySelectorAll('body *')].find((e) => e.children.length === 0 && /vuelve a beta|going back to beta/.test(e.textContent))?.textContent ?? null`)

await cdp('Runtime.enable'); await cdp('Page.enable')
await cdp('Emulation.setDeviceMetricsOverride', { width: +W, height: +H, deviceScaleFactor: +W < 768 ? 2 : 1, mobile: +W < 768 })
await cdp('Page.navigate', { url })
await titulo()

// A) ya fundió, sin marca
await cargarCon(`p.estado = { ...p.estado, cristales: new D('1e200'), cristalesTotales: new D('1e200'), red: { ...p.estado.red, memoria: 4 },
  fuego: { ...p.estado.fuego, brasas: 7, brasasTotales: 30, fundiciones: 3, nodos: ['memoria'] } }; p.vistos = { ...p.vistos, cristales: true }`)
await espera(300)
console.log(`${W}x${H} A fundida:`, await medir(), 'aviso:', await aviso(), 'fuego:', await ev(`JSON.stringify([__j.s.fuego.fundiciones, __j.s.fuego.brasas, __j.s.fuego.nodos])`))
await foto('A1-aviso')
await espera(1500)
await ev(`${modulo('juego.svelte.ts')}.then(({ guardarYa }) => guardarYa())`)
await cdp('Page.reload'); await espera(2000); await titulo(); await espera(800)
console.log('A recarga:', await medir(), 'aviso:', await aviso())
await foto('A2-recarga')

// B) 1e308 sin fundir
await cargarCon(`p.estado = { ...p.estado, cristales: new D('1.8e308'), cristalesTotales: new D('1.8e308') }`)
await espera(8500) // la cinemática del fin de la Capa 1
console.log('B fin de capa:', await medir())
await foto('B1-fin-capa1')
await ev(`[...document.querySelectorAll('button')].find((b) => /Jugar beta|Play beta/.test(b.textContent)).click()`); await espera(500)
console.log('B tarjeta:', await ev(`JSON.stringify({ mail: document.querySelector('a.link')?.href.slice(0, 40), input: !!document.querySelector('#beta-codigo') })`))
await foto('B2-tarjeta')
await ev(`(() => { const i = document.querySelector('#beta-codigo'); i.value = 'ABCD-2345'; i.dispatchEvent(new Event('input', { bubbles: true })); i.form.requestSubmit() })()`)
await espera(600)
console.log('B código inválido:', await ev(`document.querySelector('.mal')?.textContent ?? null`))
await foto('B3-codigo-malo')

// C) entrar (sin el hash) y volver
await ev(`${modulo('juego.svelte.ts')}.then(({ entrarALaBeta }) => entrarALaBeta('ABCD2345'))`)
await espera(2500); await titulo(); await ev(`__j.capa = 'arena'`); await espera(800)
console.log('C en la beta:', await medir())
await foto('C1-beta-arena')
await ev(`__j.panel = 'ajustes'`); await espera(600)
const volver = await ev(`(() => { const b = [...document.querySelectorAll('button')].find((b) => /^(Partida|Save)$/.test(b.textContent.trim())); b?.click(); return !!b })()`)
await espera(500)
console.log('C Ajustes:', volver, 'volver a antes:', await ev(`/antes de la beta|before the beta/i.test(document.body.innerText)`))
await foto('C2-ajustes')
await ev(`${modulo('juego.svelte.ts')}.then(({ volverDeLaBeta }) => volverDeLaBeta())`)
await espera(2500); await titulo(); await espera(800)
console.log('C de vuelta:', await medir())
console.log('errores', JSON.stringify(errores))
await cdp('Browser.close'); edge.kill(); process.exit(0)
