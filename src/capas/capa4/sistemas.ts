/** Sistemas de la Capa 4 que el juego ya hace; lo que da algo en los otros se muestra como "próximamente". */
const SISTEMAS_HECHOS = ['nucleo', 'nebulosa', 'estelar', 'telescopio', 'planetas', 'vacio', 'pozo', 'luz', 'tiempo', 'criticalidad', 'antiarena', 'oscura', 'expansion', 'supernova']
export const sistemaHecho = (sistema?: string) => !sistema || SISTEMAS_HECHOS.includes(sistema)
