// Qué sigue corriendo sin verse: por pantalla, a la vista, con un panel opaco encima (Logros) y con la pestaña oculta, por segundo:
// pedidos de cuadro atendidos, dibujos WebGL, mensajes de los workers, temporizadores, CPU del hilo principal (ms) y animaciones CSS sin fin en marcha.
// Los fps absolutos dependen de la máquina: comparar siempre dos corridas de la misma tanda.
// uso: node scripts/medir-tapado.mjs [local | url] [normal,ahorro,movimiento] [arena,motor,…]
import { chromium } from 'playwright-core'
import { readFileSync } from 'node:fs'

const [donde = 'local', modos = 'normal', solo] = process.argv.slice(2)
const vite = donde === 'local' && await (await (await import('vite')).createServer({ server: { host: '127.0.0.1', port: 5230 }, logLevel: 'error' })).listen()
const url = vite ? vite.resolvedUrls.local[0].replace(/\/$/, '') : donde
const espera = (ms) => new Promise((r) => setTimeout(r, ms)), REAL = readFileSync('docs/capa3/partidas/mi_partida_fin_capa2.txt', 'utf8')
const MODOS = { normal: { calma: true, bateria: false }, ahorro: { calma: true, bateria: true }, movimiento: { calma: true, bateria: false, reducirDestellos: true } }
const PANTALLAS = { arena: ['arena'], red: ['cristalizacion', 'red'], relicario: ['cristalizacion', 'relicario'], estratos: ['cristalizacion', 'estratos'], escarcha: ['cristalizacion', 'escarcha'], motor: ['motor'], automatizacion: ['automatizacion'],
  colapso: ['capa4', 'colapso'], vacio: ['capa4', 'vacio'], planetas: ['capa4', 'planetas'], criticalidad: ['capa4', 'criticalidad'] }
