// Capa 4, prompt 12: las pestañas del Vacío en Logros y en Automatización (docs/capa4/logros.md), en PC y celular. Nada se sale ni tira errores.
// uso: npm run dev · node scripts/capturas-logros4.mjs [url base] [carpeta]
import { chromium } from 'playwright-core'
import { mkdirSync, readFileSync } from 'node:fs'

const [url = 'http://localhost:5173', out = 'capturas/capa4_logros'] = process.argv.slice(2)
mkdirSync(out, { recursive: true })
const REAL = readFileSync('docs/capa3/partidas/mi_partida_fin_capa2.txt', 'utf8')
const fallas = [], espera = (ms) => new Promise((r) => setTimeout(r, ms))
const b = await chromium.launch({ channel: 'msedge', args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] })
const PC = { viewport: { width: 1366, height: 768 } }, CELU = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }
await Promise.all([['pc', PC, 'es-AR'], ['celu', CELU, 'es-AR'], ['en', PC, 'en-US'], ['celu-en', CELU, 'en-US']].map(async ([n, op, locale]) => {
  const ctx = await b.newContext({ ...op, serviceWorkers: 'block', locale }), p = await ctx.newPage(); p.setDefaultTimeout(20000); p.setDefaultNavigationTimeout(40000)
  p.on('pageerror', (e) => fallas.push(`${n}: ${e.message}`)); p.on('console', (m) => m.type() === 'error' && !/404/.test(m.text()) && fallas.push(`${n}: ${m.text()}`))
  await p.goto(`${url}/privacidad.html`)
  const guardado = await p.evaluate(async (real) => {
    const g = await import('/src/guardado/guardado.ts'), c = await import('/src/core/index.ts'), r = g.importar(real), i = c.estadoInicial()
    const viejos = Object.keys(c.RECOMPENSAS).filter((k) => !(k in c.CFG4.logros)) // una beta de antes: con los de las Capas 1 a 3, ninguno de la 4
    return g.serializar({ ...r, guardadoEn: Date.now(), vistos: { ...r.vistos, guias: true, capa3: true, capa4: true }, beta: { codigo: 'ABCD2345', desde: 1.71e12 },
      logros: { ...r.logros, ...Object.fromEntries(viejos.map((k) => [k, true])) }, estado: { ...i, tiempoTotal: 9e5, infinitos: 2, granos: 3e6, caudal: 60, estrella: { ...i.estrella, encendida: true, colapsos: 26, masa: 200, masaTotal: 9e5, elementos: 19, vacio: { ...i.estrella.vacio, cifras: 3 }, tRecord: 3e9 } } })
  }, REAL)
  await p.evaluate((t) => { localStorage.clear(); localStorage.setItem('avalancha.guardado', t); localStorage.setItem('avalancha.ajustes', JSON.stringify({ estadisticas: false, estadisticasElegidas: true })) }, guardado)
  await p.goto(url); await p.addStyleTag({ content: 'details { display: none !important }' })
  await p.getByRole('button', { name: /^(Continuar|Continue)$/ }).click(); await espera(2500)
  await p.evaluate(async () => { window.J = (await import(performance.getEntriesByType('resource').find((e) => /ui\/juego\.svelte\.ts/.test(e.name)).name)).juego; J.panel = J.ausencia = null; J.guias = [] }); await espera(1500)
  const da = await p.evaluate(async () => { const { LOGROS_C4 } = await import('/src/ui/logros.ts'); return LOGROS_C4.filter((k) => J.logros[k]) })
  if (da.length < 9) fallas.push(`${n}: una partida beta vieja recibió solo ${da.length} logros (${da})`)
  for (const [capa, foto] of [['logros', '1-logros'], ['automatizacion', '2-automatizacion']]) {
    await p.evaluate((c) => { if (c === 'logros') J.panel = c; else { J.panel = null; J.capa = c } }, capa); await espera(700)
    await p.getByRole('tab', { name: /^(Vacío|Void)$/ }).click().catch(() => fallas.push(`${n}: sin pestaña del Vacío en ${capa}`)); await espera(6500) // que se vayan los avisos
    await p.screenshot({ path: `${out}/${foto}-${n}.png` })
    for (const x of await p.evaluate(() => {
      const r = []; if (document.documentElement.scrollHeight > innerHeight + 1 || document.documentElement.scrollWidth > innerWidth + 1) r.push('la página scrollea')
      for (const el of document.querySelectorAll('main *:not(svg *)')) if ([...el.childNodes].some((x) => x.nodeType === 3 && x.data.trim()) && el.clientWidth && !el.closest('.sr, .marca') && (el.scrollWidth > el.clientWidth + 1 || el.getBoundingClientRect().right > innerWidth)) r.push(`no entra: "${el.textContent.trim().slice(0, 40)}"`)
      return r
    })) fallas.push(`${n} ${capa}: ${x}`)
  }
  await ctx.close()
}))
await b.close()
console.log(fallas.length ? [...new Set(fallas)].join('\n') : 'sin fallas')
