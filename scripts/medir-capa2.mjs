// Auditoría del pulido de la Capa 2: costo por cuadro de cada pantalla de la Capa 2 con la partida beta avanzada de
// capturas-limpieza.mjs, con la CPU frenada como un celular (Emulation.setCPUThrottlingRate) y el modo ahorro apagado (el peor caso).
// Edge headless no espera al vsync: lo que mide es lo que tarda cada cuadro (≤ 16,7 ms entra en 60 fps). También el costo del tick.
// uso: node scripts/medir-capa2.mjs url ancho alto [frenoCPU=4] [defecto]  (defecto: con los ajustes de entrada del juego, en el
// celular el modo ahorro y Reducir destellos prendidos)
import { spawn, spawnSync } from 'node:child_process'
import { rmSync } from 'node:fs'
import { resolve } from 'node:path'
import { tmpdir } from 'node:os'

const [url, W = '390', H = '844', FRENO = '4', DEFECTO] = process.argv.slice(2)
const perfil = resolve(tmpdir(), `avalancha-medir-${W}-${process.pid}`) // perfil de Edge fuera del repo (cookies, sesiones)
rmSync(perfil, { recursive: true, force: true })
const puerto = 9500 + (+W % 97)
const edge = spawn('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', [
  '--headless=new', `--remote-debugging-port=${puerto}`, `--user-data-dir=${perfil}`, `--window-size=${W},${H}`, '--use-angle=d3d11', 'about:blank',
])
process.on('exit', () => spawnSync('taskkill', ['/pid', String(edge.pid), '/T', '/F'])) // también si algo falla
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
const cuadros = (n) => ev(`new Promise((r) => { const t = []; let a = performance.now(); const f = (b) => { t.push(b - a); a = b; t.length < 180 ? requestAnimationFrame(f) : r(t) }; requestAnimationFrame(f) })`)
  .then((ms) => { ms.sort((a, b) => a - b); console.log(`${W}x${H} CPU ×${FRENO} ${n.padEnd(10)} ms por cuadro: mediana ${ms[90].toFixed(1)}, p95 ${ms[171].toFixed(1)}, peor ${ms[179].toFixed(1)}`) })

await cdp('Runtime.enable'); await cdp('Page.enable')
await cdp('Emulation.setDeviceMetricsOverride', { width: +W, height: +H, deviceScaleFactor: +W < 768 ? 3 : 1, mobile: +W < 768 })
await cdp('Page.navigate', { url })
for (let i = 0; i < 60 && !(await ev(`!!document.querySelector('.titulo button')`)); i++) await espera(500)
await ev(`document.querySelector('.titulo input[type=checkbox]:checked')?.click()`) // sin estadísticas
await ev(`document.querySelector('.titulo button')?.click()`); await espera(900)
await ev(`document.querySelector('.titulo button')?.click()`); await espera(1200)
const modulo = (m) => `import(performance.getEntriesByType('resource').map((r) => r.name).find((n) => n.includes('/src/${m}')) ?? '/src/${m}')`
await ev(`${modulo('ui/ajustes.svelte.ts')}.then(({ ajustes }) => { ${DEFECTO ? '' : 'ajustes.calma = false; ajustes.bateria = false; ajustes.reducirDestellos = false;'} window.__a = ajustes })`)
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
// Partida avanzada: 400 Fundiciones, todo el fuego, Temple, Óptica, Escarcha eterna, cargas hechas y reliquias de varios niveles.
await ev(`(() => { const j = window.__j, c = window.__c, e = window.__e
  const piezas = [[1,'cauce',6],[2,'cascada',5],[3,'mutaciones',5],[4,'cauce',4],[5,'cascada',3],[6,'mutaciones',0],[7,'cauce',0]].map(([id, tipo, nivel]) => ({ id, tipo, nivel, foto: '', inf: id }))
  j.s = { ...e, auto: { ...e.auto, fundicion: false },
    relicario: { ...e.relicario, piezas, equipadas: [1, 2, 3], espera: [], pendiente: 0 },
    escarcha: { ...e.escarcha, abierta: true, esquirlas: 3e7, total: 9e7 },
    fuego: { ...e.fuego, fundiciones: 400, brasas: 2400, brasasTotales: 90000, nodos: [...c.NODOS_FUEGO], temple: 180, ciclos: 30, refrigerante: 6,
      horno: { ...e.fuego.horno, temperatura: 6, tiro: 3, crisol: 4, calor_latente: 3, templado: 5 }, optica: { lupa: 3, prisma: 2, espejo: 1, lente: 2 },
      cargas: [5, 4, 4, 3, 2, 1, 1, 1], tMax: 4200, compras: { geoda: 4 }, vidrio: window.__c.estadoInicial().fuego.vidrio.add(1e40) } }
  const teq = c.tEquilibrio?.(j.s) ?? 3000 // también con master (sin el pulido), para comparar
  j.s = { ...j.s, fuego: { ...j.s.fuego, tAct: 0.8 * teq, pico: 0.8 * teq, valle: 0.3 * teq, alto: true } }
})()`)
await espera(800)
// Sin las guías de la primera vez ni el panel de debug (tapan lo que se quiere mirar).
const limpiar = () => ev(`(() => { window.__j.guias = []; for (const d of document.querySelectorAll('details')) if (/Debug/.test(d.textContent)) d.style.display = 'none' })()`)
const pant = async (capa, pantalla) => {
  await ev(`(() => { window.__j.capa = '${capa}'; ${pantalla ? `window.__j.pantalla = '${pantalla}'` : ''} })()`); await espera(400); await limpiar(); await espera(1400); await limpiar()
}
await cdp('Emulation.setCPUThrottlingRate', { rate: +FRENO })
for (const [n, capa, pantalla] of [['arena', 'arena'], ['motor', 'motor'], ['red', 'cristalizacion', 'red'], ['estratos', 'cristalizacion', 'estratos'], ['escarcha', 'cristalizacion', 'escarcha'], ['relicario', 'cristalizacion', 'relicario']]) {
  await pant(capa, pantalla); await cuadros(n)
}
// el núcleo: 200 ticks de 50 ms con la partida avanzada (lo que corre el juego en cada cuadro)
console.log(`ajustes: ${JSON.stringify({ bateria: await ev('window.__a.bateria'), reducirDestellos: await ev('window.__a.reducirDestellos') })}`)
console.log(`${W}x${H} CPU ×${FRENO} tick`, await ev(`(() => { const c = window.__c; let s = window.__j.s; const a = performance.now(); for (let i = 0; i < 200; i++) s = c.tick(s, 0.05); return ((performance.now() - a) / 200).toFixed(2) + ' ms por tick' })()`))
console.log(`${W}x${H} errores`, JSON.stringify(errores))
process.exit(0)
