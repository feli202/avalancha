// Capa 4, prompt 13B: recorre TODAS las pantallas de la Capa 4 (y las de las Capas 1–3 con su piel) en PC, 390×844 y 360×640, en español e inglés.
// Saca una captura de cada una y controla: que la página no scrollee, que ningún texto se corte ni pise a otro y que ningún botón quede tapado.
// uso: npm run dev · node scripts/revisar-capa4.mjs [url base] [carpeta] [pc,celu,chico,pc-en,celu-en,chico-en] [expresión regular con el nombre de la pantalla]
import { chromium } from 'playwright-core'
import { mkdirSync, readFileSync } from 'node:fs'

const [url = 'http://localhost:5173', out = 'capturas/capa4_revision', solo, filtro] = process.argv.slice(2)
mkdirSync(out, { recursive: true })
const REAL = readFileSync('docs/capa3/partidas/mi_partida_fin_capa2.txt', 'utf8')
const fallas = [], espera = (ms) => new Promise((r) => setTimeout(r, ms))
const b = await chromium.launch({ channel: 'msedge', args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] })
const celu = (width, height) => ({ viewport: { width, height }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }), PC = { viewport: { width: 1366, height: 768 } }
const TAMANOS = [['pc', PC, 'es-AR'], ['celu', celu(390, 844), 'es-AR'], ['chico', celu(360, 640), 'es-AR'], ['pc-en', PC, 'en-US'], ['celu-en', celu(390, 844), 'en-US'], ['chico-en', celu(360, 640), 'en-US']]

/** Lo que está mal en lo que se ve ahora. */
const revisar = (p) => p.evaluate(() => {
  const r = [], corto = (t) => `"${t.trim().replace(/\s+/g, ' ').slice(0, 34)}"`, clase = (el) => `${el.tagName.toLowerCase()}.${el.className.baseVal ?? el.className}`.replace(/ ?s(velte)?-\w+/g, '')
  const d = document.documentElement; if (d.scrollHeight > innerHeight + 1 || d.scrollWidth > innerWidth + 1) r.push('la página scrollea')
  const modal = [...document.querySelectorAll('[role=dialog], dialog[open]')].at(-1), textos = []
  // La Arena sigue dibujada debajo de las otras pantallas: se mira solo la de arriba y la barra de capas.
  const raiz = modal ?? document.elementsFromPoint(innerWidth / 2, innerHeight / 2).map((x) => x.closest('.supernova, main')).find(Boolean) ?? document.body, barra = modal ? null : document.querySelector('nav.capas')
  const ve = (el) => el.checkVisibility({ opacityProperty: true, visibilityProperty: true })
  for (const cual of new Set([raiz, raiz.contains(barra) ? raiz : barra ?? raiz])) for (const w = document.createTreeWalker(cual, NodeFilter.SHOW_TEXT); w.nextNode();) {
    const n = w.currentNode, el = n.parentElement
    if (!n.data.trim() || !ve(el) || el.closest('details, .sr, .avisos, script, style, title')) continue
    const g = document.createRange(); g.selectNodeContents(n); let c = g.getBoundingClientRect(); if (c.width < 2 || c.height < 2) continue
    let recorte = null, dentro = true
    for (let a = el; a && a !== document.body; a = a.parentElement) {
      const e = getComputedStyle(a); if (e.overflow === 'visible' || a.tagName === 'svg') continue
      const k = a.getBoundingClientRect(), rueda = /auto|scroll/.test(e.overflowY + e.overflowX)
      if (c.bottom < k.top + 2 || c.top > k.bottom - 2 || c.right < k.left + 2 || c.left > k.right - 2) { dentro = false; break }
      if (!rueda && !recorte && (c.right > k.right + 1.5 || c.left < k.left - 1.5 || c.bottom > k.bottom + 3 || c.top < k.top - 3)) recorte = a
      if (rueda) c = { left: Math.max(c.left, k.left), right: Math.min(c.right, k.right), top: Math.max(c.top, k.top), bottom: Math.min(c.bottom, k.bottom) }
    }
    if (!dentro) continue
    if (recorte || c.right > innerWidth + 1 || c.left < -1 || c.bottom > innerHeight + 1 || c.top < -1) { if (!el.closest('.cifra')) r.push(`se corta ${corto(n.data)} (${clase(el)})`) }
    const px = parseFloat(getComputedStyle(el).fontSize); if (px < 10) r.push(`letra de ${px} px ${corto(n.data)}`)
    if (getComputedStyle(el).clipPath !== 'none') continue // solo para lectores de pantalla
    const m = (c.top + c.bottom) / 2, alto = Math.min((c.bottom - c.top) / 2, c.bottom - c.top > 1.7 * px ? Infinity : 0.36 * px) // la tinta, sin el aire del renglón
    textos.push({ el, t: n.data, c: { left: c.left, right: c.right, top: m - alto, bottom: m + alto } })
  }
  textos.forEach((a, i) => textos.slice(i + 1).forEach((o) => {
    const x = Math.min(a.c.right, o.c.right) - Math.max(a.c.left, o.c.left), y = Math.min(a.c.bottom, o.c.bottom) - Math.max(a.c.top, o.c.top)
    const ficha = '.placa.vacio.ficha' // la ficha del desglose es opaca y va encima de la escena
    if (x > 2 && y > 1 && a.el !== o.el && !a.el.closest(ficha) === !o.el.closest(ficha)) r.push(`se pisan ${corto(a.t)} (${clase(a.el)}) y ${corto(o.t)} (${clase(o.el)})`)
  }))
  for (const el of raiz.querySelectorAll('button, input, a, label')) {
    if (!ve(el) || el.closest('details, .sr, .avisos')) continue
    const c = el.getBoundingClientRect(); if (c.width < 4) continue
    const x = c.left + c.width / 2, y = c.top + c.height / 2; if (x < 0 || y < 0 || x > innerWidth || y > innerHeight) { if (!el.closest('ul, .lista, [class*=caja]')) r.push(`afuera ${clase(el)} ${corto(el.textContent)}`); continue }
    const arriba = document.elementFromPoint(x, y)
    if (arriba && !el.contains(arriba) && !arriba.contains(el) && arriba.tagName !== 'CANVAS' && !(el.matches('.rayo') && arriba.closest('.placa.vacio.ficha')) && !el.contains(arriba.closest('label'))) r.push(`tapado ${clase(el)} ${corto(el.textContent || el.ariaLabel || '')} por ${clase(arriba)}`)
  }
  for (const c of document.querySelectorAll('canvas')) if (c.getContext('webgl2')?.isContextLost?.()) r.push('una escena perdió el contexto')
  return r
})

