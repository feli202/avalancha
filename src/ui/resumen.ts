// v1.0, bloque 6: el resumen de la partida al terminar la Capa 2, como imagen para compartir (1080×1350).
// Capa 3, fase 10: el de la Ignición, con la pila en plasma. Capa 4: el de la Supernova, con la estrella como fue en su récord.
import { DEFECTOS, ELEMENTOS, PI_TEXTO, escalon, tNucleoRecord, type State } from '../core'
import { sacarFoto } from '../capas/capa1/render/marcos'
import { fotoEstrella } from '../capas/capa4/render/estrella'
import { MARCOS } from '../render/paletas'
import { SITIO } from '../comunidad'
import { txt } from '../strings'
import { ajustes } from './ajustes.svelte'
import { formato } from './formato'
import { camara, geoPila, juego, ultimaFoto } from './juego.svelte'
import { RADIO_MIN, desdeFoto } from '../render/instantanea'
import { elegido } from './logros'

/** Las filas del resumen: [rótulo, valor]. Capa 3: la Temperatura nunca baja, así que la de ahora es la máxima. */
export function filasResumen(s: State, record: number, capa: 1 | 2 | 3 = 1): [string, string][] {
  const r = txt.resumen, e = s.estrella
  if (capa === 3) return [
    [r.tiempo, txt.duracion(s.tiempoTotal)],
    [r.capa4.colapsos, formato(e.colapsos)],
    [r.capa4.elementos, `${e.elementos} / ${ELEMENTOS.length}`],
    [r.capa4.temperatura, txt.fuego.kelvin(tNucleoRecord(s))],
    [r.capa4.pi, e.vacio.cifras ? PI_TEXTO.slice(0, e.vacio.cifras + 2).replace('.', txt.decimal) : '3'],
    [r.avalancha, `${formato(record)} ${txt.estadisticas.derrumbes}`],
  ]
  if (capa === 2) return [
    [r.tiempo, txt.duracion(s.tiempoTotal)],
    [r.capa3.fundiciones, formato(s.fuego.fundiciones)],
    [r.capa3.temperatura, txt.fuego.kelvin(s.fuego.tMax)],
    [r.capa3.vidrio, formato(s.fuego.vidrio)],
  ]
  const mejor = s.relicario.piezas.reduce((m, p) => (p.nivel > m.nivel ? p : m), { nivel: -1, tipo: '' })
  const reliquia = mejor.nivel < 0 ? '—'
    : txt.cristal.relicario.pieza(txt.cristal.relicario.tipos[mejor.tipo][0], txt.cristal.relicario.grado(txt.colores[escalon(mejor.nivel).color], escalon(mejor.nivel).vuelta))
  return [
    [r.tiempo, txt.duracion(s.tiempoTotal)],
    [r.infinitos, formato(s.infinitos)],
    [r.defectos, `${s.defectos.completos.length} / ${DEFECTOS.length}`],
    [r.avalancha, `${formato(record)} ${txt.estadisticas.derrumbes}`],
    [r.reliquia, reliquia],
  ]
}

const cargarImagen = (src: string) => new Promise<HTMLImageElement>((ok, mal) => { const i = new Image(); i.onload = () => ok(i); i.onerror = mal; i.src = src })

/** La pila en plasma: blanco caliente arriba, violeta eléctrico en lo más alto (mismo orden de brillo que las paletas). */
const PLASMA = [0xffe6a8, 0xffffff, 0x9cc8ff, 0x5a2ca0]

/** La foto de la pila con su marco, para las Capas 2 y 3. */
async function fotoPila(capa: 1 | 2, ultimaSiVacia: boolean, fuente: string) {
  const t = camara.foto?.()
  if (!t) return null
  // Capa 3: la Ignición llega casi siempre al fundir, con la pila vacía; entonces va la última pila buena (32×32, como las reliquias).
  const vieja = ultimaSiVacia && t.radio < RADIO_MIN ? ultimaFoto() : ''
  const toma = { ...t, ...(capa === 2 && { colores: PLASMA }), ...(vieja && desdeFoto(vieja)) }
  const foto = await sacarFoto(toma, elegido('marco', MARCOS, ajustes.marco, juego.logros), '', `${import.meta.env.BASE_URL}logo.svg`, fuente)
  return foto && createImageBitmap(foto)
}

