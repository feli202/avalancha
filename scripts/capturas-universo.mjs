// Capa 4, prompt 11: la Materia oscura (la curva de rotación), la Expansión (la grilla que crece, el borde rojo) y el Colapso automático del Cromo,
// en su pantalla, en Planetas, en la Arena y en Automatización, en PC y celular. Saca las capturas y controla que nada scrollee, se salga ni tire errores.
// uso: npm run dev · node scripts/capturas-universo.mjs [url base] [carpeta] [pc|celu|en]
import { chromium } from 'playwright-core'
import { mkdirSync, readFileSync } from 'node:fs'

const [url = 'http://localhost:5173', out = 'capturas/capa4_universo', solo] = process.argv.slice(2)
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
    const m = document.querySelector('main.capa4'), bloques = m ? [...m.querySelectorAll('.geo b, :scope > .panel, :scope > header dl, :scope > header nav, :scope > .energia, :scope > .salida, :scope > ul, :scope > .instrumento, :scope > .curva, footer .gema, footer .solo, nav.capas')] : []
    bloques.forEach((a, i) => bloques.slice(i + 1).forEach((b) => !a.contains(b) && pisa(caja(a), caja(b)) && r.push(`se pisan ${a.className.baseVal ?? a.className} y ${b.className.baseVal ?? b.className} (${a.tagName}, ${b.tagName})`)))
    return r
  })
  const foto = async (nombre) => { for (const x of await revisar()) fallas.push(`${n} ${nombre}: ${x}`); await p.screenshot({ path: `${out}/${nombre}-${n}.png` }) }
  /** Cambia partes de la estrella: { espacio, criticalidad, antiarena, vacio } y los niveles comprados con Masa solar. */
  const poner = async (elementos, partes = {}, niveles = {}, ms = 2600) => { await p.evaluate(([z, x, k]) => { const e = { ...J.s.estrella, masa: 4e6, masaTotal: 9e6, elementos: z, fusion: 0, brasasAntes: 1e24 }; for (const q in x) e[q] = typeof x[q] === 'object' ? { ...e[q], ...x[q] } : x[q]; e.espacio = { ...e.espacio, niveles: { ...e.espacio.niveles, ...k } }; J.s = { ...J.s, estrella: e } }, [elementos, partes, niveles]); await espera(ms) }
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
    J.vistos = { ...J.vistos, ...Object.fromEntries(['tabla', 'nucleo', 'familias', 'planetas', 'resonancias', 'cometa', 'piel', 'estelar', 'nebulosa', 'vacio', 'pi', 'geometrias', 'pozo', 'luz', 'tiempo', 'suelta', 'sismo', 'papel', 'antiarena', 'implosion', 'rebobinar'].map((k) => [`c4_${k}`, true])) }
  })
  const pestana = (re) => p.locator('main.capa4 nav button').and(p.getByRole('button', { name: re })), OSCURA = /^(Materia oscura|Dark matter)$/, EXPANSION = /^(Expansión|Expansion)$/
  const orbitas = { cauce: { xp: 9e5, radio: 1.5, quieta: 0 }, cascada: { xp: 7e5, radio: 2.38, quieta: 0 }, mutaciones: { xp: 5e5, radio: 6.1, quieta: 0 } }, sinGuias = (...ks) => p.evaluate((ks) => { J.vistos = { ...J.vistos, ...Object.fromEntries(ks.map((k) => [k, true])) }; J.guias = [] }, ks)
  await ir('capa4', 'colapso'); await poner(22, { orbitas, cometa: 1e3 }, {}, 1000)
  ok('la Materia oscura sale antes del Vanadio', !(await pestana(OSCURA).count()))

  // ---- la Materia oscura ----
  await poner(23, {}, {}, 300); ok('la Expansión sale antes del Manganeso', !(await pestana(EXPANSION).count()))
  await pestana(OSCURA).click(); await espera(2000); await p.screenshot({ path: `${out}/0-guia-oscura-${n}.png` })
  await sinGuias('c4_oscura', 'c4_apuntar'); await espera(500); await foto('1-oscura')
  const curva = await p.locator('.curva').boundingBox(); await p.mouse.click(curva.x + curva.width * 0.24, curva.y + curva.height * 0.5); await espera(300)
  const o1 = (await est()).oscura; ok(`tocar el gráfico no apunta (${o1.mira})`, o1.leida && o1.mira !== 4.5 && o1.mira < 3.5)
  await p.locator('#mira').fill('2'); await espera(400); ok('el deslizador no apunta', (await est()).oscura.mira === 2); await foto('2-apuntado')
  await poner(23, { oscura: { junta: 0, n: 0, queda: 0.3, mira: 2, leida: true } }, {}, 500); await foto('3-casi-vacia')
  await poner(23, { oscura: { junta: 22, n: 7, queda: 1, leida: false } }, { oscura: 3 }, 500); await foto('4-con-halo')
  await poner(25, { oscura: { junta: 60, n: 12, queda: 0.8 } }, { oscura: 10, seguimiento: 1 }, 700); await foto('5-seguimiento')
  ok('el Seguimiento no apuntó solo', (await est()).oscura.leida)

  // ---- la Expansión ----
  await pestana(EXPANSION).click(); await espera(1500); await p.screenshot({ path: `${out}/6-guia-expansion-${n}.png` }); await sinGuias('c4_expansion')
  await poner(25, { expansion: 40, vacio: { cifras: 3 } }, { hubble: 0 }, 1500); await foto('7-expansion-empieza')
  await poner(25, { expansion: 400, vacio: { cifras: 4 } }, { hubble: 2 }, 3500); await foto('8-expansion')
  await poner(25, { expansion: 4000 }, { hubble: 6 }, 3500); await foto('9-expansion-al-maximo')
  await ir('capa4', 'planetas'); await espera(1200); await foto('10-orbitas-agrandadas')
  await ir('capa4', 'elementos'); await espera(1200); await p.screenshot({ path: `${out}/11-nueve-pestanas-${n}.png` })

  // ---- la Arena ----
  await p.evaluate(() => (J.s = { ...J.s, auto: { ...J.s.auto, colapso: false } }))
  await poner(25, { expansion: 0, vacio: { cifras: 4 } }, { hubble: 2 }, 0); await ir('arena'); await espera(3500); await p.screenshot({ path: `${out}/12-arena-empieza-${n}.png` })
  await poner(25, { expansion: 60 }, {}, 2500); await p.screenshot({ path: `${out}/13-arena-crece-${n}.png` })
  await poner(25, { expansion: 4000 }, {}, 3500); await p.screenshot({ path: `${out}/14-arena-maximo-${n}.png` })

  // ---- el Colapso automático ----
  await ir('capa4', 'colapso'); await poner(24, { tVuelta: 0, orbitas: { cauce: { xp: 0, radio: 4, quieta: 0 } } }, {}, 1800); await p.screenshot({ path: `${out}/15-guia-colapso-solo-${n}.png` }); await sinGuias('c4_colapso_solo'); await espera(300); await foto('16-colapso-solo')
  await p.locator('footer .solo input').check(); const c0 = (await est()).colapsos
  await p.evaluate(async () => { const c = await import('/src/core/index.ts'); const T = c.tReq(c.proximoColapso(J.s)) * 1.02; J.s = { ...J.s, estrella: { ...J.s.estrella, tVuelta: T } } }); await espera(1500)
  const e1 = await est(); ok(`no colapsó solo (${c0} → ${e1.colapsos})`, e1.colapsos === c0 + 1); ok('el Colapso no reinició la Expansión', e1.expansion < 60)
  await p.evaluate(() => (J.s = { ...J.s, automat: { ...J.s.automat, colapso: { modo: 'multiplicar', x: 1e6 } } })); await espera(300)
  await p.evaluate(async () => { const c = await import('/src/core/index.ts'); J.s = { ...J.s, estrella: { ...J.s.estrella, tVuelta: c.tReq(c.proximoColapso(J.s)) * 1.02 } } }); await espera(1200)
  ok('con ×N colapsó antes de tiempo', (await est()).colapsos === c0 + 1); await foto('17-colapso-por-n')
  await poner(25, {}, { seguimiento: 1 }, 100); await ir('automatizacion'); await espera(700); await p.getByRole('tab', { name: /^(Vacío|Void)$/ }).click().catch(() => fallas.push(`${n}: sin pestaña del Vacío`)); await espera(400); await p.screenshot({ path: `${out}/18-automatico-${n}.png` })
  await ctx.close()
}))
await b.close()
console.log(fallas.length ? [...new Set(fallas)].join('\n') : 'sin fallas')