// Cada tamaño va en cinco pestañas a la vez, con un grupo de pantallas cada una: ninguna depende de otro grupo. De a un tamaño por corrida, menos de un minuto.
const GRUPOS = [/^0/, /^[12]/, /^[34]/, /^[56]/, /^[7-9]/].filter((g) => !filtro || !/^\^?\d/.test(filtro) || g.test(filtro.replace('^', '')))
await Promise.all(TAMANOS.filter(([n]) => !solo || solo.split(',').includes(n)).flatMap((t) => GRUPOS.map((g) => [...t, g])).map(async ([n, op, locale, grupo]) => {
  const ctx = await b.newContext({ ...op, serviceWorkers: 'block', locale }), p = await ctx.newPage(); p.setDefaultTimeout(8000); p.setDefaultNavigationTimeout(40000)
  p.on('pageerror', (e) => fallas.push(`${n}: ${e.message}`)); p.on('console', (m) => m.type() === 'error' && !/404/.test(m.text()) && fallas.push(`${n}: ${m.text()}`))
  await p.goto(`${url}/privacidad.html`)
  const guardado = await p.evaluate(async (real) => {
    const g = await import('/src/guardado/guardado.ts'), c = await import('/src/core/index.ts'), r = g.importar(real), e = r.estado, i = c.estadoInicial()
    return g.serializar({ ...r, guardadoEn: Date.now(), vistos: { ...r.vistos, guias: true, cristales: true, capa3: true, capa4: true }, beta: { codigo: 'ABCD2345', desde: 1.71e12 },
      logros: { ...r.logros, ...Object.fromEntries(Object.keys(c.RECOMPENSAS).map((k) => [k, true])) },
      estado: { ...e, infinitos: 12, compresiones: 9, auto: { ...Object.fromEntries(Object.keys(e.auto).map((k) => [k, false])) }, escarcha: { ...e.escarcha, abierta: true },
        fuego: { ...e.fuego, brasas: 5e4, brasasTotales: 4e5, fundiciones: 40, nodos: Object.keys(i.red).filter((k) => c.NODOS_FUEGO.includes(k)), vidrio: e.cristales.constructor.pow10(60), temple: 120, tAct: 5100, tMax: 5900, optica: { ...i.fuego.optica, lupa: 1, espejo: 1 } },
        estrella: { ...i.estrella, encendida: true, colapsos: 9, masa: 240, masaTotal: 900, elementos: 8, tRecord: 2e4, tVuelta: 14000 } } })
  }, REAL)
  await p.evaluate((t) => { localStorage.clear(); localStorage.setItem('avalancha.guardado', t); localStorage.setItem('avalancha.comunidad', '1'); localStorage.setItem('avalancha.instalar', '1'); localStorage.setItem('avalancha.ajustes', JSON.stringify({ estadisticas: false, estadisticasElegidas: true })) }, guardado)
  await p.goto(url); await p.addStyleTag({ content: 'details:not([open] main *), .avisos { display: none !important }' })
  await p.getByRole('button', { name: /^(Continuar|Continue)$/ }).click(); await espera(3000)
  await p.evaluate(async () => {
    window.J = (await import(performance.getEntriesByType('resource').find((e) => /ui\/juego\.svelte\.ts/.test(e.name)).name)).juego; window.C = await import('/src/core/index.ts')
    J.panel = J.ausencia = null; Object.defineProperty(J, 'guias', { get: () => [], set() {} })
    J.vistos = new Proxy({ ...J.vistos, temple: true, optica: true, red_anillo3: true }, { get: (o, k) => (typeof k === 'string' && /^c\d_/.test(k) ? true : o[k]) })
  })

  const orb = (a, c, m) => ({ cauce: { xp: 4e5, radio: a, quieta: 0 }, cascada: { xp: 2e5, radio: c, quieta: 0 }, mutaciones: { xp: 5e4, radio: m, quieta: 0 } })
  /** Cambia partes de la estrella (los objetos se mezclan), y el Núcleo si viene. */
  const pon = (estrella, t) => p.evaluate(([x, t]) => { const e = { ...J.s.estrella, fusion: 0 }; for (const q in x) e[q] = x[q] && typeof x[q] === 'object' && !Array.isArray(x[q]) ? { ...e[q], ...x[q], ...(x[q].niveles && { niveles: { ...e[q].niveles, ...x[q].niveles } }) } : x[q]; J.s = { ...J.s, estrella: e, ...(t && { fuego: { ...J.s.fuego, tAct: t[0], tMax: t[1] } }) } }, [estrella, t])
  const ir = (capa, donde) => p.evaluate(([c, d]) => { J.panel = null; J.capa = c; if (c === 'capa4') J.sistema = d; else if (c === 'cristalizacion') J.pantalla = d }, [capa, donde])
  const toca = (sel, i = 0) => p.locator(sel).nth(i).click()
  const foto = async (nombre, prepara, ms = 1500) => {
    if (!grupo.test(nombre) || (filtro && !new RegExp(filtro).test(nombre))) return
    try { await prepara(); await espera(ms); for (const x of new Set(await revisar(p))) fallas.push(`${nombre} · ${n}: ${x}`); await p.screenshot({ path: `${out}/${nombre}-${n}.png` }) } catch (e) { fallas.push(`${nombre} · ${n}: no se pudo (${e.message.split('\n')[0]})`) }
  }
  const FINAL = { colapsos: 52, masa: 8.4e6, masaTotal: 6.2e7, tRecord: 3e9, orbitas: orb(1, 1.59, 2.52), cometa: 90, neb: 7.5, nebulosa: { condensacion: 3, brillo: 2 }, vacio: { cifras: 4, rad: 2.3e5, radTotal: 9e6, record: 44, mejoras: { fuerza: 6, redondeo: 5 } } }

  // ---- el Colapso: antes del primero, en medio y al final, con cada desglose y la pregunta ----
  await foto('01-colapso-recien', async () => { await pon({ colapsos: 0, masa: 0, masaTotal: 0, elementos: 1 }, [900, 1100]); await ir('capa4', 'colapso') }, 2500)
  await foto('02-colapso-pregunta', async () => { await pon({}, [6000, 7400]); await toca('main.capa4 footer .gema') }, 700); await p.keyboard.press('Escape')
  await p.evaluate(() => document.querySelector('[role=dialog] button')?.click()); await espera(300)
  await foto('03-colapso-medio', async () => { await pon({ colapsos: 9, masa: 240, masaTotal: 900, elementos: 11 }, [9e3, 1.2e4]); await ir('capa4', 'colapso') })
  await foto('04-colapso-final', async () => { await pon({ ...FINAL, elementos: 25 }, [1.1e6, 1.25e6]); await ir('capa4', 'colapso') }, 2500)
  for (let i = 0; i < 5; i++) await foto(`05-desglose-${i}`, () => p.locator('.rayo').nth(i).dispatchEvent('click'), 500)
  await p.keyboard.press('Escape')
  // ---- los Elementos ----
  await foto('10-elementos-pocos', async () => { await pon({ elementos: 2, fusion: 0.62 }, [5200, 7400]); await ir('capa4', 'elementos') })
  await foto('11-elementos-listo', async () => { await pon({ elementos: 12, fusion: 1, masa: 1234567 }) }, 700)
  for (const z of [3, 11, 20, 25, 26]) await foto(`12-elementos-ficha-${z}`, async () => { await pon({ elementos: 25 }); await toca('.el', z - 1) }, 900)
  // ---- los Planetas ----
  await foto('20-planetas-uno', async () => { await pon({ elementos: 3, orbitas: orb(4, 4, 4) }); await ir('capa4', 'planetas') })
  for (let i = 0; i < 4; i++) await foto(`21-planetas-${i}`, async () => { await pon({ ...FINAL, elementos: 20, estelar: ['engarces'], gemelo: 'cascada' }); await toca('.cuales button', i) }, 900)
  await foto('22-planetas-lejos', () => pon({ orbitas: orb(8, 6.1, 4), expansion: 400, elementos: 25 }), 900)
  // ---- el Vacío, por fuera y por dentro ----
  await foto('30-vacio-cruz', async () => { await pon({ elementos: 11, expansion: 0, vacio: { cifras: 0, rad: 0, radTotal: 0, record: 0, mejoras: { fuerza: 0, redondeo: 0 } } }); await ir('capa4', 'vacio') })
  for (const [i, g] of ['espiral', 'hexagonal', 'diagonal', 'radial'].entries()) await foto(`31-vacio-${g}`, () => pon({ elementos: 20, vacio: { cifras: i + 1, rad: 400 * i ** 5, radTotal: 900 * i ** 5, record: 11 * i + 5, mejoras: { fuerza: 2 * i, redondeo: 2 * i } } }))
  await foto('32-vacio-muchas-cifras', () => pon({ elementos: 25, vacio: { cifras: 7, rad: 1e12, radTotal: 3e13, record: 71, mejoras: { fuerza: 14, redondeo: 13 } } }))
  await foto('33-vacio-adentro', async () => { await pon({ elementos: 24, vacio: { cifras: 3 }, espacio: { guardado: 1800, niveles: { tiempo: 2 } }, antiarena: { antigranos: 20, centro: 0 }, criticalidad: { papel: 1, falta: 0.9 } }); await toca('.puerta .gema'); await espera(600); await pon({ vacio: { total: 14, gastado: 20, reloj: 900, niveles: { granos: 5, seguido: 4, lugar: 3 } } }) }, 3000)
  await p.evaluate(() => (J.s = { ...J.s, estrella: { ...J.s.estrella, vacio: { ...J.s.estrella.vacio, adentro: false } } })); await espera(300)
  // ---- el Espacio-tiempo ----
  await foto('40-espacio-poco', async () => { await pon({ elementos: 9, masa: 4000, espacio: { reloj: 150 } }); await ir('capa4', 'espacio') })
  await foto('41-espacio-mucho', () => pon({ ...FINAL, elementos: 18, espacio: { reloj: 5, guardado: 3600, niveles: { pozo_dura: 5, pozo_recarga: 4, pozo_fuerza: 20, luz: 20, tiempo: 5, suelta: 1 } } }))
  // ---- la Criticalidad y la Antiarena ----
  await foto('50-criticalidad', async () => { await pon({ elementos: 19, criticalidad: { falta: 0.9, n: 5, papel: 1, vuelta: 2.4 } }); await ir('capa4', 'criticalidad') }, 6000)
  await foto('51-criticalidad-sin-papel', () => pon({ elementos: 24, criticalidad: { papel: 3, falta: 0.9 }, espacio: { niveles: { criticalidad: 7 } } }), 3000)
  await foto('52-criticalidad-rollo', () => pon({ elementos: 25, espacio: { niveles: { papel: 1 } } }), 1500)
  await foto('55-antiarena', async () => { await pon({ elementos: 21, antiarena: { antigranos: 27, centro: 0 } }); await ir('capa4', 'antiarena') }, 3000)
  await foto('56-antiarena-sola', () => pon({ elementos: 25, antiarena: { antigranos: 5 }, espacio: { niveles: { rebobinar: 7, antiarena: 1 } } }))
  // ---- la Materia oscura y la Expansión ----
  await foto('60-oscura', async () => { await pon({ elementos: 23, oscura: { junta: 0, n: 0, queda: 0.3, mira: 2, leida: true } }); await ir('capa4', 'oscura') })
  await foto('61-oscura-mucha', () => pon({ elementos: 25, oscura: { junta: 60, n: 12, queda: 0.8, leida: false }, espacio: { niveles: { oscura: 10, seguimiento: 1 } } }))
  await foto('65-expansion', async () => { await pon({ elementos: 25, expansion: 400, espacio: { niveles: { hubble: 2 } } }); await ir('capa4', 'expansion') }, 5000)
  // ---- las Capas 1 a 3 con la piel ----
  await foto('70-arena', () => ir('arena'), 4500)
  for (const x of ['relicario', 'red', 'estratos', 'defectos', 'escarcha']) await foto(`71-${x}`, () => ir('cristalizacion', x), 2000)
  await foto('72-red-ficha', async () => { await ir('cristalizacion', 'red'); await espera(600); await p.locator('[data-nodo="eco"]').dispatchEvent('click') }, 700)
  await foto('73-motor', () => ir('motor'), 2000)
  for (let i = 1; i < 5; i++) await foto(`74-motor-${i}`, () => p.locator('main [role=tab]:visible').nth(i).click({ timeout: 1500 }), 900)
  // ---- Automatización, Logros y la Ayuda ----
  await foto('80-automatizacion', async () => { await ir('automatizacion'); await espera(500); await p.getByRole('tab', { name: /^(Vacío|Void)$/ }).click() }, 700)
  await foto('81-logros', async () => { await p.evaluate(() => (J.panel = 'logros')); await espera(500); await p.getByRole('tab', { name: /^(Vacío|Void)$/ }).last().click() }, 700)
  await foto('82-ayuda', async () => { await p.evaluate(() => (J.panel = 'ayuda')); await espera(500) }, 700)
  // ---- la Supernova y la Capa 5 ----
  await foto('90-supernova', async () => { await p.evaluate(() => { J.panel = null; J.s = { ...J.s, estrella: { ...J.s.estrella, elementos: 25, fusion: 1, masa: 9e7, masaTotal: 2e8 } } }); await ir('capa4', 'elementos'); await espera(800); await p.evaluate(() => (J.s = C.comprarElemento(J.s))) }, 7400)
  await foto('91-supernova-corte', async () => {}, 4500)
  await foto('92-capa5', async () => { await p.locator('.supernova').waitFor({ state: 'detached', timeout: 20000 }).catch(() => {}); await p.locator('.agujero').waitFor() }, 2500)
  await ctx.close()
}))
await b.close()
fallas.sort(); console.log(fallas.length ? [...new Set(fallas)].join('\n') : 'sin fallas')
