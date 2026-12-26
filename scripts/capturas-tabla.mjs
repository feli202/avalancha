// Capa 4, prompt 5: recorre la tabla periódica y el Núcleo en PC y celular, saca las capturas y controla que nada scrollee, se salga ni tire errores.
// uso: npm run dev · node scripts/capturas-tabla.mjs [url base] [carpeta] [pc|celu]
import { chromium } from 'playwright-core'
import { mkdirSync, readFileSync } from 'node:fs'

const [url = 'http://localhost:5173', out = 'capturas/capa4_tabla', solo] = process.argv.slice(2)
mkdirSync(out, { recursive: true })
const REAL = readFileSync('docs/capa3/partidas/mi_partida_fin_capa2.txt', 'utf8')
const fallas = [], espera = (ms) => new Promise((r) => setTimeout(r, ms))
const b = await chromium.launch({ channel: 'msedge', args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] })

await Promise.all([['pc', { viewport: { width: 1366, height: 768 } }, 'es-AR'], ['celu', { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }, 'es-AR'], ['en', { viewport: { width: 1366, height: 768 } }, 'en-US']].filter(([n]) => !solo || n === solo).map(async ([n, op, locale]) => {
  const ctx = await b.newContext({ ...op, serviceWorkers: 'block', locale }), p = await ctx.newPage(); p.setDefaultTimeout(15000); p.setDefaultNavigationTimeout(30000)
  const ok = (que, x) => x || fallas.push(`${n}: ${que}`), celu = n === 'celu'
  p.on('pageerror', (e) => fallas.push(`${n}: ${e.message}`)); p.on('console', (m) => m.type() === 'error' && !/404/.test(m.text()) && fallas.push(`${n}: ${m.text()}`))
  /** Textos que no entran en su caja, y cajas de la ficha que se pisan. */
  const revisar = () => p.evaluate(() => {
    const r = [], caja = (q) => document.querySelector(q)?.getBoundingClientRect()
    if (document.documentElement.scrollHeight > innerHeight + 1 || document.documentElement.scrollWidth > innerWidth + 1) r.push('la página scrollea')
    if (document.querySelector('.tabla')?.style.transform) return r
    for (const el of document.querySelectorAll('.ficha, .ficha *, aside *, .el, .el *, .familias *, main.capa4 header *, .vista *')) {
      const c = el.getBoundingClientRect(), t = [...el.childNodes].some((x) => x.nodeType === 3 && x.data.trim())
      if (t && !el.closest('nav') && getComputedStyle(el).fontSize !== '0px' && (el.scrollWidth > el.clientWidth + 1 && el.clientWidth || c.right > innerWidth || c.left < 0 || c.bottom > innerHeight)) r.push(`no entra: ${el.className} "${el.textContent.trim().slice(0, 40)}"`)
    }
    const f = caja('.ficha'), pie = caja('.pie'), tira = caja('.tira'), cab = caja('.cab'), h = caja('main.capa4 header'), t = caja('.tabla')
    if (f) { if (pie.bottom > f.bottom) r.push('el pie se sale de la ficha'); if (tira.height < 24) r.push(`espectro de ${tira.height.toFixed(0)} px`); if (cab.bottom > tira.top - 14) r.push('el texto pisa el espectro') }
    if (h && t && h.bottom > t.top + 1) r.push(`la cabecera pisa la tabla (${h.bottom.toFixed(0)} > ${t.top.toFixed(0)})`)
    return r
  })
  const foto = async (nombre) => { for (const x of await revisar()) fallas.push(`${n} ${nombre}: ${x}`); await p.screenshot({ path: `${out}/${nombre}-${n}.png` }) }
  /** Pone la estrella así, con el Núcleo a esa Temperatura. */
  const poner = async (estrella, tAct = 5200, tMax = 7400) => { await p.evaluate(([e, a, m]) => (J.s = { ...J.s, estrella: { ...J.s.estrella, encendida: true, colapsos: 3, masa: 0, masaTotal: 400, tRecord: 9000, fusion: 0, ...e }, fuego: { ...J.s.fuego, tAct: a, tMax: m } }), [estrella, tAct, tMax]); await espera(500) }
  const tocar = async (z) => { await p.locator('.el').nth(z - 1).click(); await espera(120) }

  await p.goto(`${url}/privacidad.html`)
  const guardado = await p.evaluate(async (real) => {
    const g = await import('/src/guardado/guardado.ts'), c = await import('/src/core/index.ts'), r = g.importar(real), i = c.estadoInicial()
    return g.serializar({ ...r, guardadoEn: Date.now(), vistos: { ...r.vistos, capa3: true, capa4: true }, beta: { codigo: 'ABCD2345', desde: 1.71e12 },
      logros: { ...r.logros, ...Object.fromEntries(Object.keys(c.RECOMPENSAS).map((k) => [k, true])) }, estado: { ...i, auto: { ...i.auto, elementos: false }, tiempoTotal: 9e5, infinitos: 2, estrella: { ...i.estrella, encendida: true, colapsos: 3, masa: 200, masaTotal: 400 } } })
  }, REAL)
  await p.evaluate((t) => { localStorage.clear(); localStorage.setItem('avalancha.guardado', t); localStorage.setItem('avalancha.ajustes', JSON.stringify({ estadisticas: false, estadisticasElegidas: true })) }, guardado)
  await p.goto(url); await p.addStyleTag({ content: 'details { display: none !important }' })
  await p.getByRole('button', { name: /^(Continuar|Continue)$/ }).click(); await espera(3000)
  await p.evaluate(async () => { window.J = (await import(performance.getEntriesByType('resource').find((e) => /ui\/juego\.svelte\.ts/.test(e.name)).name)).juego; J.panel = J.ausencia = null; J.guias = [] })
  ok('un guardado beta sin elementos no recibió el Hidrógeno', await p.evaluate(() => J.s.estrella.elementos >= 1))

  await p.evaluate(() => (J.capa = 'capa4')); await espera(1500); await foto('0-colapso')
  await p.getByRole('button', { name: /^(Elementos|Elements)$/ }).click(); await espera(1200)
  // Las tres guías, de a una, y la última abre su página de la Ayuda.
  for (const [i, marca, texto] of [[1, '.el', /tabla periódica|periodic table/], [2, 'aside', /Núcleo fusiona|Core fuses/], [3, '', /marca es una familia|mark is a family/]]) {
    await p.locator('.rotulo', { hasText: texto }).waitFor(); await espera(300); await p.screenshot({ path: `${out}/1-guia${i}-${n}.png` }); if (marca) await p.locator(marca).first().click() }
  await p.locator('.rotulo').click(); await espera(700); await p.screenshot({ path: `${out}/1-ayuda-${n}.png` })
  await p.evaluate(() => { J.panel = null; J.vistos = { ...J.vistos, c4_tabla: true, c4_nucleo: true, c4_familias: true, capa5: true }; J.guias = [] }); await espera(500)

  await poner({ elementos: 1 }); await tocar(2); await foto('2-hidrogeno')
  await poner({ elementos: 2, fusion: 0.62 }); await tocar(3); await foto('3-litio-fusionando')
  await poner({ elementos: 2, fusion: 1, masa: 3 }); await foto('4-litio-no-alcanza')
  await poner({ elementos: 2, fusion: 1, masa: 1200 }); await foto('5-litio-listo')
  await p.locator('.gema').click(); await espera(500); await p.screenshot({ path: `${out}/6-revela-${n}.png` }); await espera(1500); await foto('7-litio')
  ok('comprar no sumó el Litio', await p.evaluate(() => J.s.estrella.elementos === 3 && J.s.estrella.masa < 1200))
  await poner({ elementos: 26 }, 1e6, 1.3e6); await espera(400)
  for (let z = 1; z <= 26; z++) { await tocar(z); for (const x of await revisar()) fallas.push(`${n} elemento ${z}: ${x}`); if ([7, 10, 11, 24, 26].includes(z)) await foto(`8-tabla-${z}`) }
  await poner({ elementos: 12, fusion: 0.3, tRecord: 5000, masa: 1234567 }); await tocar(13); await foto('9-mitad')
  await p.locator('.ficha .familia').click(); await espera(400); await foto('10-familia'); await p.locator('.ficha .familia').click()

  // Girar arrastrando (sin elegir de paso), acercarse con la rueda y volver.
  const m = await p.locator('.mesa').boundingBox(), cx = m.x + m.width / 2, cy = celu ? 640 : 600, sel = () => p.locator('.ficha h1').textContent(), antes = await sel()
  await p.mouse.move(cx, cy); await p.mouse.down(); await p.mouse.move(cx + 60, cy - 30, { steps: 5 }); await p.mouse.move(cx + 130, cy - 70, { steps: 5 }); await p.mouse.up(); await espera(400)
  ok('arrastrar no gira', /rotateY\((?!0deg)/.test(await p.locator('.tabla').evaluate((e) => e.style.transform))); ok('arrastrar eligió un elemento', antes === await sel()); await foto('11-girada')
  await p.getByRole('button', { name: /entera|full view/ }).click()
  if (celu) { for (let i = 0; i < 2; i++) await p.getByRole('button', { name: /^(Acercar|Zoom in)$/ }).click() } else { await p.mouse.move(1200, 500); for (let i = 0; i < 6; i++) await p.mouse.wheel(0, -120) }
  await espera(500); ok('no acerca', /scale\((?!1\))/.test(await p.locator('.tabla').evaluate((e) => e.style.transform))); await foto('12-cerca')
  await p.getByRole('button', { name: /entera|full view/ }).click(); ok('no vuelve', !(await p.locator('.tabla').evaluate((e) => e.style.transform)))
  if (n === 'pc') {
    const t = await p.evaluate(() => new Promise((r) => { const v = []; let a = performance.now(); const f = (x) => { v.push(x - a); a = x; v.length < 180 ? requestAnimationFrame(f) : r(v.slice(2).sort((x, y) => x - y)) }; requestAnimationFrame(f) }))
    console.log(`pc: cuadro mediano ${t[88].toFixed(1)} ms, el 1 % peor ${t[175].toFixed(1)} ms`)
  }
  // El Colapso automático del Cromo, mirando la tabla y en Automatización.
  await poner({ elementos: 24, colapsos: 3 }); await p.evaluate(() => { J.capa = 'automatizacion'; J.s = { ...J.s, auto: { ...J.s.auto, colapso: true }, automat: { ...J.s.automat, colapso: { modo: 'multiplicar', x: 2 } } } }); await espera(900)
  await p.getByRole('tab', { name: /^(Vacío|Void)$/ }).click().catch(() => fallas.push(`${n}: sin pestaña del Vacío`)); await espera(500); await p.screenshot({ path: `${out}/13-automatico-${n}.png` })
  await ctx.close()
}))
await b.close()
console.log(fallas.length ? [...new Set(fallas)].join('\n') : 'sin fallas')
