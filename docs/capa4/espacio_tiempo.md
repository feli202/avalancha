### Espacio-tiempo (mitad de la capa)

Tres piezas, cada una abierta por un elemento. Funcionan como el agujero negro de Antimatter Dimensions: **al principio actúan de a ratos, y con las mejoras cada vez duran más, juntan más y recargan más rápido, hasta que maxeadas están activas todo el tiempo.**

- **Pozo gravitatorio (Flúor):** el centro de la pila se hunde y ahí el tiempo corre más lento. Funciona en **pulsos**: se activa, dura un rato y se recarga (punto de partida: activo 10 s cada 5 min). Mientras está activo, el Núcleo se calienta y fusiona más rápido (×1,4 cada uno, y sube con las mejoras de fuerza) y se junta tiempo guardado.
  - Mejoras: más duración del pulso, menos recarga, más fuerza. Con todas al máximo, la duración alcanza a la recarga y **el Pozo queda activo siempre**.
  - Se ve: el centro se curva como una tela que se hunde; una barra circular alrededor marca el pulso y la recarga.
- **Velocidad de la luz (Fósforo):** las avalanchas viajan por la grilla a una velocidad *c*, y una avalancha enorme se ve propagarse. Mejorar *c* sube la Temperatura del Núcleo (×1,12 por nivel).
- **Tiempo guardado (Cloro):** el tiempo que junta el Pozo se acumula hasta un techo. Adentro del Vacío se suelta: el pico de energía es proporcional a lo guardado (3.600 s guardados valen 1 dígito), con tope de 1 dígito por suelta. El techo arranca en 600 s y llega a 3.600 s con las 5 mejoras: con 600 s = 1 dígito, subir el techo no servía para nada. Soltar más tiempo da un pico más grande, pero nunca más de un dígito de golpe.
  - Mejoras: techo más alto. Más tiempo juntado por pulso sale de que el pulso dure más; la suelta más larga no se hizo (es un pico, no dura).
  - **Balance dentro de π:** el tiempo guardado acelera la pila del Vacío, pero los Radianes siguen pagando solo récords, y el techo crece más lento que la dificultad de los dígitos. El simulador verifica que soltar el tiempo nunca dé más de un dígito de golpe.
  - **Decisión:** soltarlo ahora o esperar al techo para un pico más grande (o a la próxima avalancha gigante).
- **Automático:** el Argón automatiza el Vacío; una mejora tardía suelta el tiempo sola en el mejor momento.

### En el juego (prompt 9, detrás de la beta)

- **Mejoras, con Masa solar** (`mejoras` de `config_capa4.json`): Duración y Recarga (5 niveles cada una, desde 25), Fuerza (20, desde 40), Velocidad c (20, desde 500), Techo (5, desde 2.500) y Soltar solo (una vez, 100.000). Duración 5 + Recarga 4 ya deja el Pozo activo siempre: desde ahí esas dos no se venden más.
- **De a ratos a siempre:** 10 s cada 5:00 min → 26 s cada 3:09 min (2 + 2) → 1:06 min cada 3:08 min (4 + 3) → siempre.
- **La suelta es un pico aparte** (`vacio.pico`, en órdenes de Energía; el tope es un decimal). Cuenta para π, para los Radianes y para tu mejor visita, pero **no se gasta en las mejoras de adentro**. Se suelta todo junto y adentro el Pozo queda en pausa, así que hay **una suelta por visita**.
- **Soltar solo** suelta cuando el pico completa un decimal que la pila sola todavía no mide, o, con el techo lleno, apenas supera tu mejor visita.
- **Fuera de línea** el Pozo late y junta tiempo con las reglas de siempre (2 h al ×0,1). La cuenta es exacta: un paso largo da lo mismo que muchos cortos.
- **Colapsar no reinicia nada de esto.**
- **Se ve:** pantalla propia (la tela que se hunde con cada pulso y el ciclo como un reloj: el tramo encendido crece hasta cerrarse). En la Arena, un aro por afuera del de Compresión se vacía con el pulso y se llena con la recarga, y el centro se hunde. Con el Fósforo, los derrumbes salen del centro en una onda cada 1,6 s que viaja a 80 celdas/s y se acelera con la Velocidad c; una celda no destella más de una vez por onda. Con "Reducir destellos" no hay onda.
- **Lógica:** `src/core/espacio.ts` (pulso, luz, techo, pico) y `src/capas/capa4/espacio.ts` (compras y avance); la suelta, en `src/capas/capa4/vacio.ts`. Pantalla: `pantallas/Espacio.svelte`. Arena: `src/capas/capa1/render/lienzo.ts` (`u_pozo`) y `pilaVisual.ts` (`derrumbar`).
- **Tests:** `tests/capa4_espacio.test.ts` (nunca más de un decimal por suelta, Radianes solo por récord, siempre activo al máximo, techo, tramposo, guardado viejo y editado) y `tests/capa4_sim.test.ts` (mismos números que el simulador). Capturas: `scripts/capturas-espacio.mjs`.
