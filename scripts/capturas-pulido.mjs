// Pulido final: todas las pantallas compartidas y las de las Capas 1–3 con partidas nuevas, medias y reales, en 390×844, 360×640 y PC.
// Las de la Capa 4 están en revisar-capa4.mjs. Avisa si la página scrollea o si hay errores en la consola.
// uso: node scripts/capturas-pulido.mjs [url, o "local": levanta su propio servidor y lo cierra] [carpeta] [pc,celu,chico] [expresión regular con el nombre] [es-AR|en-US]
// REVISAR=1: además lista textos cortados o pisados, botones tapados y, en celular, controles de menos de 44×44 px.
import { chromium } from 'playwright-core'
import { mkdirSync, readFileSync } from 'node:fs'
import { revisar, zonas } from './revisar.mjs'

const [donde = 'local', out = 'capturas/pulido/despues', solo = 'pc,celu,chico', filtro = '', locale = 'es-AR'] = process.argv.slice(2)
mkdirSync(out, { recursive: true })
const vite = donde === 'local' && await (await (await import('vite')).createServer({ server: { host: '127.0.0.1', port: 5200 }, logLevel: 'error' })).listen()
const url = vite ? vite.resolvedUrls.local[0].replace(/\/$/, '') : donde
await fetch(`${url}/src/main.ts`) // en frío el primer pedido puede tardar un minuto: que no lo pague la primera captura
const lee = (f) => readFileSync(f, 'utf8'), espera = (ms) => new Promise((r) => setTimeout(r, ms)), fallas = new Set()
const TEXTO = { real: lee('docs/capa3/partidas/mi_partida_fin_capa2.txt'), media: lee('tests/fixtures/mitad_capa2.json'), infinito: lee('tests/fixtures/guardado_capa1_infinito.json') }
const celu = (width, height) => ({ viewport: { width, height }, deviceScaleFactor: 2, isMobile: true, hasTouch: true })
const TAMANOS = { pc: { viewport: { width: 1366, height: 768 } }, itch: { viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1.5 } /* 1920×1080, para la tienda */, celu: celu(390, 844), chico: celu(360, 640) }
const b = await chromium.launch({ channel: 'msedge', args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] })

/** Abre el juego con una partida ('' = nueva). cambio: función que corre en la página y ajusta la partida leída. */
async function abrir(n, partida, cambio, entrar = true) {
  const ctx = await b.newContext({ ...TAMANOS[n], serviceWorkers: 'block', locale }), p = await ctx.newPage()
  p.setDefaultTimeout(8000); p.setDefaultNavigationTimeout(40000)
  p.on('pageerror', (e) => fallas.add(`${n}: ${e.message}`)); p.on('console', (m) => m.type() === 'error' && !/404/.test(m.text()) && fallas.add(`${n}: ${m.text()}`))
  await p.goto(`${url}/privacidad.html`)
  await p.evaluate(async ([t, cambio]) => {
    localStorage.clear()
    for (const [k, v] of [['avalancha.comunidad', '1'], ['avalancha.instalar', '1'], ['avalancha.ajustes', JSON.stringify({ estadisticasElegidas: true, estadisticas: false })]]) localStorage.setItem(k, v)
    if (t === null) return
    const g = await import('/src/guardado/guardado.ts'), c = await import('/src/core/index.ts')
    let r = t ? (t.trim().startsWith('{') ? g.deserializar(t) : g.importar(t)) : { estado: c.estadoInicial(), vistos: { guias: true }, record: 0, logros: {} }
    r = { ...r, guardadoEn: Date.now() }
    if (cambio) r = new Function('r', 'c', cambio)(r, c)
    localStorage.setItem('avalancha.guardado', g.serializar(r))
  }, [partida === '' ? null : TEXTO[partida] ?? '', cambio])
  await p.goto(url); await p.addStyleTag({ content: '#app > details, .juego ~ details { display: none !important }' }); await espera(1500)
  if (entrar) { await p.locator('.titulo button').first().click(); await espera(400) }
  await p.evaluate(async () => { window.J = globalThis.juego ?? window.juego })
  return { ctx, p }
}
const foto = async (p, n, nombre, prepara, ms = 900) => {
  if (filtro && !new RegExp(filtro).test(nombre)) return
  try {
    await prepara?.(); await espera(ms)
    if (await p.evaluate(() => { const d = document.documentElement; return d.scrollHeight > innerHeight + 1 || d.scrollWidth > innerWidth + 1 })) fallas.add(`${nombre} · ${n}: la página scrollea`)
    if (process.env.REVISAR) for (const x of new Set([...await revisar(p), ...(n === 'pc' ? [] : await zonas(p))])) fallas.add(`${nombre} · ${n}: ${x}`)
    await p.screenshot({ path: `${out}/${nombre}-${n}.png` })
  } catch (e) { fallas.add(`${nombre} · ${n}: no se pudo (${e.message.split('\n')[0]})`) }
}
const quieta = (p) => p.evaluate(() => { J.panel = J.ausencia = J.aviso = J.logro = null; Object.defineProperty(J, 'guias', { get: () => [], set() {} }) })
const ir = (p, capa, pantalla) => () => p.evaluate(([c, d]) => { J.panel = null; J.capa = c; if (d) J.pantalla = d }, [capa, pantalla])
const panel = (p, k, i) => async () => { await p.evaluate((k) => (J.panel = k), k); await espera(400); if (i !== undefined) await p.locator('[role=dialog] [role=tab], dialog [role=tab]').nth(i).click() }
const todo = 'vistos: { ...r.vistos, guias: true, cristales: true, capa3: true }'

