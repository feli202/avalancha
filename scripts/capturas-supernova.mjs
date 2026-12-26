// Capa 4, prompt 12: la Supernova (docs/capa4/supernova.md). Junta el Hierro desde la tabla, saca la cinemática cuadro por cuadro, la pantalla de la
// Capa 5 con el resumen y su imagen, en PC y celular, con y sin "Reducir destellos". Controla que nada scrollee, se salga ni tire errores.
// uso: npm run dev · node scripts/capturas-supernova.mjs [url base] [carpeta] [pc|celu|calma|en]
import { chromium } from 'playwright-core'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'

const [url = 'http://localhost:5173', out = 'capturas/capa4_supernova', solo] = process.argv.slice(2)
mkdirSync(out, { recursive: true })
const REAL = readFileSync('docs/capa3/partidas/mi_partida_fin_capa2.txt', 'utf8')
const fallas = [], espera = (ms) => new Promise((r) => setTimeout(r, ms))
const b = await chromium.launch({ channel: 'msedge', args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] })

const PC = { viewport: { width: 1366, height: 768 } }, CELU = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }
await Promise.all([['pc', PC, 'es-AR'], ['celu', CELU, 'es-AR'], ['calma', PC, 'es-AR'], ['calma-celu', CELU, 'es-AR'], ['en', PC, 'en-US']].filter(([n]) => !solo || n === solo).map(async ([n, op, locale]) => {
  const ctx = await b.newContext({ ...op, serviceWorkers: 'block', locale }), p = await ctx.newPage(); p.setDefaultTimeout(20000); p.setDefaultNavigationTimeout(40000)
  const calma = n.startsWith('calma'), ok = (que, x) => x || fallas.push(`${n}: ${que}`), foto = (nombre) => p.screenshot({ path: `${out}/${nombre}-${n}.png` })
  p.on('pageerror', (e) => fallas.push(`${n}: ${e.message}`)); p.on('console', (m) => m.type() === 'error' && !/404/.test(m.text()) && fallas.push(`${n}: ${m.text()}`))
  await p.goto(`${url}/privacidad.html`)
  const guardado = await p.evaluate(async (real) => {
    const g = await import('/src/guardado/guardado.ts'), c = await import('/src/core/index.ts'), r = g.importar(real), i = c.estadoInicial()
    return g.serializar({ ...r, guardadoEn: Date.now(), vistos: { ...r.vistos, capa3: true, capa4: true }, beta: { codigo: 'ABCD2345', desde: 1.71e12 },
      logros: { ...r.logros, ...Object.fromEntries(Object.keys(c.RECOMPENSAS).map((k) => [k, true])) }, estado: { ...i, tiempoTotal: 9e5, infinitos: 2, granos: 3e6, caudal: 60, estratos: { ...i.estratos, abiertos: 8 }, red: { ...i.red, estratos: 4 }, estrella: { ...i.estrella, encendida: true, colapsos: 9, masa: 200, masaTotal: 900, elementos: 25, vacio: { ...i.estrella.vacio, cifras: 5 }, tRecord: 3e9, tVuelta: 3e8 } } })
  }, REAL)
  await p.evaluate(([t, calma]) => { localStorage.clear(); localStorage.setItem('avalancha.guardado', t); localStorage.setItem('avalancha.ajustes', JSON.stringify({ estadisticas: false, estadisticasElegidas: true, reducirDestellos: calma })) }, [guardado, calma])
  await p.goto(url); await p.addStyleTag({ content: 'details { display: none !important }' })
  await p.getByRole('button', { name: /^(Continuar|Continue)$/ }).click(); await espera(3000)
  await p.evaluate(async () => {
    window.J = (await import(performance.getEntriesByType('resource').find((e) => /ui\/juego\.svelte\.ts/.test(e.name)).name)).juego; J.panel = J.ausencia = null; J.guias = []
    J.vistos = { ...J.vistos, ...Object.fromEntries(['tabla', 'nucleo', 'familias', 'planetas', 'resonancias', 'cometa', 'piel', 'estelar', 'nebulosa', 'vacio', 'pi', 'geometrias', 'pozo', 'luz', 'tiempo', 'suelta', 'sismo', 'papel', 'antiarena', 'implosion', 'rebobinar'].map((k) => [`c4_${k}`, true])) }
  })
  await p.evaluate(() => { J.s = { ...J.s, estrella: { ...J.s.estrella, fusion: 1, masa: 9e7, masaTotal: 2e8, colapsos: 56 } }; J.capa = 'capa4'; J.sistema = 'elementos' }); await espera(1500)
  await p.evaluate(async () => { const c = await import('/src/core/index.ts'); J.s = c.comprarElemento(J.s) })
  const t0 = Date.now(), a = async (seg, nombre) => { await espera(Math.max(0, seg * 1000 - (Date.now() - t0))); await foto(nombre) }
  await p.locator('.supernova').waitFor()
  if (calma) { await a(3, '1-fundido'); await a(7, '2-corte') } else {
    await a(0.8, '1-entera'); await a(3.6, '2-se-apaga'); await a(5, '3-silencio'); await a(6, '4-destello'); await a(7.4, '5-despedidos'); await a(9.5, '6-agujero'); await a(13, '7-corte')
  }
  await p.locator('.supernova').waitFor({ state: 'detached' }); await p.locator('.agujero .resumen img').waitFor(); await espera(1800); await foto('8-capa5')
  for (const x of await p.evaluate(() => {
    const r = [], c = document.querySelector('.agujero .cierre')
    if (document.documentElement.scrollHeight > innerHeight + 1 || document.documentElement.scrollWidth > innerWidth + 1) r.push('la página scrollea')
    if (c.scrollHeight > c.clientHeight + 1) r.push(`el cierre scrollea (${c.scrollHeight} en ${c.clientHeight})`)
    for (const el of c.querySelectorAll('*:not(svg *)')) if ([...el.childNodes].some((x) => x.nodeType === 3 && x.data.trim()) && (el.scrollWidth > el.clientWidth + 1 && el.clientWidth || el.getBoundingClientRect().right > innerWidth)) r.push(`no entra: "${el.textContent.trim().slice(0, 40)}"`)
    for (const el of document.querySelectorAll('nav.capas span')) if (el.scrollWidth > el.clientWidth + 1 && el.clientWidth) r.push(`cortado en la barra: ${el.textContent}`)
    return r
  })) fallas.push(`${n} capa5: ${x}`)
  ok('no quedó en el guardado', await p.evaluate(() => /"capa5":true/.test(localStorage.getItem('avalancha.guardado'))))
  if (n === 'pc' || n === 'en') writeFileSync(`${out}/9-resumen-${n}.png`, Buffer.from(await p.evaluate(async () => { const b = await (await fetch(document.querySelector('.agujero .resumen img').src)).arrayBuffer(); return [...new Uint8Array(b)] })))
  await p.locator('nav.capas .capa4').click(); await espera(1500); await foto('10-vuelve'); ok('la Supernova se repite', !(await p.locator('.supernova').count()))
  await ctx.close()
}))
await b.close()
console.log(fallas.length ? [...new Set(fallas)].join('\n') : 'sin fallas')