/** La imagen del resumen, o null si no se puede sacar la foto de la pila (sin WebGL). */
/** `ultimaSiVacia`: con la pila casi vacía va la última buena (la Ignición; y en la beta, la primera Fundición, que llega justo
 * después de un Infinito). */
export async function imagenResumen(capa: 1 | 2 | 3 = 1, ultimaSiVacia = capa === 2): Promise<Blob | null> {
  const filas = filasResumen(juego.s, juego.record, capa) // antes de esperar: la Fundición reinicia el estado mientras tanto
  const fuente = getComputedStyle(document.body).fontFamily
  const pila = capa === 3 ? await fotoEstrella(tNucleoRecord(juego.s), geoPila(), 800) : await fotoPila(capa, ultimaSiVacia, fuente)
  if (!pila) return null
  const W = 1080, H = 1350
  const c = document.createElement('canvas')
  c.width = W; c.height = H
  const g = c.getContext('2d')!
  g.fillStyle = capa === 3 ? '#000' : '#07080f'
  g.fillRect(0, 0, W, H)
  // Brasa desde abajo: lo que viene en la Capa 3. Después de la Ignición, la luz blanca y violeta del plasma detrás de la pila.
  const brasa = capa === 2 ? g.createRadialGradient(W / 2, 550, 0, W / 2, 550, 700) : g.createRadialGradient(W / 2, H + 200, 0, W / 2, H + 200, 900)
  if (capa === 2) { brasa.addColorStop(0, 'rgba(255,246,222,0.3)'); brasa.addColorStop(0.5, 'rgba(156,140,255,0.14)'); brasa.addColorStop(1, 'rgba(90,44,160,0)') }
  else { brasa.addColorStop(0, 'rgba(255,122,46,0.28)'); brasa.addColorStop(1, 'rgba(255,122,46,0)') }
  if (capa < 3) { g.fillStyle = brasa; g.fillRect(0, 0, W, H) } // la estrella ya trae su luz
  g.drawImage(pila, 140, 150, 800, 800)
  g.textAlign = 'center'
  g.textBaseline = 'alphabetic'
  const logo = await cargarImagen(`${import.meta.env.BASE_URL}logo.svg`).catch(() => null)
  g.font = `600 84px ${fuente}`
  const ancho = g.measureText(txt.titulo).width
  if (logo) try { g.drawImage(logo, W / 2 - ancho / 2 - 86, 52, 64, 64) } catch { /* SVG sin tamaño (Firefox) */ }
  g.fillStyle = '#e8e9f3'
  g.fillText(txt.titulo, W / 2 + (logo ? 38 : 0), 112)
  g.font = `500 30px ${fuente}`
  g.fillStyle = capa === 3 ? '#fff1e6' : capa === 2 ? '#ffe6a8' : '#9fe3f5'
  g.fillText((capa === 3 ? txt.resumen.capa4 : capa === 2 ? txt.resumen.capa3 : txt.resumen).subtitulo, W / 2, 150)
  // Las filas, en dos columnas: rótulo a la izquierda, valor a la derecha.
  filas.forEach(([rot, val], i) => {
    const y = 1000 + i * 52
    g.textAlign = 'left'; g.font = `500 30px ${fuente}`; g.fillStyle = '#9a9db0'
    g.fillText(rot, 150, y)
    g.textAlign = 'right'; g.font = `600 32px ${fuente}`; g.fillStyle = '#e8e9f3'
    g.fillText(val, W - 150, y)
  })
  g.textAlign = 'center'; g.font = `500 28px ${fuente}`; g.fillStyle = '#ffb547'
  g.fillText(SITIO.replace(/^https:\/\//, '').replace(/\/$/, ''), W / 2, H - 40)
  return new Promise((ok) => c.toBlob(ok, 'image/png'))
}
