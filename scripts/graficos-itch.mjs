// Gráficos de la página de itch: portada, banner, fondo, tapa del juego, tira de cada capa y botones. Solo recortes de capturas del juego, su logo y
// su tipografía (nada generado). Las capturas crudas salen de capturas-pulido.mjs (tamaño "itch") y capturas-itch-capa4.mjs.
// uso: node scripts/graficos-itch.mjs [carpeta con crudas/]
import { chromium } from 'playwright-core'
import { mkdirSync, readFileSync } from 'node:fs'

const base = process.argv[2] ?? 'release/3.0', out = `${base}/branding`
mkdirSync(out, { recursive: true })
const dato = (f, tipo) => `data:${tipo};base64,${readFileSync(f).toString('base64')}`
const cruda = (n) => dato(`${base}/crudas/${n}.png`, 'image/png')
const letra = (w) => `@font-face{font-family:SG;font-weight:${w};src:url(${dato(`marketing/trailer/fuente/SpaceGrotesk-${w}.ttf`, 'font/ttf')})}`
const logo = `<img class="logo" src="${dato('public/logo.svg', 'image/svg+xml')}">`
// Cada capa: captura, centro y radio de su círculo en la captura (1920×1080), color, nombre, duración y texto.
const CAPAS = [
  { img: '61-arena-itch', x: 960, y: 536, r: 438, c: '#ffb547', n: 'Sand', t: 'One tap sets it off.<br>Thousands of cells come crashing down.' },
  { img: '33-escarcha-itch', x: 718, y: 692, r: 326, c: '#9fe3f5', n: 'Crystallization', t: 'You reached Infinity.<br>Now break it.' },
  { img: '31-motor-itch', x: 979, y: 564, r: 338, c: '#ff8a3d', n: 'Fire', t: 'Melt everything you built.<br>Heat it to 5,778 K: the Sun’s surface.' },
  { img: 'capa4-en-1-colapso-1920x1080', x: 1020, y: 648, r: 200, c: '#8fb0ff', n: 'Void', t: 'Your sandpile is a star now.<br>Collapse it. Then measure π with it.' },
].map((k) => ({ ...k, src: cruda(k.img) }))
/** El círculo de una capa, de `d` px de diámetro. */
const disco = (k, d, extra = '') => { const e = d / 2 / k.r; return `<div class="disco" style="width:${d}px;height:${d}px;background:url(${k.src}) ${-(k.x * e - d / 2)}px ${-(k.y * e - d / 2)}px/${1920 * e}px ${1080 * e}px;${extra}"></div>` }
/** La pila partida en cuatro, una porción por capa. */
const cuarteada = (d) => `<div class="cuatro" style="width:${d}px;height:${d}px">${CAPAS.map((k, i) => disco(k, d, `position:absolute;inset:0;clip-path:polygon(${['0 0,50% 0,50% 50%,0 50%', '50% 0,100% 0,100% 50%,50% 50%', '0 50%,50% 50%,50% 100%,0 100%', '50% 50%,100% 50%,100% 100%,50% 100%'][i]})`)).join('')}<i class="h"></i><i class="v"></i></div>`
const css = `${letra(500)}${letra(600)}${letra(700)}*{box-sizing:border-box;margin:0}body{width:var(--w);height:var(--h);overflow:hidden;position:relative;color:#eef1fa;font:500 30px SG;background:#05060c}
.disco{border-radius:50%;flex:none}.cuatro{position:relative;border-radius:50%;box-shadow:-60px -40px 150px -30px #ffb54766,60px -40px 150px -30px #9fe3f566,-60px 50px 150px -30px #ff8a3d77,60px 50px 150px -30px #8fb0ff88}
.cuatro i{position:absolute;background:#05060c}.cuatro .h{left:0;right:0;top:calc(50% - 3px);height:6px}.cuatro .v{top:0;bottom:0;left:calc(50% - 3px);width:6px}
.fila{display:flex;align-items:center}.nombre{font-weight:700;letter-spacing:-.03em;line-height:1}.rot{font-weight:600;letter-spacing:.16em;text-transform:uppercase}`
const PIEZAS = {
  'cover-1260x1000': [1260, 1000, `<div style="position:absolute;left:50%;top:36px;translate:-50% 0">${cuarteada(640)}</div>
    <div class="fila" style="position:absolute;left:0;right:0;bottom:128px;justify-content:center;gap:30px"><style>.logo{height:118px}</style>${logo}<span class="nombre" style="font-size:158px">Avalancha</span></div>
    <div class="rot" style="position:absolute;left:0;right:0;bottom:50px;text-align:center;font-size:42px;letter-spacing:.1em;color:#ffb547">One grain → a dying star</div>`],
  'banner-1920x480': [1920, 480, `<style>.logo{height:104px}</style><div style="position:absolute;left:84px;top:130px"><div class="fila" style="gap:32px">${logo}<span class="nombre" style="font-size:122px">Avalancha</span></div>
    <div style="font-size:33px;margin-top:30px;color:#b9c1d6">Drop one grain. Break Infinity. Collapse a star.</div><div class="rot" style="font-size:22px;margin-top:20px;color:#8fb0ff">The final version · all four layers</div></div>
    <div class="fila" style="position:absolute;right:52px;top:88px;gap:22px">${CAPAS.map((k) => `<div style="text-align:center">${disco(k, 218, `box-shadow:0 0 60px -8px ${k.c}99`)}<div class="rot" style="font-size:15px;margin-top:24px;color:${k.c}">Layer ${CAPAS.indexOf(k) + 1}</div><div style="font-weight:700;font-size:25px;margin-top:4px">${k.n}</div></div>`).join('')}</div>`],
  'devlog-1280x720': [1280, 720, `<style>.logo{height:76px}</style><div style="position:absolute;right:60px;top:85px">${cuarteada(550)}</div>
    <div style="position:absolute;left:64px;top:50%;translate:0 -50%"><div class="fila" style="gap:20px">${logo}<span class="nombre" style="font-size:88px">Avalancha</span></div><div class="nombre" style="font-size:112px;margin-top:44px;color:#ffb547">3.0</div><div class="nombre" style="font-size:52px;margin-top:14px">The final version</div><div style="font-size:27px;margin-top:26px;color:#b9c1d6">It was a star all along.</div></div>`],
  'embed-1280x720': [1280, 720, `<div style="position:absolute;inset:0;background:url(${CAPAS[0].src}) 50% 50%/2300px;filter:brightness(.6) saturate(1.1)"></div><div style="position:absolute;inset:0;background:radial-gradient(circle,#05060c88 0,#05060ce6 80%)"></div>
    <style>.logo{height:92px}</style><div class="fila" style="position:absolute;left:0;right:0;top:150px;justify-content:center;gap:24px">${logo}<span class="nombre" style="font-size:112px">Avalancha</span></div>
    <div style="position:absolute;left:0;right:0;bottom:170px;text-align:center;font-size:27px;color:#ccd3e6">It starts with one grain. It ends with a star.</div>`],
  'background-1920x1080': [1920, 1080, `<div style="position:absolute;inset:0;background:url(${CAPAS[0].src}) 50% 50%/4600px;filter:brightness(.5) saturate(.9)"></div><div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 40%,#05060c 25%,#05060c80 100%)"></div>`],
}
CAPAS.forEach((k, i) => {
  PIEZAS[`layer-${i + 1}-1740x480`] = [1740, 480, `${i === 3 ? `<div style="position:absolute;right:0;top:0;bottom:0;width:1160px;background:url(${k.src}) -120px -250px/1920px 1080px;-webkit-mask:linear-gradient(90deg,#0000,#000 38%)"></div>` : `<div style="position:absolute;right:70px;top:36px">${disco(k, 860, `box-shadow:0 0 130px -10px ${k.c}77`)}</div>`}
    <div style="position:absolute;inset:0;border-left:8px solid ${k.c};background:linear-gradient(90deg,${k.c}1f,#0000 45%)"></div>
    <div style="position:absolute;left:64px;top:50%;translate:0 -50%;text-shadow:0 0 24px #05060c"><div class="rot" style="font-size:25px;color:${k.c}">Layer ${i + 1}</div><div class="nombre" style="font-size:92px;margin:14px 0 24px">${k.n}</div><div style="font-size:32px;line-height:1.35;color:#c9d0e2">${k.t}</div></div>`]
})
for (const [n, texto, c] of [['discord', 'Join the Discord', '#8fb0ff'], ['fullscreen', 'Play in full window', '#ffb547'], ['devlog', 'See what’s new in 3.0', '#ff8a3d'], ['support', 'Support the game', '#ffb547']])
  PIEZAS[`button-${n}-560x120`] = [560, 120, `<div style="position:absolute;inset:0;background:${c};clip-path:polygon(22px 0,calc(100% - 22px) 0,100% 50%,calc(100% - 22px) 100%,22px 100%,0 50%)"></div>
    <div style="position:absolute;inset:3px;background:linear-gradient(180deg,#1b2033,#0c0f1a);clip-path:polygon(21px 0,calc(100% - 21px) 0,100% 50%,calc(100% - 21px) 100%,21px 100%,0 50%);display:grid;place-items:center;font-weight:700;font-size:38px;color:${c}"><span>${texto}</span></div>`, true]

