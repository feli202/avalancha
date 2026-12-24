// Capa 4, prompt 6: cada mecánica de las Capas 1 a 3 con la piel de la Capa 4, en PC y celular. Controla que nada scrollee, se salga ni tire errores.
// uso: npm run dev · node scripts/capturas-pieles.mjs [url base] [carpeta] [pc|celu|en] [filtro de nombre]
import { chromium } from 'playwright-core'
import { mkdirSync, readFileSync } from 'node:fs'

const [url = 'http://localhost:5173', out = 'capturas/capa4_pieles', solo, filtro = ''] = process.argv.slice(2)
mkdirSync(out, { recursive: true })
const REAL = readFileSync('docs/capa3/partidas/mi_partida_fin_capa2.txt', 'utf8')
const fallas = [], espera = (ms) => new Promise((r) => setTimeout(r, ms))
const b = await chromium.launch({ channel: 'msedge', args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] })

await Promise.all([['pc', { viewport: { width: 1366, height: 768 } }, 'es-AR'], ['celu', { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }, 'es-AR'], ['en', { viewport: { width: 1366, height: 768 } }, 'en-US']].filter(([n]) => (solo ? n === solo : n !== 'en')).map(async ([n, op, locale]) => {
  const ctx = await b.newContext({ ...op, serviceWorkers: 'block', locale }), p = await ctx.newPage(); p.setDefaultTimeout(15000); p.setDefaultNavigationTimeout(60000)
  p.on('pageerror', (e) => fallas.push(`${n}: ${e.message}`)); p.on('console', (m) => m.type() === 'error' && !/404/.test(m.text()) && fallas.push(`${n}: ${m.text()}`))
  const revisar = () => p.evaluate(() => {
    const r = []
    if (document.documentElement.scrollHeight > innerHeight + 1 || document.documentElement.scrollWidth > innerWidth + 1) r.push('la página scrollea')
    for (const el of document.querySelectorAll('main *, .tienda *, header *')) {
      const c = el.getBoundingClientRect(), t = [...el.childNodes].some((x) => x.nodeType === 3 && x.data.trim())
      if (!t || !c.width || el.closest("svg, nav, .sr, .rail") || getComputedStyle(el).visibility === 'hidden') continue
      let caja = el.parentElement; while (caja && !/auto|scroll/.test(getComputedStyle(caja).overflowY)) caja = caja.parentElement
      if (!caja && (c.right > innerWidth + 1 || c.left < -1 || c.bottom > innerHeight + 1)) r.push(`se sale: ${el.className} "${el.textContent.trim().slice(0, 40)}"`)
    }
    return r
  })
  const foto = async (nombre, antes) => {
    if (filtro && !nombre.includes(filtro)) return
    await antes?.(); await espera(1400)
    for (const x of await revisar()) fallas.push(`${n} ${nombre}: ${x}`)
    await p.screenshot({ path: `${out}/${nombre}-${n}.png` })
  }
  const ir = (capa, x = {}) => () => p.evaluate(([c, y]) => { J.capa = c; Object.assign(J, y) }, [capa, x])

  await p.goto(`${url}/privacidad.html`)
  const guardado = await p.evaluate(async (real) => {
    const g = await import('/src/guardado/guardado.ts'), c = await import('/src/core/index.ts'), r = g.importar(real)
    const e = r.estado, i = c.estadoInicial()
    return g.serializar({ ...r, guardadoEn: Date.now(), vistos: { ...r.vistos, capa3: true, capa4: true, c4_tabla: true, c4_nucleo: true, c4_familias: true }, beta: { codigo: 'ABCD2345', desde: 1.71e12 },
      logros: { ...r.logros, ...Object.fromEntries(Object.keys(c.RECOMPENSAS).map((k) => [k, true])) },
      estado: { ...e, infinitos: 12, compresiones: 9, fuego: { ...e.fuego, brasas: 5e4, brasasTotales: 4e5, fundiciones: 40, nodos: Object.keys(i.red).filter((k) => c.NODOS_FUEGO.includes(k)), vidrio: e.cristales.constructor.pow10(60), temple: 120, tAct: 5100, tMax: 5900, optica: { ...i.fuego.optica, lupa: 1, espejo: 1 } },
        estrella: { ...i.estrella, encendida: true, colapsos: 9, masa: 5e4, masaTotal: 9e4, elementos: 14, tRecord: 15000, tVuelta: 14000, neb: 7.5, nebulosa: { condensacion: 3, brillo: 2, acrecion: 0 }, telescopio: { espejo: 1, placa: 0 }, estelar: ['ruptura', 'estratos', 'mutacion_plus'] } } })
  }, REAL)
  await p.evaluate((t) => { localStorage.clear(); localStorage.setItem('avalancha.guardado', t); localStorage.setItem('avalancha.ajustes', JSON.stringify({ estadisticas: false, estadisticasElegidas: true })) }, guardado)
  await p.goto(url); await p.addStyleTag({ content: 'details { display: none !important }' })
  await p.getByRole('button', { name: /^(Continuar|Continue)$/ }).click(); await espera(3000)
  await p.evaluate(async () => { window.J = (await import(performance.getEntriesByType('resource').find((e) => /ui\/juego\.svelte\.ts/.test(e.name)).name)).juego; J.panel = J.ausencia = null; Object.defineProperty(J, 'guias', { get: () => [], set() {} }); J.vistos = { ...J.vistos, ...Object.fromEntries(['cristales', 'red_anillo3', 'temple', 'optica'].map((k) => [k, true])) } })

  await foto('1-arena', async () => { await ir('arena')(); await p.waitForFunction(() => J.radioPila > 120, null, { timeout: 12000 }).catch(() => {}) })
  await foto('2-relicario', ir('cristalizacion', { pantalla: 'relicario' }))
  await foto('3-red', ir('cristalizacion', { pantalla: 'red' }))
  await foto('4-estratos', ir('cristalizacion', { pantalla: 'estratos' }))
  await foto('5-defectos', ir('cristalizacion', { pantalla: 'defectos' }))
  await foto('6-escarcha', ir('cristalizacion', { pantalla: 'escarcha' }))
  await foto('7-motor', ir('motor'))
  if (!filtro || 'motor'.includes(filtro) || /^8/.test(filtro)) {
    const pestanas = await p.locator('main [role=tab]:visible').count()
    for (let i = 1; i < pestanas; i++) await foto(`8-motor-${i}`, () => p.locator('main [role=tab]:visible').nth(i).click({ timeout: 1500 }).catch(() => {}))
  }
  await foto('9-automatizacion', ir('automatizacion'))
  await ctx.close()
}))
await b.close()
console.log(fallas.length ? [...new Set(fallas)].join('\n') : 'sin fallas')
