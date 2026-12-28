// Pulido final, frente 3: saca cada cinemática a la mitad con su botón de saltar, la salta y controla que se cobró una sola vez; y mira
// que un botón se hunda al tocarlo y que la Energía se cuente al comprar. Levanta su propio servidor y lo cierra.
// uso: node scripts/capturas-cinematicas.mjs [carpeta] [pc|celu|chico]
import { chromium } from 'playwright-core'
import { mkdirSync, readFileSync } from 'node:fs'

const [out = 'capturas/pulido/f3', n = 'pc'] = process.argv.slice(2)
mkdirSync(out, { recursive: true })
const vite = await (await (await import('vite')).createServer({ server: { host: '127.0.0.1', port: 5230 }, logLevel: 'error' })).listen()
const url = vite.resolvedUrls.local[0].replace(/\/$/, ''), espera = (ms) => new Promise((r) => setTimeout(r, ms)), fallas = []
const celu = (width, height) => ({ viewport: { width, height }, deviceScaleFactor: 2, isMobile: true, hasTouch: true })
const b = await chromium.launch({ channel: 'msedge', args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] })
const ctx = await b.newContext({ ...{ pc: { viewport: { width: 1366, height: 768 } }, celu: celu(390, 844), chico: celu(360, 640) }[n], serviceWorkers: 'block', locale: 'es-AR' }), p = await ctx.newPage()
p.setDefaultTimeout(8000); p.setDefaultNavigationTimeout(40000)
p.on('pageerror', (e) => fallas.push(e.message)); p.on('console', (m) => m.type() === 'error' && !/404/.test(m.text()) && fallas.push(m.text()))
const ok = (que, x) => { console.log(x ? 'ok   ' : 'FALLA', que); x || fallas.push(que) }
try {
  await p.goto(`${url}/privacidad.html`)
  await p.evaluate(async (real) => {
    localStorage.clear()
    // Sin el ahorro de batería, que en el celular viene prendido y deja todo quieto.
    for (const [k, v] of [['avalancha.comunidad', '1'], ['avalancha.instalar', '1'], ['avalancha.ajustes', JSON.stringify({ estadisticasElegidas: true, estadisticas: false, bateria: false })]]) localStorage.setItem(k, v)
    const g = await import('/src/guardado/guardado.ts'), r = g.importar(real)
    localStorage.setItem('avalancha.guardado', g.serializar({ ...r, guardadoEn: Date.now(), vistos: { ...r.vistos, guias: true, cristales: true, capa3: true, capa4: true, capa5: true } }))
  }, readFileSync('docs/capa3/partidas/mi_partida_fin_capa2.txt', 'utf8'))
  await p.goto(url); await p.addStyleTag({ content: '#app > details, .juego ~ details { display: none !important }' }); await espera(1500)
  await p.locator('.titulo button').first().click(); await espera(2500)
  await p.evaluate(async () => {
    const de = (x) => import(performance.getEntriesByType('resource').find((e) => e.name.includes(x)).name)
    window.M = await de('/ui/juego.svelte.ts'); window.C = await import('/src/core/index.ts'); window.J = M.juego
    J.panel = J.ausencia = J.aviso = J.logro = null; Object.defineProperty(J, 'guias', { get: () => [], set() {} })
    // Sin nada automático: que no compre ni funda solo en el medio.
    window.nuevo = () => { const e = C.estadoInicial(); return { ...e, auto: Object.fromEntries(Object.keys(e.auto).map((k) => [k, false])) } }
    window.pon = (f) => { J.s = { ...J.s, ...f(J.s) } }
  })
  const saltar = p.getByRole('button', { name: 'Saltar', exact: true })
  const cuentas = () => p.evaluate(() => ({ cine: J.cinematica, f: J.s.fuego.fundiciones, c: J.s.estrella.colapsos }))
  const foto = (x) => p.screenshot({ path: `${out}/${x}-${n}.png` })

  // La compra: el botón se hunde, el nivel salta y la Energía se cuenta hasta el valor nuevo.
  await p.evaluate(() => { const D = J.s.energia.constructor, i = nuevo(); J.capa = 'arena'; J.s = { ...i, energia: new D(5e4), maxEnergia: new D(5e4), granos: 6e3 }; J.vistos = { ...J.vistos, tienda: true } })
  await espera(1200)
  if (n !== 'pc') { await p.locator('.manija').click(); await espera(700) }
  const antes = await p.evaluate(() => {
    window.vio = new Set(); window.anima = new Set(); const t0 = performance.now()
    const f = () => { vio.add(document.querySelector('.izq .energia').textContent.trim()); for (const a of document.getAnimations()) if (!(a instanceof CSSAnimation || a instanceof CSSTransition)) anima.add(a.effect.target.className.split(' ')[0]); performance.now() - t0 < 1500 && requestAnimationFrame(f) }
    f()
    document.querySelector('.modos button:last-child').click(); return J.s.colores.concat(J.s.caudal ?? 0).join()
  })
  await espera(200); await p.locator('.fila.puede').first().click(); await espera(120); await foto('compra'); await espera(1300)
  const [vio, anima] = await p.evaluate(() => [[...vio], [...anima]])
  console.log('     ', antes, vio.slice(0, 30).join(' | '), '·', anima.join(' '))
  ok('la Energía se cuenta al comprar', vio.length > 6); ok('el botón se hunde y el nivel salta', anima.includes('fila') && anima.includes('nv'))
  if (n !== 'pc') { await p.locator('.manija').click(); await espera(500) }

  // La Fundición: ya hizo alguna, se puede saltar.
  await p.evaluate(() => { const D = J.s.energia.constructor, i = nuevo(); J.s = { ...i, infinitos: 30, compresiones: 9, granos: 6e4, energia: D.pow10(200), cristales: D.pow10(309), cristalesTotales: D.pow10(309), fuego: { ...i.fuego, fundiciones: 3, brasas: 40, brasasTotales: 90 } } })
  await espera(900); await p.evaluate(() => M.fundirYa())
  await espera(1200); await foto('fundicion-1'); await espera(500); await foto('fundicion-2')
  ok('la Fundición corre', (await cuentas()).cine === 'fundicion')
  await saltar.click(); await espera(150); let q = await cuentas(); ok(`saltarla funde una vez (${JSON.stringify(q)})`, q.cine === '' && q.f === 4)
  await espera(500); await foto('fundicion-despues'); await espera(2500); ok('y no vuelve a fundir', (await cuentas()).f === 4); ok('el botón se fue', (await saltar.count()) === 0)

  // El Infinito a mano: la onda helada.
  await p.evaluate(() => { const D = J.s.energia.constructor; pon((s) => ({ infinitos: 5, compresiones: 9, granos: 6e4, energia: D.pow10(308.3), maxEnergia: D.pow10(308.3) })) })
  await espera(700); await p.evaluate(() => M.infinitoYa()); await espera(550); await foto('infinito-a-mano')

  // La primera Ignición no se saltea; la Escape no hace nada.
  await p.evaluate(() => { J.capa = 'arena'; J.vistos = { ...J.vistos, capa4: false }; const i = nuevo(); J.s = { ...i, infinitos: 9 }; pon((s) => ({ granos: 6e4, fuego: { ...s.fuego, tAct: 5900, tMax: 5900, fundiciones: 5, brasasTotales: 1e5 } })) })
  await p.waitForFunction(() => J.cinematica === 'ignicion', null, { timeout: 5000 }).catch(() => fallas.push('la Ignición no arrancó'))
  await p.keyboard.press('Escape'); await espera(5000); ok('la primera Ignición no se saltea', (await cuentas()).cine === 'ignicion' && (await saltar.count()) === 0)
  await foto('ignicion'); await p.waitForFunction(() => J.cinematica === '', null, { timeout: 9000 })

  // El Colapso, con Escape.
  await p.evaluate(() => { const i = nuevo(); J.s = { ...i, infinitos: 1, fuego: { ...i.fuego, tAct: 1e6, tMax: 1e6 }, estrella: { ...i.estrella, encendida: true, colapsos: 2, masa: 200, masaTotal: 200 } }; J.vistos = { ...J.vistos, capa4: true }; J.sistema = 'colapso'; J.capa = 'capa4' })
  await espera(2500); await p.evaluate(() => M.colapsarYa())
  await espera(1100); await foto('colapso-1'); await espera(800); await foto('colapso-2'); await p.keyboard.press('Escape'); await espera(200)
  q = await cuentas(); ok(`saltar el Colapso suma uno (${JSON.stringify(q)})`, q.cine === '' && q.c === 3)
  await espera(700); await foto('colapso-despues')
} catch (e) { fallas.push(e.message.split('\n').slice(0, 3).join(' ')) }
await b.close(); await vite.close()
console.log(fallas.length ? [...new Set(fallas)].join('\n') : 'sin fallas')
process.exit(0)
