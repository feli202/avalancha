// Capa 4, prompt 9: el Pozo gravitatorio (de a ratos, casi siempre, siempre), la Velocidad de la luz y el tiempo guardado, en su pantalla, en la
// Arena y en el Vacío, en PC y celular. Saca las capturas y controla que nada scrollee, se salga ni tire errores.
// uso: npm run dev · node scripts/capturas-espacio.mjs [url base] [carpeta] [pc|celu|en]
import { chromium } from 'playwright-core'
import { mkdirSync, readFileSync } from 'node:fs'

const [url = 'http://localhost:5173', out = 'capturas/capa4_espacio', solo] = process.argv.slice(2)
mkdirSync(out, { recursive: true })
const REAL = readFileSync('docs/capa3/partidas/mi_partida_fin_capa2.txt', 'utf8')
const fallas = [], espera = (ms) => new Promise((r) => setTimeout(r, ms))
const b = await chromium.launch({ channel: 'msedge', args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] })

await Promise.all([['pc', { viewport: { width: 1366, height: 768 } }, 'es-AR'], ['celu', { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }, 'es-AR'], ['en', { viewport: { width: 1366, height: 768 } }, 'en-US']].filter(([n]) => !solo || n === solo).map(async ([n, op, locale]) => {
  const ctx = await b.newContext({ ...op, serviceWorkers: 'block', locale }), p = await ctx.newPage(); p.setDefaultTimeout(15000); p.setDefaultNavigationTimeout(30000)
  const ok = (que, x) => x || fallas.push(`${n}: ${que}`)
  p.on('pageerror', (e) => fallas.push(`${n}: ${e.message}`)); p.on('console', (m) => m.type() === 'error' && !/404/.test(m.text()) && fallas.push(`${n}: ${m.text()}`))
  const revisar = () => p.evaluate(() => {
    const r = [], caja = (el) => el.getBoundingClientRect(), pisa = (a, b) => a.right > b.left + 1 && b.right > a.left + 1 && a.bottom > b.top + 1 && b.bottom > a.top + 1
    if (document.documentElement.scrollHeight > innerHeight + 1 || document.documentElement.scrollWidth > innerWidth + 1) r.push('la página scrollea')
    for (const el of document.querySelectorAll('main.capa4 *:not(svg *)')) {
      if (el.closest('.cifra, nav')) continue
      const c = caja(el), t = [...el.childNodes].some((x) => x.nodeType === 3 && x.data.trim()), px = parseFloat(getComputedStyle(el).fontSize)
      if (t && (el.scrollWidth > el.clientWidth + 1 && el.clientWidth || c.right > innerWidth || c.left < 0 || c.bottom > innerHeight || c.top < 0)) r.push(`no entra: ${el.className} "${el.textContent.trim().slice(0, 40)}"`)
      if (t && px < 13) r.push(`letra de ${px} px: "${el.textContent.trim().slice(0, 30)}"`)
    }
    if (document.querySelector('main.capa4 canvas')?.getContext('webgl2')?.isContextLost()) r.push('la escena perdió el contexto: no se dibuja')
    for (const el of document.querySelectorAll('main.capa4 nav .nombre')) if (el.scrollWidth > el.clientWidth + 1) r.push(`pestaña cortada: ${el.textContent}`)
    const m = document.querySelector('main.capa4'), bloques = m ? [...m.querySelectorAll('.geo b, :scope > .panel, :scope > header dl, :scope > header nav, :scope > .energia, :scope > .salida, :scope > ul, .lamina .via, nav.capas')] : []
    bloques.forEach((a, i) => bloques.slice(i + 1).forEach((b) => !a.contains(b) && pisa(caja(a), caja(b)) && r.push(`se pisan ${a.className.baseVal ?? a.className} y ${b.className.baseVal ?? b.className} (${a.tagName}, ${b.tagName})`)))
    return r
  })
  const foto = async (nombre) => { for (const x of await revisar()) fallas.push(`${n} ${nombre}: ${x}`); await p.screenshot({ path: `${out}/${nombre}-${n}.png` }) }
  const poner = async (elementos, espacio = {}, niveles = {}, vacio = {}, ms = 2600) => { await p.evaluate(([z, e, k, v]) => (J.s = { ...J.s, estrella: { ...J.s.estrella, masa: 4000, masaTotal: 9000, elementos: z, fusion: 0, espacio: { ...J.s.estrella.espacio, ...e, niveles: { ...J.s.estrella.espacio.niveles, ...k } }, vacio: { ...J.s.estrella.vacio, ...v } } }), [elementos, espacio, niveles, vacio]); await espera(ms) }
  const esp = () => p.evaluate(() => J.s.estrella.espacio)
  const ir = (capa, sistema) => p.evaluate(([c, s]) => { J.capa = c; if (s) J.sistema = s; J.guias = [] }, [capa, sistema])

  await p.goto(`${url}/privacidad.html`)
  const guardado = await p.evaluate(async (real) => {
    const g = await import('/src/guardado/guardado.ts'), c = await import('/src/core/index.ts'), r = g.importar(real), i = c.estadoInicial()
    return g.serializar({ ...r, guardadoEn: Date.now(), vistos: { ...r.vistos, capa3: true, capa4: true }, beta: { codigo: 'ABCD2345', desde: 1.71e12 },
      logros: { ...r.logros, ...Object.fromEntries(Object.keys(c.RECOMPENSAS).map((k) => [k, true])) }, estado: { ...i, tiempoTotal: 9e5, infinitos: 2, granos: 3e6, caudal: 60, estratos: { ...i.estratos, abiertos: 8 }, red: { ...i.red, estratos: 4 }, estrella: { ...i.estrella, encendida: true, colapsos: 9, masa: 200, masaTotal: 900, elementos: 8 } } })
  }, REAL)
  await p.evaluate((t) => { localStorage.clear(); localStorage.setItem('avalancha.guardado', t); localStorage.setItem('avalancha.ajustes', JSON.stringify({ estadisticas: false, estadisticasElegidas: true })) }, guardado)
  await p.goto(url); await p.addStyleTag({ content: 'details { display: none !important }' })
  await p.getByRole('button', { name: /^(Continuar|Continue)$/ }).click(); await espera(3000)
  await p.evaluate(async () => {
    window.J = (await import(performance.getEntriesByType('resource').find((e) => /ui\/juego\.svelte\.ts/.test(e.name)).name)).juego; J.panel = J.ausencia = null; J.guias = []
    J.vistos = { ...J.vistos, ...Object.fromEntries(['tabla', 'nucleo', 'familias', 'planetas', 'resonancias', 'cometa', 'piel', 'estelar', 'nebulosa', 'vacio', 'pi', 'geometrias'].map((k) => [`c4_${k}`, true])) }
  })
  const pestana = p.getByRole('button', { name: /^(Espacio-tiempo|Spacetime)$/ })
  await ir('capa4', 'colapso'); await espera(1000)
  ok('la pestaña sale antes del Flúor', !(await pestana.count()))

  // ---- su pantalla: guía, de a ratos, casi siempre, siempre ----
  await poner(9, { reloj: 2 }); await pestana.click(); await espera(1500); await p.screenshot({ path: `${out}/0-guia-${n}.png` })
  ok('no salió la guía del Pozo', await p.evaluate(() => J.guias.includes?.('c4_pozo') || J.vistos.c4_pozo || !!document.querySelector('[class*=guia]')))
  await p.evaluate(() => { J.vistos = { ...J.vistos, c4_pozo: true, c4_luz: true, c4_tiempo: true, c4_suelta: true }; J.guias = [] })
  await poner(9, { reloj: 1 }); await foto('1-de-a-ratos-activo')
  await poner(9, { reloj: 150 }); await foto('2-de-a-ratos-recarga')
  const antes = await esp(); await p.locator('.panel li .gema').first().click(); await espera(300)
  ok('comprar Duración no hizo nada', (await esp()).niveles.pozo_dura === antes.niveles.pozo_dura + 1)
  await poner(18, { reloj: 5, guardado: 1130 }, { pozo_dura: 4, pozo_recarga: 3, pozo_fuerza: 5, luz: 3, tiempo: 2 }); await foto('3-casi-siempre')
  await poner(18, { reloj: 5, guardado: 3600 }, { pozo_dura: 5, pozo_recarga: 4, pozo_fuerza: 20, luz: 20, tiempo: 5, suelta: 1 }); await foto('4-siempre')
  await ir('capa4', 'colapso'); await espera(1200); await foto('5-colapso')

  // ---- la Arena: el aro, el centro hundido y la onda de luz ----
  await poner(9, { reloj: 1 }, { pozo_dura: 1, pozo_recarga: 1, luz: 0, tiempo: 0, suelta: 0 }, {}, 0); await ir('arena'); await espera(3500); await p.screenshot({ path: `${out}/6-arena-activo-${n}.png` })
  await poner(9, { reloj: 100 }); await p.screenshot({ path: `${out}/7-arena-recarga-${n}.png` })
  await poner(15, { reloj: 100 }); for (const i of [1, 2, 3]) { await p.screenshot({ path: `${out}/8-arena-luz${i}-${n}.png` }); await espera(150) }

  // ---- soltar el tiempo en el Vacío ----
  await p.evaluate(() => (J.s = { ...J.s, auto: { ...J.s.auto, vacio: false } }))
  await poner(18, { reloj: 100, guardado: 1800 }, { tiempo: 2 }, { cifras: 1, record: 5, radTotal: 50, rad: 20 }, 300); await ir('capa4', 'vacio'); await espera(1000)
  await p.locator('.puerta .gema').click(); await poner(18, {}, {}, { total: 14, reloj: 300, niveles: { granos: 3, seguido: 2, lugar: 2 } }); await foto('9-vacio-antes')
  await p.locator('main.capa4 > ul .gema').last().click(); await espera(1200)
  const v = await p.evaluate(() => J.s.estrella.vacio); ok(`soltar dejó pico ${v.pico}`, Math.abs(v.pico - 5) < 0.1 && (await esp()).guardado === 0); await foto('10-vacio-soltado')
  await p.locator('.salida .gema').click(); await espera(1500); await foto('11-vacio-afuera')
  await poner(18, {}, { suelta: 1 }, {}, 100); await ir('automatizacion'); await espera(700); await p.getByRole('tab', { name: /^(Vacío|Void)$/ }).click().catch(() => fallas.push(`${n}: sin pestaña del Vacío`)); await espera(400); await p.screenshot({ path: `${out}/12-automatico-${n}.png` })
  await ctx.close()
}))
await b.close()
console.log(fallas.length ? [...new Set(fallas)].join('\n') : 'sin fallas')
