// Capa 4, prompt 10: la Criticalidad (el Sismógrafo, el papel, una gigante) y la Antiarena (la implosión, Rebobinar), en su pantalla, en la Arena y
// en el Vacío, en PC y celular. Saca las capturas y controla que nada scrollee, se salga ni tire errores.
// uso: npm run dev · node scripts/capturas-criticalidad.mjs [url base] [carpeta] [pc|celu|en]
import { chromium } from 'playwright-core'
import { mkdirSync, readFileSync } from 'node:fs'

const [url = 'http://localhost:5173', out = 'capturas/capa4_criticalidad', solo] = process.argv.slice(2)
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
    const m = document.querySelector('main.capa4'), bloques = m ? [...m.querySelectorAll('.geo b, :scope > .panel, :scope > header dl, :scope > header nav, :scope > .energia, :scope > .salida, :scope > ul, :scope > .instrumento, nav.capas')] : []
    bloques.forEach((a, i) => bloques.slice(i + 1).forEach((b) => !a.contains(b) && pisa(caja(a), caja(b)) && r.push(`se pisan ${a.className.baseVal ?? a.className} y ${b.className.baseVal ?? b.className} (${a.tagName}, ${b.tagName})`)))
    return r
  })
  const foto = async (nombre) => { for (const x of await revisar()) fallas.push(`${n} ${nombre}: ${x}`); await p.screenshot({ path: `${out}/${nombre}-${n}.png` }) }
  /** Cambia partes de la estrella: { espacio, criticalidad, antiarena, vacio } y los niveles comprados con Masa solar. */
  const poner = async (elementos, partes = {}, niveles = {}, ms = 2600) => { await p.evaluate(([z, x, k]) => { const e = { ...J.s.estrella, masa: 4e6, masaTotal: 9e6, elementos: z, fusion: 0, brasasAntes: 1e24 }; for (const q in x) e[q] = { ...e[q], ...x[q] }; e.espacio = { ...e.espacio, niveles: { ...e.espacio.niveles, ...k } }; J.s = { ...J.s, estrella: e } }, [elementos, partes, niveles]); await espera(ms) }
  const est = () => p.evaluate(() => J.s.estrella)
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
    J.vistos = { ...J.vistos, ...Object.fromEntries(['tabla', 'nucleo', 'familias', 'planetas', 'resonancias', 'cometa', 'piel', 'estelar', 'nebulosa', 'vacio', 'pi', 'geometrias', 'pozo', 'luz', 'tiempo', 'suelta'].map((k) => [`c4_${k}`, true])) }
  })
  const pestana = (re) => p.locator('main.capa4 nav button').and(p.getByRole('button', { name: re })), SISMO = /^(Criticalidad|Criticality)$/, ANTI = /^(Antiarena|Antisand)$/
  await ir('capa4', 'colapso'); await poner(18, {}, {}, 1000)
  ok('la Criticalidad sale antes del Potasio', !(await pestana(SISMO).count()))

  // ---- el Sismógrafo ----
  await poner(19, { criticalidad: { falta: 0.9, n: 5, papel: 1, vuelta: 2.4 } }, {}, 300); ok('la Antiarena sale antes del Escandio', !(await pestana(ANTI).count()))
  await pestana(SISMO).click(); await espera(2500); await p.screenshot({ path: `${out}/0-guia-sismografo-${n}.png` })
  await p.evaluate(() => { J.vistos = { ...J.vistos, c4_sismo: true, c4_papel: true, c4_antiarena: true, c4_implosion: true, c4_rebobinar: true }; J.guias = [] })
  await espera(3000); await foto('1-sismografo')
  await poner(24, { criticalidad: { falta: 0.007 } }, { criticalidad: 2 }, 700); await foto('2-viene-una')
  await poner(24, { criticalidad: { falta: 0.0005 } }, {}, 2200); ok('la gigante no quedó en el papel', (await est()).criticalidad.papel >= 2); await foto('3-gigante')
  await poner(24, { criticalidad: { papel: 3, falta: 0.9 } }, {}, 700); await foto('4-sin-papel')
  await p.locator('main.capa4 dl .gema').click(); await espera(300); ok('Papel nuevo no hizo nada', (await est()).criticalidad.papel === 0)
  await poner(24, {}, { papel: 1, criticalidad: 7 }, 900); await foto('5-rollo-continuo')

  // ---- la Antiarena ----
  await poner(21, { antiarena: { antigranos: 9 } }, { papel: 0 }, 200); await p.evaluate(() => { J.vistos = { ...J.vistos, c4_antiarena: false } }); await pestana(ANTI).click(); await espera(2000); await p.screenshot({ path: `${out}/6-guia-antiarena-${n}.png` })
  await p.evaluate(() => { J.vistos = { ...J.vistos, c4_antiarena: true, c4_implosion: true, c4_rebobinar: true }; J.guias = [] })
  await poner(21, { antiarena: { antigranos: 27 } }); await foto('7-antiarena')
  const b0 = await est(); await p.locator('.actos .gema').first().click()
  for (const [i, ms] of [[1, 60], [2, 60], [3, 300], [4, 1800]]) { await espera(ms); await p.screenshot({ path: `${out}/8-implosion${i}-${n}.png` }) }
  await foto('9-centro-vacio'); const b1 = await est(); ok(`la implosión dejó ${b1.antiarena.antigranos}`, [-10, -6].includes(b1.antiarena.antigranos - b0.antiarena.antigranos) && b1.antiarena.centro > 0 && b1.espacio.reloj < 20)
  await p.locator('.actos .gema').nth(1).click(); await espera(1200); ok('Rebobinar no hizo nada', (await est()).antiarena.rebobinada)
  await poner(25, { antiarena: { antigranos: 5 } }, { rebobinar: 7, antiarena: 1 }); await foto('10-antiarena-sola')

  // ---- la Arena ----
  await poner(21, { antiarena: { antigranos: 40, centro: 0 }, criticalidad: { papel: 0, falta: 0.9 } }, { rebobinar: 0, antiarena: 0 }, 0); await ir('arena'); await espera(3000)
  await poner(21, { criticalidad: { falta: 0.0005 } }, {}, 700); await p.screenshot({ path: `${out}/11-arena-gigante-${n}.png` }); await espera(1500)
  await p.evaluate(async () => { const c = await import('/src/core/index.ts'); J.s = c.implosionar(J.s) }); for (const i of [1, 2, 3]) { await espera(260); await p.screenshot({ path: `${out}/12-arena-implosion${i}-${n}.png` }) }

  // ---- adentro del Vacío ----
  await p.evaluate(() => (J.s = { ...J.s, auto: { ...J.s.auto, vacio: false } }))
  await poner(24, { espacio: { guardado: 1800 }, antiarena: { antigranos: 20, centro: 0 }, criticalidad: { falta: 0.02 }, vacio: { cifras: 3, record: 5, radTotal: 50, rad: 20 } }, { tiempo: 2 }, 300); await ir('capa4', 'vacio'); await espera(900); await foto('13-vacio-afuera')
  await p.locator('.puerta .gema').click(); await poner(24, { vacio: { total: 14, reloj: 300, niveles: { granos: 3, seguido: 2, lugar: 2 } }, criticalidad: { papel: 3, visita: 3.1, falta: 0.9 } }, {}, 1500); await foto('14-vacio-adentro')
  const v0 = await est(); await p.locator('main.capa4 > ul .gema').last().click(); await espera(500); await p.screenshot({ path: `${out}/15-vacio-implosion-${n}.png` }); const v = await est(); ok('implosionar adentro movió el Pozo o no gastó', v.antiarena.antigranos === v0.antiarena.antigranos - 10 && v.antiarena.centro > 0 && v.espacio.reloj === v0.espacio.reloj)
  await p.locator('.salida .gema').click(); await espera(1200)
  await poner(25, {}, { papel: 1, antiarena: 1 }, 100); await ir('automatizacion'); await espera(700); await p.getByRole('tab', { name: /^(Vacío|Void)$/ }).click().catch(() => fallas.push(`${n}: sin pestaña del Vacío`)); await espera(400); await p.screenshot({ path: `${out}/16-automatico-${n}.png` })
  await ctx.close()
}))
await b.close()
console.log(fallas.length ? [...new Set(fallas)].join('\n') : 'sin fallas')