// Las metas de donación: las mismas de src/ui/Apoyo.svelte, con su pila de 1 a 4 pisos.
const pila = (n, c) => `<svg viewBox="0 0 28 16" style="width:210px;fill:${c};filter:drop-shadow(0 0 18px ${c}88)">${Array.from({ length: n }, (_, f) => Array.from({ length: 2 * f + 1 }, (_, i) => `<rect x="${(3 - f + i) * 4 + 0.25}" y="${(4 - n + f) * 4 + 0.25}" width="3.5" height="3.5"/>`)).flat().join('')}</svg>`
PIEZAS['goals-1740x1040'] = [1740, 1040, `<div style="position:absolute;inset:0;display:grid;grid-template-columns:1fr 1fr;gap:24px">${[['$25', 'Android', 'Release it on Google Play', '#ffb547'], ['$100', 'Steam', 'Open its page, with wishlists', '#9fe3f5'], ['$250', 'iOS', 'The App Store, first year covered', '#ff8a3d'], ['$1,000', 'Layer 5', 'Free for everyone', '#8fb0ff']].map(([m, n, t, c], i) => `<div style="position:relative;border-left:8px solid ${c};background:radial-gradient(circle at 85% 15%,${c}2e,#0000 60%),linear-gradient(180deg,#141a2b,#0a0d17);padding:46px 48px"><div style="position:absolute;right:46px;top:46px">${pila(i + 1, c)}</div><div class="nombre" style="font-size:112px;color:${c}">${m}</div><div class="nombre" style="font-size:88px;margin-top:92px">${n}</div><div style="font-size:42px;margin-top:22px;color:#c9d0e2">${t}</div></div>`).join('')}</div>`]

// El de donar, relleno: es el que más tiene que verse.
PIEZAS['button-support-560x120'][2] = `<div style="position:absolute;inset:0;background:#ffb547;clip-path:polygon(22px 0,calc(100% - 22px) 0,100% 50%,calc(100% - 22px) 100%,22px 100%,0 50%);display:grid;place-items:center;font-weight:700;font-size:42px;color:#14100a"><span>Support the game</span></div>`

const b = await chromium.launch({ channel: 'msedge' }), p = await b.newPage()
for (const [n, [w, h, html, limpio]] of Object.entries(PIEZAS)) {
  await p.setViewportSize({ width: w, height: h })
  await p.setContent(`<style>${css}:root{--w:${w}px;--h:${h}px}${limpio ? 'body{background:none}' : ''}</style>${html}`)
  await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(250)
  await p.screenshot({ path: `${out}/${n}.png`, omitBackground: !!limpio })
}
await b.close()
