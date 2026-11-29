// Cursores (src/assets/cursor/): uso: node scripts/cursores.mjs [carpeta]
// Se dibujan en SVG con el lenguaje de los íconos de la barra de capas (Capas.svelte: facetas, trazo fino, brasa con grietas,
// destello "+") y Edge los pasa a PNG: <nombre>.png (32 px) y <nombre>@2x.png (64 px). La punta (hotspot) es 3 3.
import { spawn } from 'node:child_process'
import { writeFileSync, mkdirSync, rmSync } from 'node:fs'
import { resolve, join } from 'node:path'
import { tmpdir } from 'node:os'

const out = process.argv[2] ?? 'src/assets/cursor'
mkdirSync(out, { recursive: true })

// Punta de flecha facetada: A punta, B ala derecha, C centro, D ala de abajo. Cara de arriba ABC, cara izquierda ACD.
const A = '0 0', B = '15.5 9.6', C = '7.6 9.4', D = '5.4 17.6'
const silueta = `M${A} L${B} L${C} L${D} Z`
const caraArriba = `M${A} L${B} L${C} Z`
const caraIzq = `M${A} L${C} L${D} Z`
// Destello de 4 puntas (no un "+", que se lee como "agregar"), cerca de la punta.
const destello = `<path d="M11.5 -1.6Q11.9 0.6 13.6 1Q11.9 1.4 11.5 3.6Q11.1 1.4 9.4 1Q11.1 0.6 11.5 -1.6Z" fill="#fff"/>`

