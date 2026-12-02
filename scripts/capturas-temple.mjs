// Pulido fase 5, el Temple (beta): Calentar / Enfriar en la Arena y en el Motor, el medidor del ciclo, el Termostato, Refrigerante
// en la Escarcha y la fila del Termostato en Automatización. Con la partida real de fin de la Capa 1 marcada beta y fuego de prueba
// (200 Fundiciones: el hito del Termostato). Edge headless por CDP, sin dependencias.
// uso: node scripts/capturas-temple.mjs url carpeta ancho alto
// Imprime el scroll de cada pantalla, los ms por cuadro con la pila caliente y escarchada, y los errores de la consola.
import { spawn, spawnSync } from 'node:child_process'
import { writeFileSync, mkdirSync, rmSync } from 'node:fs'
import { resolve } from 'node:path'
import { tmpdir } from 'node:os'

const [url, out, W = '1366', H = '768'] = process.argv.slice(2)
mkdirSync(out, { recursive: true })
const perfil = resolve(tmpdir(), `avalancha-temple-${W}`) // perfil de Edge fuera del repo (cookies, sesiones)
rmSync(perfil, { recursive: true, force: true })
const puerto = 9300 + (+W % 97)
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
  j.s = { ...e, fuego: { ...e.fuego, fundiciones: 200, brasas: 40, brasasTotales: 600, nodos: ['estratos', 'frio', 'memoria', 'deshielo'], temple: 12.4, ciclos: 5, refrigerante: 2 },
    escarcha: { ...e.escarcha, esquirlas: 1e6 } }
})`)
await espera(1500)
await ev(`[...document.querySelectorAll('button')].find((b) => /Seguir|Continue/.test(b.textContent))?.click()`)
await espera(500)
const poner = (f, extra = '') => ev(`(() => { const j = window.__j, c = window.__c, teq = c.tEquilibrio(j.s); j.s = { ...j.s, ${extra} fuego: { ...j.s.fuego, ${f} } } })()`)

// Arena: caliente y escarchada (el botón chico al lado de la Temperatura)
await poner(`enfriando: false, tAct: 0.95 * teq, pico: 0.95 * teq, alto: true`); await ev(`window.__j.capa = 'arena'`); await espera(2500)
await foto('arena-caliente'); await scroll('arena'); await fps('arena caliente')
await poner(`enfriando: true, tAct: 0.33 * teq, pico: 0.95 * teq, alto: true`); await espera(2500)
await foto('arena-escarchada'); await fps('arena escarchada')
// Motor: calentando, enfriando (a punto de cerrar el ciclo) y con el Termostato
await poner(`enfriando: false, tAct: 0.8 * teq, pico: 0.8 * teq, valle: 0.25 * teq, alto: true`); await ev(`window.__j.capa = 'motor'`); await espera(2000)
await foto('motor-calentando'); await scroll('motor')
await poner(`enfriando: true, tAct: 0.4 * teq, pico: 0.95 * teq, valle: 0.25 * teq, alto: true`); await espera(1500)
await foto('motor-enfriando')
await poner(`enfriando: false, tAct: 0.6 * teq, pico: 0.6 * teq, valle: 0.28 * teq, alto: false`, `auto: { ...j.s.auto, termostato: true }, automat: { ...j.s.automat, termostato: { alto: 0.85, bajo: 0.2 } },`); await espera(1500)
await foto('motor-termostato')
// Escarcha (Refrigerante) y Automatización (Termostato)
await ev(`window.__j.vistos = { ...window.__j.vistos, cristales: true }; window.__j.capa = 'cristalizacion'; window.__j.pantalla = 'escarcha'`); await espera(1800)
await foto('escarcha-refrigerante'); await scroll('escarcha')
await ev(`window.__a.pestanaAutomat = 'fuego'; window.__j.capa = 'automatizacion'`); await espera(1500)
await foto('automat-termostato'); await scroll('automatizacion')
console.log(`${W}x${H} errores`, JSON.stringify(errores))
spawnSync('taskkill', ['/pid', String(edge.pid), '/T', '/F']) // Edge deja procesos hijos: el árbol entero
process.exit(0)
