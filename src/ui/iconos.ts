// Un ícono por sistema, dibujado con la geometría del juego (viewBox -8 -8 16 16, solo trazo): la Pila un montículo de
// arena, la Red un rombo de celdas, los Estratos losas apiladas, los Defectos una red con una dislocación, la Escarcha un
// copo de seis brazos, el Relicario una gema tallada. Los usan la barra de Cristalización y los sectores del Motor.
export const ICONOS: Record<string, string> = {
  pila: 'M-7.5 6h15M-6 6-1.5-1 0-4.5 1.5-1 6 6M-3.5 2h7',
  red: 'M0-7 7 0 0 7-7 0ZM-3.5-3.5 3.5 3.5M3.5-3.5-3.5 3.5',
  estratos: 'M-7-6.5h14l-1.5 3h-11ZM-6-1h12l-1.5 3h-9ZM-5 4.5h10l-1.5 3h-7Z',
  defectos: 'M-7-3.5h14M-7 3.5h14M-3.5-7V7M3.5-7V0M1.5 0V7', // una dislocación: la línea de la red que se corre
  escarcha: 'M0-7V7M-6-3.5 6 3.5M-6 3.5 6-3.5M0-7-1.5-5.5M0-7 1.5-5.5M0 7-1.5 5.5M0 7 1.5 5.5',
  relicario: 'M-6-2.5-3.5-6h7L6-2.5 0 7ZM-6-2.5H6M-3.5-6-1.5-2.5 0 7M3.5-6 1.5-2.5 0 7',
  // Capa 3 (conexiones de la limpieza): el Motor (iris con sus rayos), el Temple (termómetro) y la Lupa.
  motor: 'M0-7A7 7 0 1 1 0 7 7 7 0 1 1 0-7ZM0-2.5A2.5 2.5 0 1 1 0 2.5 2.5 2.5 0 1 1 0-2.5ZM0-7V-2.5M6.1 3.5 2.2 1.2M-6.1 3.5-2.2 1.2',
  temple: 'M-1.6-6a1.6 1.6 0 0 1 3.2 0V1.6A3 3 0 1 1-1.6 1.6ZM0-2V3.5M1.6-4.5H3.5M1.6-2H3',
  lupa: 'M-1.5-1.5m-4.5 0a4.5 4.5 0 1 0 9 0 4.5 4.5 0 1 0-9 0M1.8 1.8 7 7',
}
/** El quinto cuadro de los nodos de la Red (viewBox -6 -7 12 14): la llama del fuego y, en las bifurcaciones, el cristal del hielo. */
export const LLAMA = 'M0-6C1.2-3.6 4.6-1.6 4.6 1.8 4.6 4.4 2.6 6 0 6-2.6 6-4.6 4.4-4.6 1.8-4.6-0.6-2.6-1.6-1.6-3.4-1-1.6-0.2-1.4 0-2.2 0.2-3.4-0.4-4.6 0-6Z'
export const CRISTAL = 'M0-6L4.4-2.8 4.4 2.8 0 6-4.4 2.8-4.4-2.8Z'
/** Los de la fila de arriba (viewBox 0 0 18 18, solo trazo, puntas rectas): el encuadre de la foto sobre un grano, la copa
 * tallada, el histograma de avalanchas, los deslizadores del juego y la pregunta en el octógono de la pila. */
export const MENU = {
  foto: 'M1.75 6V2.75H5M13 2.75h3.25V6M16.25 12v3.25H13M5 15.25H1.75V12M9 5.5 12.5 9 9 12.5 5.5 9Z',
  logros: 'M4.75 2.75h8.5V6.5L9 10.25 4.75 6.5ZM9 10.25v5M5.25 15.25h7.5M4.75 4H1.75v2.25L5.5 7.2M13.25 4h3v2.25L12.5 7.2',
  estadisticas: 'M1.75 15.25V11.5H5.4v-4H9V10h3.6V2.75h3.65v12.5Z',
  ajustes: 'M1.75 5.25H9.5M13.5 5.25h2.75M1.75 12.75H4.5M8.5 12.75h7.75M9.5 3.25h4v4h-4ZM4.5 10.75h4v4h-4Z',
  ayuda: 'M5.75 1.25h6.5l4.5 4.5v6.5l-4.5 4.5h-6.5l-4.5-4.5v-6.5ZM6.6 7V4.9h4.8V8.4H9v2.1M9 12.2v1.6',
}