const MATERIALES = {
  // Cristal: la gema de la Capa 1 (#0f3a4d con caras de hielo y aristas de escarcha). Encendido: blanco frío.
  cristal: (vivo) => `
    <path d="${silueta}" fill="#0f3a4d"/>
    <path d="${caraIzq}" fill="#9fe3f5" opacity="${vivo ? 0.75 : 0.38}"/>
    <path d="${caraArriba}" fill="${vivo ? '#eaf6ff' : '#9fe3f5'}" opacity="${vivo ? 0.95 : 0.78}"/>
    <path d="M${A} L${B} L${C} Z" fill="url(#reflejo)" opacity="0.6"/>
    <path d="${silueta} M${A} L${C}" fill="none" stroke="#eaf6ff" stroke-width="0.7" stroke-linejoin="round" opacity="0.9"/>`,
  // Arena: grano al atardecer, la cara de arriba ámbar y la de abajo tostada, con arenilla. Encendida: brasa de arena.
  arena: (vivo) => `
    <path d="${caraIzq}" fill="url(#arenaSombra${vivo ? 'V' : ''})"/>
    <path d="${caraArriba}" fill="url(#arenaLuz${vivo ? 'V' : ''})"/>
    <g clip-path="url(#dentro)" fill="#5a3010" opacity="0.45">${[[3.2, 5.6], [5.1, 11], [9.5, 6.4], [4.4, 14.2], [12.1, 8.3], [6.8, 8.2], [2.6, 9.1]]
      .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="0.42"/>`).join('')}</g>
    <g fill="#fff3d6" opacity="0.7">${[[4.6, 3.6], [8.2, 5.3], [2.4, 7.4], [11, 7.6]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="0.38"/>`).join('')}</g>
    <path d="${silueta} M${A} L${C}" fill="none" stroke="#ffe2a8" stroke-width="0.7" stroke-linejoin="round" opacity="0.85"/>`,
  // Brasa: roca de la Capa 2 con grietas de lava. Encendida: fundida por dentro, como el ícono del Motor.
  brasa: (vivo) => `
    <path d="${silueta}" fill="${vivo ? 'url(#fundida)' : '#1a1316'}"/>
    <path d="${caraArriba}" fill="#ffffff" opacity="${vivo ? 0.12 : 0.07}"/>
    <path clip-path="url(#dentro)" d="M1.6 1.4 L5 6.2 L8.6 5.9 M5 6.2 L4.2 10.6 L6.4 13.4 M4.2 10.6 L1.9 11.4 M8.6 5.9 L12.4 8.4" fill="none"
      stroke="${vivo ? '#fff1c4' : '#ff7a2e'}" stroke-width="${vivo ? 0.9 : 1}" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="${silueta}" fill="none" stroke="${vivo ? '#ffb547' : '#3a2a2e'}" stroke-width="0.8" stroke-linejoin="round"/>`,
}
const BRILLO = { cristal: '#9fe3f5', arena: '#ffb547', brasa: '#ff7a2e' }

const defs = `<defs>
  <linearGradient id="reflejo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="0.5" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <linearGradient id="arenaLuz" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd58a"/><stop offset="1" stop-color="#e8952f"/></linearGradient>
  <linearGradient id="arenaSombra" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stop-color="#c47a2c"/><stop offset="1" stop-color="#8a5320"/></linearGradient>
  <linearGradient id="arenaLuzV" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3d6"/><stop offset="1" stop-color="#ffb547"/></linearGradient>
  <linearGradient id="arenaSombraV" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stop-color="#ff9a3c"/><stop offset="1" stop-color="#c4561f"/></linearGradient>
  <clipPath id="dentro"><path d="${silueta}"/></clipPath>
  <radialGradient id="fundida" cx="0.25" cy="0.25" r="0.9"><stop offset="0" stop-color="#ffe2a0"/><stop offset="0.4" stop-color="#ff7a2e"/><stop offset="1" stop-color="#7a1c08"/></radialGradient>
</defs>`

/** variante: 'normal' | 'mano' (sobre algo clickeable: encendido, brillo y destello) | 'calma' (mano con Reducir destellos). */
function svg(material, variante) {
  const vivo = variante !== 'normal'
  const brillo = variante === 'mano' ? `<path d="${silueta}" fill="${BRILLO[material]}" opacity="0.9" filter="url(#halo)"/>` : ''
  return `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="-3 -3 32 32">${defs}
    <filter id="halo" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.6"/></filter>
    <filter id="sombra" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.7"/></filter>
    <g transform="scale(1.15)">
    <path d="${silueta}" fill="#04060d" stroke="#04060d" stroke-width="1.6" stroke-linejoin="round" opacity="0.8" filter="url(#sombra)" transform="translate(0.4 0.8)"/>
    ${brillo}
    <path d="${silueta}" fill="none" stroke="#04060d" stroke-width="1.5" stroke-linejoin="round" opacity="0.75"/>
    ${MATERIALES[material](vivo)}
    ${variante === 'mano' ? destello : ''}
    </g>
  </svg>`
}

const piezas = Object.keys(MATERIALES).flatMap((m) => [['normal', ''], ['mano', '-mano'], ['calma', '-mano-calma']]
  .map(([v, suf]) => ({ nombre: m + suf, svg: svg(m, v) })))

// Edge headless por CDP (como scripts/capturas-*.mjs): una página con todos, una captura recortada por cursor y escala.
const perfil = join(tmpdir(), 'avalancha-cursores')
rmSync(perfil, { recursive: true, force: true })
const edge = spawn('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', [
  '--headless=new', '--remote-debugging-port=9337', `--user-data-dir=${perfil}`, 'about:blank',
])
const espera = (ms) => new Promise((r) => setTimeout(r, ms))
let pag
for (let i = 0; i < 100 && !pag; i++) { await espera(300); try { pag = await (await fetch('http://127.0.0.1:9337/json/new?about:blank', { method: 'PUT' })).json() } catch {} }
const ws = new WebSocket(pag.webSocketDebuggerUrl)
await new Promise((r) => (ws.onopen = r))
let id = 0
const pend = new Map()
ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pend.has(d.id)) { pend.get(d.id)(d); pend.delete(d.id) } }
const cdp = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })) })

const html = `<body style="margin:0;background:transparent">${piezas.map((p, i) =>
  `<div style="position:absolute;left:${i * 40}px;top:0;width:32px;height:32px">${p.svg}</div>`).join('')}</body>`
const archivo = join(tmpdir(), 'avalancha-cursores.html')
writeFileSync(archivo, html)
await cdp('Page.enable')
await cdp('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } })
for (const [escala, suf] of [[1, ''], [2, '@2x']]) {
  await cdp('Emulation.setDeviceMetricsOverride', { width: piezas.length * 40, height: 40, deviceScaleFactor: escala, mobile: false })
  await cdp('Page.navigate', { url: 'file:///' + archivo.replace(/\\/g, '/') })
  await espera(400)
  for (const [i, p] of piezas.entries()) {
    const r = await cdp('Page.captureScreenshot', { format: 'png', clip: { x: i * 40, y: 0, width: 32, height: 32, scale: 1 } })
    writeFileSync(resolve(out, `${p.nombre}${suf}.png`), Buffer.from(r.result.data, 'base64'))
  }
}
ws.close(); edge.kill()
console.log(`${piezas.length * 2} cursores en ${out}`)
process.exit(0)
