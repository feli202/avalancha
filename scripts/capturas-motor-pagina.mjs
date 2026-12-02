// Pulido de la Capa 2: el Motor como página de la capa (pulido/motor.md). Con la partida real de fin de la Capa 1 marcada beta y fuego
// de prueba: recién fundida (sin Escarcha eterna), con Temple y Termostato, enfriando, con Reducir destellos apagado (caños que corren)
// y cada tarjeta del celular. Edge headless por CDP, sin dependencias.
// uso: node scripts/capturas-motor-pagina.mjs url carpeta ancho alto
// Imprime el scroll de la página, los ms entre cuadros del Motor y los errores de la consola.
import { spawn, spawnSync } from 'node:child_process'
import { writeFileSync, mkdirSync, rmSync } from 'node:fs'
import { resolve } from 'node:path'
import { tmpdir } from 'node:os'

const [url, out, W = '1366', H = '768'] = process.argv.slice(2)
mkdirSync(out, { recursive: true })
const perfil = resolve(tmpdir(), `avalancha-motorpag-${W}`) // perfil de Edge fuera del repo (cookies, sesiones)
rmSync(perfil, { recursive: true, force: true })
const puerto = 9400 + (+W % 97)
const edge = spawn('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', [
  '--headless=new', `--remote-debugging-port=${puerto}`, `--user-data-dir=${perfil}`, `--window-size=${W},${H}`, '--use-angle=d3d11', 'about:blank',
])
const espera = (ms) => new Promise((r) => setTimeout(r, ms))
let pag
for (let i = 0; i < 100 && !pag; i++) { await espera(300); try { pag = await (await fetch(`http://127.0.0.1:${puerto}/json/new?about:blank`, { method: 'PUT' })).json() } catch {} }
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
const scroll = (n) => ev(`JSON.stringify({ alto: document.documentElement.scrollHeight - innerHeight, ancho: document.documentElement.scrollWidth - innerWidth })`).then((x) => console.log(`${W}x${H} ${n} scroll`, x))
const fps = (n) => ev(`new Promise((r) => { const t = []; let a = performance.now(); const f = (b) => { t.push(b - a); a = b; t.length < 90 ? requestAnimationFrame(f) : r(t) }; requestAnimationFrame(f) })`)
  .then((ms) => console.log(`${W}x${H} ${n} ms entre rAF (mediana)`, ms.sort((a, b) => a - b)[45].toFixed(1)))

await cdp('Runtime.enable'); await cdp('Page.enable')
await cdp('Emulation.setDeviceMetricsOverride', { width: +W, height: +H, deviceScaleFactor: +W < 768 ? 3 : 1, mobile: +W < 768 })
await cdp('Page.navigate', { url })
for (let i = 0; i < 60 && !(await ev(`!!document.querySelector('.titulo button')`)); i++) await espera(500)
await ev(`document.querySelector('.titulo input[type=checkbox]:checked')?.click()`) // sin estadísticas
await ev(`document.querySelector('.titulo button')?.click()`); await espera(900)
await ev(`document.querySelector('.titulo button')?.click()`); await espera(1200)
const modulo = (m) => `import(performance.getEntriesByType('resource').map((r) => r.name).find((n) => n.includes('/src/${m}')) ?? '/src/${m}')`
await ev(`${modulo('ui/ajustes.svelte.ts')}.then(({ ajustes }) => { ajustes.calma = false; ajustes.bateria = false; ajustes.reducirDestellos = false; window.__a = ajustes })`)
await ev(`Promise.all([${modulo('ui/juego.svelte.ts')}, ${modulo('guardado/guardado.ts')}, ${modulo('core/index.ts')}]).then(async ([{ juego: j }, g, c]) => {
  window.__j = j; window.__c = c
  const e = g.importar(await (await fetch('/docs/capa2/partidas/mi_partida_fin_capa1.txt')).text()).estado
  j.beta = { codigo: 'ABCDEFGH', desde: Date.now() }
  // Sin la cinemática del fin de la Capa 1 ni la Fundición automática (la partida está en 1e308): que no salte a la Arena.
  window.__e = { ...e, auto: { ...e.auto, fundicion: false } }
  j.vistos = { ...j.vistos, capa2: true, cristales: true }
  j.s = { ...window.__e, fuego: { ...e.fuego, fundiciones: 3, brasas: 5, brasasTotales: 12, nodos: ['estratos'] } }
})`)
await espera(1500)
await ev(`[...document.querySelectorAll('button')].find((b) => /Seguir|Continue/.test(b.textContent))?.click()`)
await espera(500)
const poner = (f, extra = '') => ev(`(() => { const j = window.__j, c = window.__c, teq = c.tEquilibrio(j.s); j.s = { ...j.s, ${extra} fuego: { ...j.s.fuego, ${f} } } })()`)

const motor = async () => { await ev(`window.__j.capa = 'motor'`); await espera(2200) }
const tarjetas = async (n) => {
  if (+W >= 768) return
  const k = await ev(`document.querySelectorAll('.motor .puntos button').length`)
  for (let i = 0; i < k; i++) {
    await ev(`document.querySelectorAll('.motor .puntos button')[${i}].click()`); await espera(700)
    await foto(`${n}-tarjeta${i}`)
  }
  await ev(`document.querySelectorAll('.motor .puntos button')[0].click()`); await espera(500)
}

// 1. Recién fundida: Horno, sin Escarcha eterna (sin Temple ni Enfriar)
await motor(); await poner(`tAct: 0.5 * teq, tMax: 1200`)
await espera(800); await foto('1-recien'); await scroll('recien'); await tarjetas('1-recien')
// 2. Con Escarcha eterna, Temple y Termostato (200 Fundiciones), calentando arriba de todo (avisa cerrar el ciclo)
await ev(`(() => { const j = window.__j, e = window.__e; j.s = { ...e, fuego: { ...e.fuego, fundiciones: 200, brasas: 40, brasasTotales: 600,
  nodos: ['estratos', 'frio', 'memoria', 'deshielo'], temple: 12.4, ciclos: 5, refrigerante: 2, tMax: 3300 }, escarcha: { ...e.escarcha, esquirlas: 1e6 } } })()`)
await poner(`enfriando: false, tAct: 0.97 * teq, pico: 0.97 * teq, valle: 0.25 * teq, alto: true`); await espera(1500)
await foto('2-arriba'); await scroll('arriba'); await fps('motor'); await tarjetas('2-arriba')
// 3. Enfriando, con el ciclo cerrado (avisa recalentar) y el reparto dándole a la Escarcha
await poner(`enfriando: true, tAct: 0.25 * teq, pico: 0.25 * teq, valle: 0.25 * teq, alto: false`)
await ev(`window.__j.s = window.__c.ponerReparto(window.__j.s, [0.5, 0.2, 0.1, 0.2, 0])`)
await espera(1500); await foto('3-enfriando')
// 4. Reducir destellos apagado: caños que corren, fuego con chispas
await ev(`window.__a.calma = false`); await poner(`enfriando: false, tAct: 0.6 * teq, alto: false`); await espera(1500)
await foto('4-sin-calma'); await fps('motor sin calma')
console.log(`${W}x${H} errores`, JSON.stringify(errores))
spawnSync('taskkill', ['/pid', String(edge.pid), '/T', '/F']) // Edge deja procesos hijos: el árbol entero
process.exit(0)
