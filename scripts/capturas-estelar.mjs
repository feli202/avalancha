// Capa 4: los 25 niveles estelares, en PC y celular: la ficha de cada nodo (para comprar y encendido), el planeta regente y la Radiación de Hawking.
// Controla que nada scrollee, se corte ni muestre un número roto. uso: npm run dev · node scripts/capturas-estelar.mjs [url base] [carpeta] [pc|celu|en]
import { chromium } from 'playwright-core'
import { mkdirSync, readFileSync } from 'node:fs'

const [url = 'http://localhost:5173', out = 'capturas/capa4_estelar', solo] = process.argv.slice(2)
mkdirSync(out, { recursive: true })
const REAL = readFileSync('docs/capa3/partidas/mi_partida_fin_capa2.txt', 'utf8')
/** De las 50 fichas se revisan todas y se guardan las que tienen el texto más largo o algo propio. */
const MUESTRA = ['venta-inercia', 'venta-abismo', 'venta-engarces2', 'encendido-presion', 'encendido-cristalografia', 'encendido-mutacion_plus']
const fallas = [], espera = (ms) => new Promise((r) => setTimeout(r, ms))
const b = await chromium.launch({ channel: 'msedge', args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] })

for (const [n, op, locale] of [['pc', { viewport: { width: 1366, height: 768 } }, 'es-AR'], ['celu', { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }, 'es-AR'], ['en', { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }, 'en-US']].filter(([n]) => !solo || n === solo)) {
  const ctx = await b.newContext({ ...op, serviceWorkers: 'block', locale }), p = await ctx.newPage(); p.setDefaultTimeout(30000); p.setDefaultNavigationTimeout(60000)
  p.on('pageerror', (e) => fallas.push(`${n}: ${e.message}`)); p.on('console', (m) => m.type() === 'error' && !/404/.test(m.text()) && fallas.push(`${n}: ${m.text()}`))
  const revisar = (sel) => p.evaluate((sel) => {
    const r = []
    if (document.documentElement.scrollHeight > innerHeight + 1 || document.documentElement.scrollWidth > innerWidth + 1) r.push('la página scrollea')
    const caja = document.querySelector(sel), c = caja.getBoundingClientRect()
    if (caja.scrollHeight > caja.clientHeight + 1) r.push(`${sel} no entra: ${caja.scrollHeight} de ${caja.clientHeight} px`)
    for (const el of caja.querySelectorAll('p, button, dd, span')) { const q = el.getBoundingClientRect(); if (q.width && (q.bottom > Math.min(c.bottom, innerHeight) + 1 || q.right > innerWidth + 1)) r.push(`se corta: "${el.textContent.trim().slice(0, 40)}"`) }
    if (/NaN|undefined|[×^]Infinity|\[object/.test(caja.textContent)) r.push(`texto roto: ${caja.textContent.match(/.{0,30}(NaN|undefined|[×^]Infinity|\[object).{0,20}/)[0]}`)
    return r
  }, sel)
  const foto = async (nombre, sel) => { for (const x of await revisar(sel)) fallas.push(`${n} ${nombre}: ${x}`); if (!/^(venta|encendido)/.test(nombre) || MUESTRA.includes(nombre)) await p.screenshot({ path: `${out}/${nombre}-${n}.png` }) }

  await p.goto(`${url}/privacidad.html`)
  const guardado = await p.evaluate(async (real) => {
    const g = await import('/src/guardado/guardado.ts'), c = await import('/src/core/index.ts'), r = g.importar(real), i = c.estadoInicial(), e = i.estrella
    return g.serializar({ ...r, guardadoEn: Date.now(), vistos: { ...r.vistos, capa3: true, capa4: true }, beta: { codigo: 'ABCD2345', desde: 1.71e12 }, logros: { ...r.logros, ...Object.fromEntries(Object.keys(c.RECOMPENSAS).map((k) => [k, true])) },
      estado: { ...r.estado, compresiones: 12, red: Object.fromEntries(Object.keys(r.estado.red).map((k) => [k, 4])), auto: Object.fromEntries(Object.keys(i.auto).map((k) => [k, false])),
        fuego: { ...r.estado.fuego, brasas: 5e4, brasasTotales: 4e5, fundiciones: 40, nodos: [...c.NODOS_FUEGO], temple: 120, tAct: 5100, tMax: 5900 },
        estrella: { ...e, encendida: true, colapsos: 20, masa: 9e7, masaTotal: 2e8, elementos: 25, tRecord: 3e7, tVuelta: 2e6, tAntes: 9e6, neb: 30, regente: 'cascada', orbitas: { cauce: { xp: 9e5, radio: 1, quieta: 900 }, cascada: { xp: 7e5, radio: 1.59, quieta: 9e3 }, mutaciones: { xp: 4e5, radio: 2.52, quieta: 0 } },
          vacio: { ...e.vacio, cifras: 5, rad: 1e4, radTotal: 1e6, record: 30 }, criticalidad: { ...e.criticalidad, n: 90, vuelta: 12, anterior: 20 }, antiarena: { antigranos: 9, centro: 0, rebobinada: true, implosiones: 3 }, espacio: { ...e.espacio, niveles: { ...e.espacio.niveles, criticalidad: 5, hubble: 1 } } } } })
  }, REAL)
  await p.evaluate((t) => { localStorage.clear(); localStorage.setItem('avalancha.guardado', t); localStorage.setItem('avalancha.ajustes', JSON.stringify({ estadisticas: false, estadisticasElegidas: true })) }, guardado)
  await p.goto(url); await p.addStyleTag({ content: 'details { display: none !important }' })
  await p.getByRole('button', { name: /^(Continuar|Continue)$/ }).click(); await espera(3000)
  await p.evaluate(async () => {
    const de = (r) => import(performance.getEntriesByType('resource').find((e) => r.test(e.name)).name)
    window.J = (await de(/ui\/juego\.svelte\.ts/)).juego; window.C = await import('/src/core/index.ts'); J.panel = J.ausencia = null; J.guias = []
    J.vistos = new Proxy({ ...J.vistos }, { get: (o, k) => (typeof k === 'string' && /^c\d_/.test(k) ? true : o[k]) })
    J.capa = 'cristalizacion'; J.pantalla = 'red'
  }); await espera(2000)
  const nodos = await p.evaluate(() => Object.keys(C.CFG4.estelar.nodos))
  if (process.env.SOLO !== 'capa4') for (const [cual, tiene] of [['venta', false], ['encendido', true]]) {
    await p.evaluate(([t, ns]) => { J.guias = []; J.s = { ...J.s, estrella: { ...J.s.estrella, estelar: t ? ns : [] } } }, [tiene, nodos]); await espera(400)
    for (const id of nodos) { await p.locator(`[data-nodo="${id}"]`).dispatchEvent('click'); await espera(120); await foto(`${cual}-${id}`, '.ficha') }
  }
  await p.evaluate((ns) => { J.guias = []; J.s = { ...J.s, estrella: { ...J.s.estrella, estelar: ns } }; J.capa = 'capa4'; J.pantalla = null }, nodos); await espera(1500)
  await p.getByRole('button', { name: /^(Planetas|Planets)$/ }).click(); await espera(1500); await p.locator('.cuales button').nth(1).click(); await espera(400); await foto('planetas-regente', '.panel')
  await p.locator('.opcion').filter({ hasText: /regente|ruling/i }).first().evaluate((x) => x.getAttribute('aria-pressed')).then((x) => x === 'true' || fallas.push(`${n}: el regente no sale marcado`))
  for (const x of await p.evaluate(() => { const y = document.querySelector('.panel').getBoundingClientRect(), cab = document.querySelector('main.capa4 header').getBoundingClientRect().bottom; return innerWidth > 760 ? [] : [...document.querySelectorAll('.rotulo-orbita')].filter((e) => { const c = e.getBoundingClientRect(); return c.top < cab - 1 || c.bottom > y.top + 1 }).map((e) => e.textContent) })) fallas.push(`${n}: el rótulo ${x} no entra`)
  await p.locator('.cuales button').nth(3).click(); await espera(400); await foto('planetas-cometa', '.panel')
  await p.evaluate(() => (J.s = C.salirVacio(C.tick(C.entrarVacio(J.s), 220)))); await p.getByRole('button', { name: /^(Cuadratura|La Cuadratura|Quadrature|The Quadrature)$/ }).click(); await espera(1500); await foto('vacio-hawking', '.panel')
  await ctx.close()
}
await b.close()
console.log(fallas.length ? [...new Set(fallas)].join('\n') : 'todo bien')
process.exit(fallas.length ? 1 : 0)
