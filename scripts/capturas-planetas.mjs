// Capa 4, prompt 7: recorre la pantalla de Planetas en PC y celular, saca las capturas y controla que nada scrollee, se salga ni tire errores.
// uso: npm run dev · node scripts/capturas-planetas.mjs [url base] [carpeta] [pc|celu|en]
import { chromium } from 'playwright-core'
import { mkdirSync, readFileSync } from 'node:fs'

const [url = 'http://localhost:5173', out = 'capturas/capa4_planetas', solo] = process.argv.slice(2)
mkdirSync(out, { recursive: true })
const REAL = readFileSync('docs/capa3/partidas/mi_partida_fin_capa2.txt', 'utf8')
const fallas = [], espera = (ms) => new Promise((r) => setTimeout(r, ms))
const b = await chromium.launch({ channel: 'msedge', args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] })

await Promise.all([['pc', { viewport: { width: 1366, height: 768 } }, 'es-AR'], ['celu', { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }, 'es-AR'], ['en', { viewport: { width: 1366, height: 768 } }, 'en-US']].filter(([n]) => !solo || n === solo).map(async ([n, op, locale]) => {
  const ctx = await b.newContext({ ...op, serviceWorkers: 'block', locale }), p = await ctx.newPage(); p.setDefaultTimeout(15000); p.setDefaultNavigationTimeout(30000)
  const ok = (que, x) => x || fallas.push(`${n}: ${que}`)
  p.on('pageerror', (e) => fallas.push(`${n}: ${e.message}`)); p.on('console', (m) => m.type() === 'error' && !/404/.test(m.text()) && fallas.push(`${n}: ${m.text()}`))
  /** Textos que no entran, y cosas de la lámina que se pisan entre sí. */
  const revisar = () => p.evaluate(() => {
    const r = [], caja = (el) => el.getBoundingClientRect(), pisa = (a, b) => a.right > b.left + 1 && b.right > a.left + 1 && a.bottom > b.top + 1 && b.bottom > a.top + 1
    if (document.documentElement.scrollHeight > innerHeight + 1 || document.documentElement.scrollWidth > innerWidth + 1) r.push('la página scrollea')
    for (const el of document.querySelectorAll('.panel, .panel *, .rotulo-orbita, main.capa4 header *')) {
      const c = caja(el), t = [...el.childNodes].some((x) => x.nodeType === 3 && x.data.trim()), px = parseFloat(getComputedStyle(el).fontSize)
      if (t && !el.closest('nav') && px && (el.scrollWidth > el.clientWidth + 1 && el.clientWidth || c.right > innerWidth || c.left < 0 || c.bottom > innerHeight || c.top < 0)) r.push(`no entra: ${el.className} "${el.textContent.trim().slice(0, 40)}"`)
      if (t && px && px < 13 && !el.closest('nav')) r.push(`letra de ${px} px: "${el.textContent.trim().slice(0, 30)}"`)
    }
    const panel = document.querySelector('.panel'), cab = document.querySelector('main.capa4 header'), rot = [...document.querySelectorAll('.rotulo-orbita')]
    if (panel) for (const x of cab.querySelectorAll('dd, nav')) if (pisa(caja(panel), caja(x))) r.push('el panel pisa la cabecera')
    rot.forEach((a, i) => { if (panel && pisa(caja(a), caja(panel))) r.push(`el rótulo ${a.textContent} pisa el panel`); if (caja(a).top < caja(cab).bottom - 1) r.push(`el rótulo ${a.textContent} pisa la cabecera`); rot.slice(i + 1).forEach((b) => pisa(caja(a), caja(b)) && r.push(`se pisan ${a.textContent} y ${b.textContent}`)) })
    return r
  })
  const foto = async (nombre) => { for (const x of await revisar()) fallas.push(`${n} ${nombre}: ${x}`); await p.screenshot({ path: `${out}/${nombre}-${n}.png` }) }
  const poner = async (estrella, auto = {}) => { await p.evaluate(([e, a]) => (J.s = { ...J.s, estrella: { ...J.s.estrella, encendida: true, colapsos: 9, masa: 240, masaTotal: 900, tRecord: 2e4, fusion: 0, ...e }, auto: { ...J.s.auto, ...a }, fuego: { ...J.s.fuego, tAct: 9e3, tMax: 1.2e4 } }), [estrella, auto]); await espera(900) }
  const orb = (a, b, c, xp = [4e4, 2e4, 6e3]) => ({ cauce: { xp: xp[0], radio: a, quieta: 0 }, cascada: { xp: xp[1], radio: b, quieta: 0 }, mutaciones: { xp: xp[2], radio: c, quieta: 0 } })
  const elegir = async (i) => { await p.locator('.cuales button').nth(i).click(); await espera(300) }
  const ajustar = async (r) => { await p.locator('#radio').evaluate((e, x) => { e.value = x; e.dispatchEvent(new Event('input', { bubbles: true })) }, r); await espera(700) }

  await p.goto(`${url}/privacidad.html`)
  const guardado = await p.evaluate(async (real) => {
    const g = await import('/src/guardado/guardado.ts'), c = await import('/src/core/index.ts'), r = g.importar(real), i = c.estadoInicial()
    return g.serializar({ ...r, guardadoEn: Date.now(), vistos: { ...r.vistos, capa3: true, capa4: true }, beta: { codigo: 'ABCD2345', desde: 1.71e12 },
      logros: { ...r.logros, ...Object.fromEntries(Object.keys(c.RECOMPENSAS).map((k) => [k, true])) }, estado: { ...i, tiempoTotal: 9e5, infinitos: 2, estrella: { ...i.estrella, encendida: true, colapsos: 3, masa: 200, masaTotal: 400, elementos: 2 } } })
  }, REAL)
  await p.evaluate((t) => { localStorage.clear(); localStorage.setItem('avalancha.guardado', t); localStorage.setItem('avalancha.ajustes', JSON.stringify({ estadisticas: false, estadisticasElegidas: true })) }, guardado)
  await p.goto(url); await p.addStyleTag({ content: 'details { display: none !important }' })
  await p.getByRole('button', { name: /^(Continuar|Continue)$/ }).click(); await espera(3000)
  await p.evaluate(async () => { window.J = (await import(performance.getEntriesByType('resource').find((e) => /ui\/juego\.svelte\.ts/.test(e.name)).name)).juego; J.panel = J.ausencia = null; J.guias = []; J.vistos = { ...J.vistos, c4_tabla: true, c4_nucleo: true, c4_familias: true } })
  const pestana = p.getByRole('button', { name: /^(Planetas|Planets)$/ })
  await p.evaluate(() => (J.capa = 'capa4')); await espera(1200)
  ok('la pestaña Planetas sale antes del Litio', !(await pestana.count()))

  await poner({ elementos: 3, orbitas: orb(4, 4, 4, [30, 0, 0]) }); await pestana.click(); await espera(1200)
  await p.screenshot({ path: `${out}/0-guia-${n}.png` }); await p.evaluate(() => { J.vistos = { ...J.vistos, c4_planetas: true, c4_resonancias: true, c4_cometa: true }; J.guias = [] }); await espera(400)
  await foto('1-litio')
  await poner({ elementos: 4, orbitas: orb(1, 1.6, 4) }); await elegir(1); await foto('2-berilio')
  await poner({ elementos: 12, orbitas: orb(1, 1.75, 3.1) }); await elegir(1); await foto('3-sin-resonancia')
  await ajustar(1.59); await foto('4-vista-previa')
  await p.locator('.gema').click(); await espera(1000); await foto('5-resonancia')
  ok('mover no cobró o no movió', await p.evaluate(() => J.s.estrella.orbitas.cascada.radio === 1.59 && J.s.estrella.masa < 240))
  await elegir(2); await ajustar(2.52); await p.locator('.gema').click(); await espera(1000); await foto('6-cadena')
  await poner({ elementos: 12, orbitas: orb(1, 1, 1.31) }); await foto('7-misma-orbita')
  await poner({ elementos: 12, orbitas: orb(1, 1, 1) }); await foto('7b-tres-iguales')
  await poner({ elementos: 12, orbitas: orb(8, 6.1, 4) }); await foto('8-lejos')
  // Arrastrar la órbita elegida la prueba en otro radio.
  await elegir(0); await elegir(2); await espera(700)
  const c = await p.evaluate(() => { const o = document.querySelector('.orbita.elegida'); return { x: +o.getAttribute('cx'), y: +o.getAttribute('cy'), r: +o.getAttribute('r') } }), k = Math.SQRT1_2
  await p.mouse.move(c.x - c.r * k, c.y + c.r * k); await p.mouse.down(); await p.mouse.move(c.x - c.r * 0.8 * k, c.y + c.r * 0.8 * k, { steps: 4 }); await p.mouse.move(c.x - c.r * 0.5 * k, c.y + c.r * 0.5 * k, { steps: 6 }); await foto('9-arrastrar'); await p.mouse.up()
  const probado = await p.locator('#radio').inputValue(); ok(`arrastrar dejó el radio en ${probado}`, Math.abs(probado - 2) < 0.15)
  await poner({ elementos: 20, orbitas: orb(1, 1.59, 2.52), cometa: 900 }); await elegir(3); await espera(600); await foto('10-cometa-lejos')
  await poner({ elementos: 20, orbitas: orb(1, 1.59, 2.52), cometa: 90 }); await foto('11-cometa-cerca')
  await poner({ elementos: 20, orbitas: orb(1, 1.59, 2.52), estelar: ['engarces'], gemelo: 'cascada' }, { orbitas: true }); await elegir(1); await foto('12-argon-y-quinto')
  if (n === 'pc') {
    const t = await p.evaluate(() => new Promise((r) => { const v = []; let a = performance.now(); const f = (x) => { v.push(x - a); a = x; v.length < 180 ? requestAnimationFrame(f) : r(v.slice(2).sort((x, y) => x - y)) }; requestAnimationFrame(f) }))
    console.log(`pc: cuadro mediano ${t[88].toFixed(1)} ms, el 1 % peor ${t[175].toFixed(1)} ms`)
  }
  await p.evaluate(() => (J.capa = 'cristalizacion')); await espera(900); await p.screenshot({ path: `${out}/13-cristalizacion-${n}.png` })
  ok('sin reliquias igual abre el Relicario', await p.evaluate(() => J.pantalla !== 'relicario'))
  await p.evaluate(() => { J.capa = 'automatizacion' }); await espera(700); await p.getByRole('tab', { name: /^(Vacío|Void)$/ }).click().catch(() => fallas.push(`${n}: sin pestaña del Vacío`)); await espera(400); await p.screenshot({ path: `${out}/14-automatico-${n}.png` })
  await ctx.close()
}))
await b.close()
console.log(fallas.length ? [...new Set(fallas)].join('\n') : 'sin fallas')
