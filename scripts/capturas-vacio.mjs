// Capa 4, prompt 8: recorre el Vacío por dentro y por fuera y las cinco geometrías en todas las capas, en PC y celular. Saca las capturas y
// controla que nada scrollee, se salga ni tire errores.
// uso: npm run dev · node scripts/capturas-vacio.mjs [url base] [carpeta] [pc|celu|en] [vacio|geometrias]
import { chromium } from 'playwright-core'
import { mkdirSync, readFileSync } from 'node:fs'

const [url = 'http://localhost:5173', out = 'capturas/capa4_vacio', solo, parte] = process.argv.slice(2)
mkdirSync(out, { recursive: true })
const REAL = readFileSync('docs/capa3/partidas/mi_partida_fin_capa2.txt', 'utf8')
const fallas = [], espera = (ms) => new Promise((r) => setTimeout(r, ms))
const b = await chromium.launch({ channel: 'msedge', args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] })

await Promise.all([['pc', { viewport: { width: 1366, height: 768 } }, 'es-AR'], ['celu', { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }, 'es-AR'], ['en', { viewport: { width: 1366, height: 768 } }, 'en-US']].filter(([n]) => !solo || n === solo).map(async ([n, op, locale]) => {
  const ctx = await b.newContext({ ...op, serviceWorkers: 'block', locale }), p = await ctx.newPage(); p.setDefaultTimeout(15000); p.setDefaultNavigationTimeout(30000)
  const ok = (que, x) => x || fallas.push(`${n}: ${que}`)
  p.on('pageerror', (e) => fallas.push(`${n}: ${e.message}`)); p.on('console', (m) => m.type() === 'error' && !/404/.test(m.text()) && fallas.push(`${n}: ${m.text()}`))
  /** Textos que no entran, letra chica y bloques que se pisan. */
  const revisar = () => p.evaluate(() => {
    const r = [], caja = (el) => { const x = document.createRange(); x.selectNodeContents(el); return el.matches('.que') ? x.getBoundingClientRect() : el.getBoundingClientRect() }, pisa = (a, b) => a.right > b.left + 1 && b.right > a.left + 1 && a.bottom > b.top + 1 && b.bottom > a.top + 1
    if (document.documentElement.scrollHeight > innerHeight + 1 || document.documentElement.scrollWidth > innerWidth + 1) r.push('la página scrollea')
    for (const el of document.querySelectorAll('main.capa4 *:not(svg *)')) {
      if (el.closest('.cifra, nav')) continue // π se sale de la pantalla a propósito
      const c = caja(el), t = [...el.childNodes].some((x) => x.nodeType === 3 && x.data.trim()), px = parseFloat(getComputedStyle(el).fontSize)
      if (t && (el.scrollWidth > el.clientWidth + 1 && el.clientWidth || c.right > innerWidth || c.left < 0 || c.bottom > innerHeight || c.top < 0)) r.push(`no entra: ${el.className} "${el.textContent.trim().slice(0, 40)}"`)
      if (t && px < 13) r.push(`letra de ${px} px: "${el.textContent.trim().slice(0, 30)}"`)
    }
    const m = document.querySelector('main.capa4'), bloques = m ? [...m.querySelectorAll('.que, .geo b, :scope > .panel, :scope > header dl, :scope > header nav, :scope > .energia, :scope > .salida, :scope > ul, .lamina g')] : []
    bloques.forEach((a, i) => bloques.slice(i + 1).forEach((b) => !a.contains(b) && pisa(caja(a), caja(b)) && r.push(`se pisan ${a.className.baseVal ?? a.className} y ${b.className.baseVal ?? b.className} (${a.tagName}, ${b.tagName})`)))
    return r
  })
  const foto = async (nombre) => { for (const x of await revisar()) fallas.push(`${n} ${nombre}: ${x}`); await p.screenshot({ path: `${out}/${nombre}-${n}.png` }) }
  const poner = async (vacio, estrella = {}, auto = {}) => { await p.evaluate(([v, e, a]) => (J.s = { ...J.s, estrella: { ...J.s.estrella, encendida: true, colapsos: 9, masa: 240, masaTotal: 900, tRecord: 2e4, fusion: 0, elementos: 11, ...e, vacio: { ...J.s.estrella.vacio, ...v } }, auto: { ...J.s.auto, ...a }, fuego: { ...J.s.fuego, tAct: 9e3, tMax: 1.2e4 } }), [vacio, estrella, auto]); await espera(800) }
  const v = () => p.evaluate(() => J.s.estrella.vacio)

  await p.goto(`${url}/privacidad.html`)
  const guardado = await p.evaluate(async (real) => {
    const g = await import('/src/guardado/guardado.ts'), c = await import('/src/core/index.ts'), r = g.importar(real), i = c.estadoInicial()
    return g.serializar({ ...r, guardadoEn: Date.now(), vistos: { ...r.vistos, capa3: true, capa4: true }, beta: { codigo: 'ABCD2345', desde: 1.71e12 },
      logros: { ...r.logros, ...Object.fromEntries(Object.keys(c.RECOMPENSAS).map((k) => [k, true])) }, estado: { ...i, tiempoTotal: 9e5, infinitos: 2, granos: 3e6, caudal: 60, estratos: { ...i.estratos, abiertos: 8 }, red: { ...i.red, estratos: 4 }, estrella: { ...i.estrella, encendida: true, colapsos: 3, masa: 200, masaTotal: 400, elementos: 10 } } })
  }, REAL)
  await p.evaluate((t) => { localStorage.clear(); localStorage.setItem('avalancha.guardado', t); localStorage.setItem('avalancha.ajustes', JSON.stringify({ estadisticas: false, estadisticasElegidas: true })) }, guardado)
  await p.goto(url); await p.addStyleTag({ content: 'details { display: none !important }' })
  await p.getByRole('button', { name: /^(Continuar|Continue)$/ }).click(); await espera(3000)
  await p.evaluate(async () => { window.J = (await import(performance.getEntriesByType('resource').find((e) => /ui\/juego\.svelte\.ts/.test(e.name)).name)).juego; J.panel = J.ausencia = null; J.guias = []; J.vistos = { ...J.vistos, c4_tabla: true, c4_nucleo: true, c4_familias: true, c4_planetas: true, c4_resonancias: true, c4_cometa: true, c4_piel: true, c4_estelar: true, c4_nebulosa: true } })
  const pestana = p.getByRole('button', { name: /^(Cuadratura|Quadrature)$/ })
  await p.evaluate(() => (J.capa = 'capa4')); await espera(1000)
  ok('la pestaña Vacío sale antes del Sodio', !(await pestana.count()))

  // ---- afuera, entrar, jugar y salir ----
  await poner({}); await pestana.click(); await espera(1500)
  if (parte !== 'geometrias') {
  await p.screenshot({ path: `${out}/0-guia-${n}.png` }); await p.evaluate(() => { J.vistos = { ...J.vistos, c4_vacio: true, c4_pi: true, c4_geometrias: true }; J.guias = [] }); await espera(500)
  await foto('1-afuera-cruz')
  await p.locator('.puerta .gema').click(); await espera(1500)
  ok('no entró', (await v()).adentro); ok('la barra de capas se ve adentro', await p.evaluate(() => getComputedStyle(document.querySelector('nav.capas')).visibility === 'hidden'))
  await foto('2-adentro-recien')
  const antes = await p.evaluate(() => [J.s.tiempoTotal, J.s.energia.toString()]); await espera(4000)
  ok('la vuelta de afuera se movió', await p.evaluate((a) => J.s.tiempoTotal === a[0] && J.s.energia.toString() === a[1], antes))
  await poner({ total: 1.4 }); await p.locator('main.capa4 > ul .gema').first().click({ timeout: 3000 }).catch(() => fallas.push(`${n}: no se pudo comprar adentro`)); await espera(400)
  ok('comprar adentro no hizo nada', (await v()).niveles.granos === 1); await foto('3-adentro-compra')
  await poner({ total: 11.2, gastado: 2e5, reloj: 900, niveles: { granos: 5, seguido: 4, lugar: 3 } }); await foto('4-adentro-decimal')
  await p.locator('.salida .gema').click(); await espera(1500)
  const f = await v(); ok(`al salir quedó ${JSON.stringify(f)}`, !f.adentro && f.cifras === 1 && f.radTotal > 0 && !f.niveles.granos); await foto('5-afuera-espiral')
  }
  if (parte !== 'vacio') {
  await p.evaluate(() => { J.vistos = { ...J.vistos, c4_vacio: true, c4_pi: true, c4_geometrias: true }; J.guias = [] })
  // ---- cada geometría, adentro y en todas las capas ----
  const G = ['cruz', 'espiral', 'hexagonal', 'diagonal', 'radial']
  for (let i = 0; i < 5; i++) {
    await poner({ cifras: i, rad: 40 * i ** 4, radTotal: 90 * i ** 4, record: 11 * i, mejoras: { fuerza: 2 * i, redondeo: 2 * i } }, { orbitas: { cauce: { xp: 4e4, radio: 1, quieta: 0 }, cascada: { xp: 2e4, radio: 1.59, quieta: 0 }, mutaciones: { xp: 0, radio: 4, quieta: 0 } } })
    if (i > 1) await foto(`6-afuera-${G[i]}`)
    await p.locator('.puerta .gema').click(); await poner({ total: 8 * i + 4, gastado: 0, reloj: 1200, niveles: { granos: 3, seguido: 3, lugar: 4 } }); await foto(`7-adentro-${G[i]}`); await p.evaluate((c) => (J.s = { ...J.s, estrella: { ...J.s.estrella, vacio: { ...J.s.estrella.vacio, adentro: false, cifras: c } } }), i)
    if (n === 'en') continue
    for (const [k, capa, x] of [['arena', 'arena'], ['colapso', 'capa4', 'colapso'], ['estratos', 'cristalizacion', 'estratos']]) {
      await p.evaluate(([c, y]) => { J.capa = c; if (c === 'capa4') J.sistema = y; else if (y) J.pantalla = y; J.guias = [] }, [capa, x]); await espera(k === 'arena' ? 2000 : 900)
      await p.screenshot({ path: `${out}/8-${k}-${G[i]}-${n}.png` })
    }
    await p.evaluate(() => { J.capa = 'capa4'; J.sistema = 'vacio' }); await espera(500)
  }
  await poner({ cifras: 7, rad: 1e12, radTotal: 3e13, record: 71, mejoras: { fuerza: 14, redondeo: 13 } }, { elementos: 20 }); await foto('9-muchos-decimales')
  await p.evaluate(() => { J.capa = 'automatizacion' }); await espera(700); await p.getByRole('tab', { name: /^(Vacío|Void)$/ }).click().catch(() => fallas.push(`${n}: sin pestaña del Vacío`)); await espera(400); await p.screenshot({ path: `${out}/10-automatico-${n}.png` })
  }
  await ctx.close()
}))
await b.close()
console.log(fallas.length ? [...new Set(fallas)].join('\n') : 'sin fallas')
