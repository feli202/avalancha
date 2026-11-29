// Destellos de la pila según WCAG 2.3.1 (umbral general de destellos), con los ajustes por defecto.
// Edge headless por CDP, sin dependencias (como capturas-visual.mjs). Graba cada dibujo del canvas de la pila (reducido a
// celdas de 4 px CSS), y por cada rectángulo de 341×256 px CSS (el campo de 10° de WCAG) cuenta cuántas veces por segundo
// cambia de luminancia relativa ≥ 0,1 (con la más oscura < 0,8) un área ≥ 25 % del rectángulo al mismo tiempo (50 ms).
// Destello = dos cambios opuestos. Conservador: no separa cambios rojos (2.3.1 también los limita aparte).
//   node scripts/medir-destellos.mjs http://localhost:5183 <carpeta-salida> <etiqueta> [ancho alto]   (SIN_CALMA=1: Reducir destellos apagado; CON_AC=1: con Segundo embudo y Resonancia)
import { spawn, execFileSync } from 'node:child_process'
import { writeFileSync, mkdirSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { tmpdir } from 'node:os'

const [url, out, etiqueta = 'medida', W = '1366', H = '768'] = process.argv.slice(2)
mkdirSync(out, { recursive: true })
const PUERTO = 9351 + (process.pid % 200) // otro puerto y otro perfil por corrida: un Edge que tarda en cerrarse no molesta
const espera = (ms) => new Promise((r) => setTimeout(r, ms))
const perfil = join(tmpdir(), `edge-destellos-${process.pid}`)
rmSync(perfil, { recursive: true, force: true }) // sin partida guardada de otra corrida ("Mientras no estabas" taparía la pila)
const edge = spawn('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', [
  '--headless=new', `--remote-debugging-port=${PUERTO}`, `--user-data-dir=${perfil}`, `--window-size=${W},${H}`,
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
const pend = new Map(), errores = [], cuadros = []
ws.onmessage = (m) => {
  const d = JSON.parse(m.data)
  if (d.id && pend.has(d.id)) { pend.get(d.id)(d); pend.delete(d.id) }
  if (d.method === 'Runtime.exceptionThrown') errores.push(d.params.exceptionDetails.exception?.description ?? d.params.exceptionDetails.text)
  if (d.method === 'Page.screencastFrame') {
    cuadros.push({ t: d.params.metadata.timestamp, data: d.params.data })
    ws.send(JSON.stringify({ id: ++id, method: 'Page.screencastFrameAck', params: { sessionId: d.params.sessionId } }))
  }
}
const cdp = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })) })
const ev = async (expr) => {
  const r = (await cdp('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true })).result
  if (r?.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text)
  return r?.result?.value
}
const modulo = (n) => `import(performance.getEntriesByType('resource').map((r) => r.name).find((x) => x.includes('${n}')) ?? '${n}')`

// Antes de cargar: cada dibujo a pantalla del canvas de la pila se copia reducido y se guarda su luminancia relativa (0–255).
const SONDA = `(() => {
  const R = window.__r = { grabar: false, t: [], lum: [], w: 0, h: 0, celda: 4 }
  let chico, cx
  const o = WebGL2RenderingContext.prototype.drawArrays
  WebGL2RenderingContext.prototype.drawArrays = function (...a) {
    const v = o.apply(this, a)
    const c = this.canvas
    if (!R.grabar || this.getParameter(this.FRAMEBUFFER_BINDING) !== null || !(c instanceof HTMLCanvasElement) || c.classList.contains('marco')) return v
    const r = c.getBoundingClientRect()
    const w = Math.max(1, Math.round(r.width / R.celda)), h = Math.max(1, Math.round(r.height / R.celda))
    if (!chico || chico.width !== w || chico.height !== h) { chico = new OffscreenCanvas(w, h); cx = chico.getContext('2d', { willReadFrequently: true }); R.w = w; R.h = h; R.x = r.x; R.y = r.y }
    cx.drawImage(c, 0, 0, w, h)
    const p = cx.getImageData(0, 0, w, h).data, l = new Uint8Array(w * h)
    const lin = (x) => { x /= 255; return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4 }
    for (let i = 0; i < l.length; i++) l[i] = Math.round(255 * (0.2126 * lin(p[4 * i]) + 0.7152 * lin(p[4 * i + 1]) + 0.0722 * lin(p[4 * i + 2])))
    R.t.push(performance.now()); R.lum.push(l)
    return v
  }
})()`

// En la página: transiciones por celda, áreas por rectángulo de 10° y destellos por segundo (máximo de cualquier ventana de 1 s).
const ANALIZAR = `(() => {
  const R = window.__r, n = R.w * R.h, F = R.t.length
  const BIN = 50, bins = Math.ceil((R.t[F - 1] - R.t[0]) / BIN) + 1
  const marca = new Uint16Array(n).fill(65535) // último bin con transición de cada celda
  const por = [] // por bin: celdas con transición
  for (let b = 0; b < bins; b++) por.push([])
  const lo = new Float32Array(n), hi = new Float32Array(n), dir = new Int8Array(n)
  for (let i = 0; i < n; i++) lo[i] = hi[i] = R.lum[0][i] / 255
  for (let f = 1; f < F; f++) {
    const L = R.lum[f], b = Math.floor((R.t[f] - R.t[0]) / BIN)
    for (let i = 0; i < n; i++) {
      const y = L[i] / 255
      let tr = false
      if (dir[i] <= 0) { if (y < lo[i]) lo[i] = y; if (y - lo[i] >= 0.1 && lo[i] < 0.8) { dir[i] = 1; hi[i] = y; tr = true } }
      if (!tr && dir[i] >= 0) { if (y > hi[i]) hi[i] = y; if (hi[i] - y >= 0.1 && y < 0.8) { dir[i] = -1; lo[i] = y; tr = true } }
      if (tr && marca[i] !== b) { marca[i] = b; por[b].push(i) }
    }
  }
  // Rectángulos de 341×256 px CSS (y girados), corridos de a medio rectángulo.
  const ventanas = []
  for (const [vw, vh] of [[341, 256], [256, 341]]) {
    const cw = Math.min(R.w, Math.round(vw / R.celda)), ch = Math.min(R.h, Math.round(vh / R.celda))
    for (let y0 = 0; y0 + ch <= R.h; y0 += Math.max(1, ch >> 1)) for (let x0 = 0; x0 + cw <= R.w; x0 += Math.max(1, cw >> 1)) ventanas.push([x0, y0, cw, ch])
  }
  let peor = 0, peorV = null, peorArea = 0
  const area = new Float32Array(bins)
  for (const [x0, y0, cw, ch] of ventanas) {
    const lim = 0.25 * (Math.round(341 / R.celda) * Math.round(256 / R.celda)) // 25 % del campo de 10°, en celdas
    const ev = []
    for (let b = 0; b < bins; b++) {
      let a = 0
      for (const i of por[b]) { const x = i % R.w, y = (i / R.w) | 0; if (x >= x0 && x < x0 + cw && y >= y0 && y < y0 + ch) a++ }
      if (a > peorArea) peorArea = a
      if (a >= lim) ev.push(b)
    }
    // Ventana de 1 s: destellos = transiciones / 2.
    for (let i = 0, j = 0; i < ev.length; i++) {
      while (ev[i] - ev[j] >= 1000 / BIN) j++
      const d = (i - j + 1) / 2
      if (d > peor) { peor = d; peorV = [x0, y0, cw, ch].map((v) => v * R.celda) }
    }
  }
  const lim = 0.25 * (Math.round(341 / R.celda) * Math.round(256 / R.celda))
  return { cuadros: F, segundos: +((R.t[F - 1] - R.t[0]) / 1000).toFixed(1), dibujosPorSeg: +((F - 1) / ((R.t[F - 1] - R.t[0]) / 1000)).toFixed(1),
    destellosPorSeg: peor, rectangulo: peorV, peorAreaSimultanea: +(peorArea / lim * 0.25).toFixed(3) }
})()`

await cdp('Runtime.enable'); await cdp('Page.enable')
await cdp('Page.addScriptToEvaluateOnNewDocument', { source: SONDA })
await cdp('Emulation.setDeviceMetricsOverride', { width: +W, height: +H, deviceScaleFactor: 1, mobile: +W < 768 })
await cdp('Page.navigate', { url })
await espera(3000)
// Ajustes por defecto de escritorio (sin ahorro); sin tarjetas encima.
await ev(`localStorage.clear(); localStorage.setItem('avalancha.instalar', '1')`)
await cdp('Page.navigate', { url })
for (let i = 0; i < 60 && !(await ev(`!!document.querySelector('.titulo button')`)); i++) await espera(500)
await ev(`document.querySelector('.titulo button')?.click()`)
await espera(2500)
await ev(`${modulo('/src/ui/juego.svelte.ts')}.then(({ juego: j }) => { window.__j = j; j.vistos = { ...j.vistos, compresion: true, tienda: true, derrumbes: true, punado: true, estadisticasElegidas: true } })`)
// SIN_CALMA=1: con "Reducir destellos" apagado (el peor caso; por defecto está prendido).
if (process.env.SIN_CALMA) await ev(`${modulo('/src/ui/ajustes.svelte.ts')}.then(({ ajustes }) => { ajustes.calma = false })`)
await ev(`document.querySelectorAll('.tarjeta button, .pop button').forEach((b) => /no|ahora no|cerrar|×/i.test(b.textContent) && b.click())`)

await espera(500)
await ev(`[...document.querySelectorAll('button')].find((b) => /^(Seguir|Continue)$/.test(b.textContent.trim()))?.click()`)
const tapada = () => ev(`[...document.querySelectorAll('button')].some((b) => /^(Seguir|Continue)$/.test(b.textContent.trim()) && b.offsetParent)`)
// Escenarios: pila chica (celdas grandes), pila real casi llena con mucho Caudal, pila llena en estado crítico.
const ESCENARIOS = [['chica', 6000, 7], ['creciendo', 300000, 12], ['llena', 1e7, 14]]
const res = {}
for (const [nombre, granos, caudal] of ESCENARIOS) {
  await ev(`window.__j.s = { ...window.__j.s, granos: ${granos}, caudal: ${caudal}, energia: window.__j.s.energia.mul(0).add('1e15') }`)
  // CON_AC=1: con el Segundo embudo y la Resonancia (una resonancia cae dentro de la grabación).
  if (process.env.CON_AC) await ev(`window.__j.s = { ...window.__j.s, embudo: 1, resonancia: 1, colores: [3, 2, 1, 1], coloresDesbloqueados: 4, compresiones: 1 }`)
  await espera(nombre === 'llena' ? 6000 : 3000)
  if (await tapada()) throw new Error('un cartel tapa la pila')
  if (process.env.CON_AC) await ev(`window.__j.s = { ...window.__j.s, tiempoCorrida: 28 }`)
  await ev(`(__r.t = [], __r.lum = [], __r.grabar = true)`)
  cuadros.length = 0
  await cdp('Page.startScreencast', { format: 'jpeg', quality: 70, everyNthFrame: 1 })
  await espera(6000)
  await cdp('Page.stopScreencast')
  await ev(`__r.grabar = false`)
  res[nombre] = await ev(ANALIZAR)
  writeFileSync(`${out}/${etiqueta}-${nombre}.png`, Buffer.from((await cdp('Page.captureScreenshot', { format: 'png' })).result.data, 'base64'))
  // GIF de 4 s a 15 cuadros/s con los cuadros del screencast (el más cercano a cada instante).
  const tmp = `${out}/_cuadros`
  rmSync(tmp, { recursive: true, force: true }); mkdirSync(tmp)
  if (cuadros.length > 2) {
    const t0 = cuadros[0].t
    for (let k = 0, j = 0; k < 60; k++) {
      const t = t0 + 1 + k / 15
      while (j < cuadros.length - 1 && cuadros[j + 1].t <= t) j++
      writeFileSync(`${tmp}/${String(k).padStart(3, '0')}.jpg`, Buffer.from(cuadros[j].data, 'base64'))
    }
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', '15', '-i', `${tmp}/%03d.jpg`, '-vf',
      'scale=683:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=128[p];[b][p]paletteuse=dither=bayer', `${out}/${etiqueta}-${nombre}.gif`])
  }
  rmSync(tmp, { recursive: true, force: true })
  console.log(etiqueta, nombre, JSON.stringify(res[nombre]))
}
writeFileSync(`${out}/${etiqueta}.json`, JSON.stringify(res, null, 2))
if (errores.length) console.log('errores:', errores.slice(0, 5))
edge.kill()
process.exit(0)
