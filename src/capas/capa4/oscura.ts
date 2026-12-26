// Capa 4 (beta): la Materia oscura (docs/capa4/endgame.md), igual que juntar_oscura de balance/sim_capa4.py, y la curva de rotación con la que se
// la busca. Está en nubes, de a una: el Telescopio junta la que tiene adelante, y vaciada, la siguiente está en otro lado.
import { hayOscura, lugarOscuro, aciertoOscuro, materiaOscura } from '../../core/universo'
import { estelarX } from '../../core/elementos'
import { nivelEspacio } from '../../core/espacio'
import type { State } from '../../core/state'
import { autoActivo } from '../capa1/compress'
import { CFG4, type MejoraEspacio } from './config'

const O = CFG4.oscura, C = O.curva, { radio_min, radio_max } = CFG4.planetas
export const MEJORAS_OSCURA: MejoraEspacio[] = ['oscura', 'seguimiento']
export const MEJORAS_EXPANSION: MejoraEspacio[] = ['hubble']

const conOscura = (s: State, o: Partial<State['estrella']['oscura']>): State => ({ ...s, estrella: { ...s.estrella, oscura: { ...s.estrella.oscura, ...o } } })
/** Apuntar es gratis y se puede cambiar cuando se quiera. `leida`: ya elegiste adónde mirar desde que apareció esta nube. */
export const apuntar = (s: State, mira: number): State =>
  hayOscura(s) && Number.isFinite(mira) ? conOscura(s, { mira: Math.min(radio_max, Math.max(radio_min, mira)), leida: true }) : s

/** dt segundos del Telescopio; ningún Colapso lo reinicia y adentro del Vacío no corre (tick.ts). */
export function avanzarOscura(s: State, dt: number): State {
  if (!hayOscura(s)) return s
  const o = { ...s.estrella.oscura }, sola = autoActivo(s, 'seguimiento'), x = 1 + O.detector_x * nivelEspacio(s, 'oscura')
  const lente = estelarX(s, 'cristalografia2', 1) // Lente gravitacional
  while (dt > 0) {
    if (sola) { o.mira = lugarOscuro(o.n); o.leida = true }
    const ritmo = (lente * aciertoOscuro(o.n, o.mira)) / (60 * O.nube_min), usa = ritmo * dt > 1e-12 ? Math.min(dt, o.queda / ritmo) : dt
    o.junta += x * ritmo * usa
    o.queda -= ritmo * usa
    dt -= usa
    if (o.queda < 1e-9) { o.n++; o.queda = 1; o.leida = false }
  }
  return conOscura(s, o)
}

// ---------- lo que se ve ----------
/** km/s de una órbita circular a 1 UA de una masa solar. */
const KMS = 29.78
/** La velocidad que daría solo la estrella (Kepler), a `r` UA. */
export const velocidadKepler = (r: number) => KMS / Math.sqrt(r)
/** La de verdad: la misma, con la masa que hay adentro de la órbita. El halo la levanta de a poco; la nube, de golpe, a partir de su radio. */
export function velocidadReal(s: State, r: number) {
  const { n, queda } = s.estrella.oscura, halo = C.halo * materiaOscura(s), donde = lugarOscuro(n)
  return velocidadKepler(r) * Math.sqrt(1 + halo * r + (C.nube * (1 + halo * donde) * queda) / (1 + Math.exp((donde - r) / C.borde)))
}
/** Lo que miden los detectores: más niveles, más puntos y con menos error. Con cada nube, un juego nuevo. */
export function mediciones(s: State) {
  const nivel = nivelEspacio(s, 'oscura'), N = C.puntos + C.punto_x * nivel, error = C.ruido * C.ruido_x ** nivel, { n } = s.estrella.oscura
  const u = (k: number, paso: number) => (0.5 + (n * 97 + k + 1) * paso) % 1 // sin azar, como las gigantes
  return Array.from({ length: N }, (_, k) => {
    const r = radio_min + ((radio_max - radio_min) * (k + 0.2 + 0.6 * u(k, 0.7548776662466927))) / N, v = velocidadReal(s, r)
    return { r, v: v * (1 + error * 1.6 * (u(k, 0.5698402909980532) + u(k, 0.8191725133961645) - 1)), error: v * error }
  })
}