// Cada grupo es una pestaña propia: no dependen entre sí.
const GRUPOS = [
  [/^0/, async (n) => { // el título y el primer minuto, de verdad
    const { ctx, p } = await abrir(n, '', null, false)
    await foto(p, n, '00-titulo-nueva', null, 600)
    await p.locator('.titulo button').first().click()
    for (const [i, ms] of [[1, 900], [2, 1500], [3, 1500]]) await foto(p, n, `01-inicio-${i}`, null, ms)
    const v = TAMANOS[n].viewport, toca = () => p.mouse.click(v.width / 2, v.height * 0.42)
    await foto(p, n, '02-primer-toque', toca, 250); await foto(p, n, '02-primer-toque-despues', null, 1200)
    await foto(p, n, '03-tienda-aparece', async () => { for (let i = 0; i < 12; i++) { await toca(); await espera(250) } }, 1500)
    await foto(p, n, '04-minuto-uno', null, 12000)
    await ctx.close()
  }],
  [/^1/, async (n) => { // Capa 1 a los 10 min y con una Compresión lista
    const { ctx, p } = await abrir(n, 'vacia', `const e = r.estado, D = e.energia.constructor; return { ...r, estado: { ...e, energia: D.pow10(16), maxEnergia: D.pow10(16), granos: 6e4, compresiones: 1, tiempoTotal: 700, coloresDesbloqueados: 3 }, vistos: { guias: true, punado: true } }`)
    await p.evaluate(() => { J.vistos = { ...J.vistos } }); await foto(p, n, '10-arena-guias', null, 2500); await quieta(p)
    await foto(p, n, '11-arena-media', null, 2500)
    for (const [i, k] of ['juego', 'sonido', 'partida', 'creditos', 'x5', 'x6'].entries()) if (i < await p.evaluate(async () => { J.panel = 'ajustes'; await new Promise((r) => setTimeout(r, 400)); return document.querySelectorAll('[role=dialog] [role=tab], dialog [role=tab]').length })) await foto(p, n, `12-ajustes-${i}-${k}`, panel(p, 'ajustes', i))
    await foto(p, n, '13-logros', panel(p, 'logros')); await foto(p, n, '14-estadisticas', panel(p, 'estadisticas')); await foto(p, n, '15-ayuda', panel(p, 'ayuda'))
    await ctx.close()
  }],
  [/^2/, async (n) => { // Capa 2
    const { ctx, p } = await abrir(n, 'media', `return { ...r, ${todo.replace('capa3: true', 'capa3: false')} }`); await quieta(p)
    await foto(p, n, '20-arena-c2', null, 3500)
    for (const x of ['red', 'relicario', 'estratos', 'defectos', 'escarcha']) await foto(p, n, `21-${x}`, ir(p, 'cristalizacion', x), 1800)
    await foto(p, n, '22-automatizacion', ir(p, 'automatizacion'))
    await ctx.close()
  }],
  [/^3/, async (n) => { // Capa 3
    const { ctx, p } = await abrir(n, 'real', `const e = r.estado, i = c.estadoInicial(), D = e.energia.constructor
      return { ...r, ${todo}, beta: { codigo: 'ABCD2345', desde: 1.71e12 }, estado: { ...e, infinitos: 12, compresiones: 9, escarcha: { ...e.escarcha, abierta: true }, fuego: { ...e.fuego, brasas: 5e3, brasasTotales: 4e4, fundiciones: 14, nodos: c.NODOS_FUEGO.slice(0, 14), vidrio: D.pow10(20), temple: 40, tAct: 2100, tMax: 2600 } } }`); await quieta(p)
    await foto(p, n, '30-arena-c3', null, 3500); await foto(p, n, '31-motor', ir(p, 'motor'), 2200)
    for (let i = 1; i < 5; i++) await foto(p, n, `32-motor-${i}`, () => p.locator('main [role=tab]:visible').nth(i).click({ timeout: 1200 }))
    for (const x of ['red', 'relicario', 'estratos', 'defectos', 'escarcha']) await foto(p, n, `33-${x}`, ir(p, 'cristalizacion', x), 1800)
    await foto(p, n, '34-automatizacion', ir(p, 'automatizacion')); await foto(p, n, '35-logros', panel(p, 'logros')); await foto(p, n, '36-estadisticas', panel(p, 'estadisticas'))
    await ctx.close()
  }],
  [/^6/, async (n) => { // la partida real tal cual: vuelve después de 7 horas, la Arena, las Estadísticas y la Red llena
    const { ctx, p } = await abrir(n, 'real', `return { ...r, ${todo}, guardadoEn: Date.now() - 7 * 3600e3 }`, false)
    await foto(p, n, '60-regreso', async () => { await p.locator('.titulo button').first().click(); await p.waitForFunction(() => J.ausencia, null, { timeout: 30000 }) }, 1200)
    await quieta(p); await foto(p, n, '61-arena', null, 2500)
    for (const i of [2, 3, 4]) await foto(p, n, `62-estadisticas-${i}`, panel(p, 'estadisticas', i))
    await foto(p, n, '63-red', ir(p, 'cristalizacion', 'red'), 1800)
    await ctx.close()
  }],
  [/^7/, async (n) => { // los carteles de lo nuevo, uno por vez, sobre lo que señalan
    const { ctx, p } = await abrir(n, 'vacia', `const e = r.estado, D = e.energia.constructor; return { ...r, estado: { ...e, energia: D.pow10(9.1), maxEnergia: D.pow10(9.1), granos: 2e4, niveles: { ...e.niveles, caudal: 7, ambar: 13, coral: 8 }, tiempoTotal: 200, coloresDesbloqueados: 3 }, vistos: { guias: true, punado: true } }`)
    await espera(12000) // que termine de aparecer la tienda
    await p.evaluate(() => { window.guia = (k) => { J.vistos = { ...J.vistos, guias: false }; J.guias = [k] } })
    for (const k of ['compresion', 'ayuda', 'estadisticas', 'zoom', 'tienda', 'color2']) await foto(p, n, `70-guia-${k}`, () => p.evaluate((k) => window.guia(k), k), 700)
    await ctx.close()
  }],
  [/^8/, async (n) => { // lo mismo con las Capas 2 y 3
    const { ctx, p } = await abrir(n, 'real', `const e = r.estado, i = c.estadoInicial(), D = e.energia.constructor
      return { ...r, ${todo}, estado: { ...e, fuego: { ...e.fuego, brasas: 5e3, brasasTotales: 4e4, fundiciones: 14, nodos: c.NODOS_FUEGO.slice(0, 14), vidrio: D.pow10(20), temple: 40, tAct: 2100, tMax: 2600 } } }`)
    await p.evaluate(() => { J.panel = J.ausencia = J.aviso = J.logro = null; Object.defineProperty(J, 'guias', { get: () => window.G ?? [], set() {} }) })
    for (const [k, capa, pantalla] of [['c3_fundicion', 'arena'], ['c2_cristales', 'cristalizacion', 'red'], ['c2_red', 'cristalizacion', 'red'], ['c3_motor', 'motor']])
      await foto(p, n, `80-guia-${k}`, async () => { await ir(p, 'automatizacion')(); await p.evaluate((k) => { window.G = [k] }, k); await ir(p, capa, pantalla)() }, 1500)
    await ctx.close()
  }],
  [/^4/, async (n) => { // volver después de 3 horas
    const { ctx, p } = await abrir(n, 'media', `return { ...r, ${todo.replace('capa3: true', 'capa3: false')}, guardadoEn: Date.now() - 3 * 3600e3 }`, false)
    await foto(p, n, '40-titulo-continuar', null, 600)
    await foto(p, n, '41-regreso', async () => { await p.locator('.titulo button').first().click(); await p.waitForFunction(() => J.ausencia, null, { timeout: 30000 }) }, 1200)
    await ctx.close()
  }],
]
const pide = filtro.match(/^\^?(\d)/)?.[1]
const cola = solo.split(',').flatMap((n) => GRUPOS.filter(([g]) => !pide || g.test(pide)).map(([, f]) => () => f(n).catch((e) => fallas.add(`${n}: ${e.message.split('\n')[0]}`))))
await Promise.all([0, 1, 2].map(async () => { while (cola.length) await cola.shift()() })) // de a tres pestañas: más agotan la memoria
await b.close(); await vite?.close?.()
console.log(fallas.size ? [...fallas].sort().join('\n') : 'sin fallas')
process.exit(0)
