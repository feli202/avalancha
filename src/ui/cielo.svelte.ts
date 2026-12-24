// Dentro de la Capa 4 las pantallas de las Capas 1 a 3 cambian de piel (docs/capa4/arte.md). Un solo lugar decide si está puesta y a
// qué temperatura: la clase `cielo` y las variables de la raíz salen de acá; las escenas leen enCielo() y tPiel().
import { hayNebulosa, tNucleo } from '../core'
import { txt } from '../strings'
import { arenaDeLuz, piel, pasoT } from '../capas/capa4/render/piel'
import { cuerpoNegro, type RGB } from '../capas/capa4/render/color'
import { papel } from '../capas/capa4/render/tokens'
import { COLORES_DALTONISMO, PALETAS } from '../render/paletas'
import { elegido } from './logros'
import { ajustes } from './ajustes.svelte'
import { juego } from './juego.svelte'

const puesta = $derived(juego.s.estrella.encendida)
const T = $derived(puesta ? pasoT(tNucleo(juego.s)) : 0)
export const enCielo = () => puesta
/** La temperatura de la piel, en pasos (piel.ts, pasoT). */
export const tPiel = () => T

/** El color de la estrella y el del papel, para lo que se dibuja en un canvas; nada fuera de la Capa 4. */
const tintas = $derived<[RGB, RGB] | []>(puesta ? [cuerpoNegro(T), papel(T)] : [])
export const tintasCielo = () => tintas

/** El nombre de una pantalla (motor, red, escarcha) con la piel puesta. La Escarcha es la Nebulosa recién con el Boro. */
const conPiel = (k: string) => puesta && (k !== 'escarcha' || hayNebulosa(juego.s))
export const nombrePiel = (k: string, normal: string) => (conPiel(k) ? txt.vacio.piel[k] ?? normal : normal)
export const lugarPiel = (k: string, normal: string) => (conPiel(k) ? txt.vacio.pielLugar[k] ?? normal : normal)

const paletaId = $derived(elegido('paleta', Object.keys(PALETAS), ajustes.paleta, juego.logros))
const paleta = $derived(ajustes.daltonismo ? COLORES_DALTONISMO : puesta && paletaId === 'arena' ? arenaDeLuz(T) : PALETAS[paletaId])
/** Los colores de la arena por altura. En la Capa 4 los de inicio son los de la estrella; si se eligió otra paleta, queda esa. */
export const paletaArena = () => paleta

$effect.root(() => {
  $effect(() => {
    if (!puesta) return
    const raiz = document.documentElement, v = piel(T, ajustes.daltonismo)
    raiz.classList.add('cielo')
    for (const k in v) raiz.style.setProperty(k, v[k])
    return () => { raiz.classList.remove('cielo'); for (const k in v) raiz.style.removeProperty(k) }
  })
})