const CERO = '{ raf: 0, gl: 0, msj: 0, reloj: 0 }'
const SONDA = `(() => {
  const m = window.__m = ${CERO}, raf = window.requestAnimationFrame, si = window.setInterval, st = window.setTimeout, W = window.Worker
  // Playwright no puede ocultar una pestaña: se simula lo que hace el navegador (sin cuadros, temporizadores de a uno por segundo).
  let oculta = false; const cola = new Map(), nuevo = new Map(), caf = window.cancelAnimationFrame
  Object.defineProperty(document, 'hidden', { get: () => oculta }); Object.defineProperty(document, 'visibilityState', { get: () => (oculta ? 'hidden' : 'visible') })
  window.__ocultar = (si) => { oculta = si; document.dispatchEvent(new Event('visibilitychange')); if (!si) for (const [id, f] of [...cola]) { cola.delete(id); nuevo.set(id, window.requestAnimationFrame(f)) } }
  window.cancelAnimationFrame = (id) => { cola.delete(id); caf(nuevo.get(id) ?? id) }
  window.requestAnimationFrame = (f) => { const id = raf((t) => { if (oculta) return void cola.set(id, f); m.raf++; f(t) }); return id }
  window.setTimeout = (f, ms, ...a) => st((...b) => { m.reloj++; typeof f === 'function' && f(...b) }, oculta ? Math.max(1000, ms) : ms, ...a)
  const ultimo = new Map()
  window.setInterval = (f, ms, ...a) => { const k = {}; return si((...b) => { if (oculta && performance.now() - (ultimo.get(k) ?? 0) < 990) return; ultimo.set(k, performance.now()); m.reloj++; f(...b) }, ms, ...a) }
  window.Worker = class extends W { constructor(...a) { super(...a); this.addEventListener('message', () => m.msj++) } }
  for (const f of ['drawArrays', 'drawElements']) { const o = WebGL2RenderingContext.prototype[f]; WebGL2RenderingContext.prototype[f] = function (...a) { m.gl++; return o.apply(this, a) } }
})()`
const b = await chromium.launch({ channel: 'msedge', args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] })
for (const modo of modos.split(',')) {
  const p = await (await b.newContext({ viewport: { width: 1366, height: 768 }, serviceWorkers: 'block', locale: 'es-AR' })).newPage(), cdp = await p.context().newCDPSession(p)
  p.on('pageerror', (e) => console.log('ERROR', e.message)); await cdp.send('Performance.enable'); await p.addInitScript(SONDA)
  await p.goto(`${url}/privacidad.html`)
  await p.evaluate(async ([real, aj]) => {
    const g = await import('/src/guardado/guardado.ts'), c = await import('/src/core/index.ts'), r = g.importar(real), e = r.estado, i = c.estadoInicial(), D = e.energia.constructor
    localStorage.clear(); for (const k of ['comunidad', 'instalar']) localStorage.setItem(`avalancha.${k}`, '1')
    localStorage.setItem('avalancha.ajustes', JSON.stringify({ estadisticas: false, estadisticasElegidas: true, ...aj }))
    localStorage.setItem('avalancha.guardado', g.serializar({ ...r, guardadoEn: Date.now(), vistos: { ...r.vistos, guias: true, cristales: true, capa3: true, capa4: true }, beta: { codigo: 'ABCD2345', desde: 1.71e12 },
      estado: { ...e, infinitos: 12, compresiones: 9, escarcha: { ...e.escarcha, abierta: true }, fuego: { ...e.fuego, brasas: 5e4, brasasTotales: 4e5, fundiciones: 40, nodos: c.NODOS_FUEGO, vidrio: D.pow10(60), tAct: 5100, tMax: 5900 },
        estrella: { ...i.estrella, encendida: true, colapsos: 9, masa: 240, masaTotal: 900, elementos: 25, tRecord: 2e4, tVuelta: 14000 } } }))
  }, [REAL, MODOS[modo]])
  await p.goto(url); await p.locator('.titulo button').first().click(); await espera(2500)
  await p.evaluate(async () => { window.J = globalThis.juego ?? window.juego; J.panel = J.ausencia = null; J.guias = []; Object.defineProperty(J, 'guias', { get: () => [], set() {} }) })
  for (const n of solo ? solo.split(',') : Object.keys(PANTALLAS)) {
    const [capa, sub] = PANTALLAS[n]
    await p.evaluate(([c, d]) => { J.panel = null; J.capa = c; if (c === 'capa4') J.sistema = d; else if (d) J.pantalla = d }, [capa, sub])
    await espera(2200)
    for (const que of ['a la vista', 'con panel', 'oculta']) {
      if (que === 'con panel') { await p.evaluate(() => (J.panel = 'logros')); await espera(2500) }
      if (que === 'oculta') { await p.evaluate(() => { J.panel = null; __ocultar(true) }); await espera(1200) }
      const cpu = async () => (await cdp.send('Performance.getMetrics')).metrics.find((x) => x.name === 'TaskDuration').value
      await p.evaluate(() => Object.assign(__m, { raf: 0, gl: 0, msj: 0, reloj: 0 })); const c0 = await cpu(), t0 = Date.now()
      await espera(2000)
      const s = (Date.now() - t0) / 1000, c1 = await cpu()
      const [m, css] = await p.evaluate(() => [{ ...__m }, document.getAnimations().filter((a) => a.playState === 'running' && a.effect.getComputedTiming().iterations === Infinity && !a.effect.target.closest('.pantalla')).length])
      const v = (x) => (x / s).toFixed(0).padStart(5)
      console.log(`${modo.padEnd(10)} ${n.padEnd(14)} ${que.padEnd(10)} cuadros ${v(m.raf)}  gl ${v(m.gl)}  worker ${v(m.msj)}  relojes ${v(m.reloj)}  cpu ${v((c1 - c0) * 1000)} ms  css ${String(css).padStart(3)}`)
    }
    await p.evaluate(() => __ocultar(false))
  }
  await p.context().close()
}
await b.close(); await vite?.close?.()
process.exit(0)
