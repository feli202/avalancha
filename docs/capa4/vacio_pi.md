## El Vacío y π

> **Nombres (Feli, 2026-12-28):** "Vacío" es la capa. Esta mecánica se llama **Cuadratura** (en inglés, Quadrature) en todos los textos del juego; en el código y en estos docs sigue como `vacio`.

**El Vacío es una pantalla aparte donde casi todo se apaga y queda una pila diminuta; ahí se mide π con la pila, y cada dígito correcto da una geometría nueva.** Se abre con el Sodio, cerca de la vuelta 5.

### Cómo se juega

- **Entrás y salís cuando querés**, como la Dilatación de Antimatter Dimensions. Al entrar, la vuelta actual queda en pausa.
- **Adentro:** fondo negro absoluto, sin menús de las otras capas. Solo una pila chica (radio limitado) con producción muy nerfeada (exponente × 0,5) y tres mejoras propias que se compran con la energía de adentro (hasta 5 niveles cada una): **Más granos** (×2 cada nivel a lo que entra), **Más seguido** (+0,2 al reloj) y **Más lugar** (+0,06 al exponente). Con el Argón se compran solas; entrar y salir sigue siendo a mano.
- **La medición:** el juego mide el área y el radio de la pila estable y calcula su estimación de π (área / radio²). Se ve en grande, dígito por dígito, con los correctos encendidos.
- **Al salir ganás Radianes** según la mejor energía que lograste adentro. Los Radianes compran dos mejoras del Vacío, **Fuerza** (exponente +0,04) y **Redondeo** (+0,15 decimales), y dan un bonus chico afuera, a la Temperatura del Núcleo y a la fusión. El bonus depende de los Radianes ganados en total: gastarlos no lo baja.
- **El círculo virtuoso:** una pila en cruz nunca es redonda, así que su π da pocos dígitos. Cada geometría la redondea más y da más dígitos. Los dígitos dan geometrías y las geometrías dan dígitos.

### Las geometrías (lineales, cada una mejor que la anterior)

| Dígito logrado | Geometría | Regla | Cómo se ve |
| --- | --- | --- | --- |
| (inicio) | Cruz | Derrumba con 4 | Simetría de 4 |
| 3,1 | Espiral | Derrumba con 5: 4 rectos + 1 en diagonal que rota | La pila gira |
| 3,14 | Hexagonal | Derrumba con 6 | Copo de nieve |
| 3,141 | Diagonal | Derrumba con 8 | Simetría de 8 |
| 3,1415 | Radial | Grilla en anillos, intercalados como ladrillos; derrumba con las vecinas que tenga (5 a 7) | Casi un círculo |
| 3,14159 y más | — | Cada dígito más da un multiplicador permanente | — |

- Cada geometría cambia la pila **en todas las capas**, no solo en el Vacío: la estética de toda la partida evoluciona.
- **El umbral es igual a la cantidad de granos que reparte** (si repartiera más de lo que saca, la pila nunca para). Lo que hace mejor a cada escalón es que mueve más granos por derrumbe y arma avalanchas más grandes.
- **El multiplicador de cada geometría es de diseño, creciente:** Cruz ×1 (base), Espiral ×1,5, Hexagonal ×2,2, Diagonal ×3,4, Radial ×5, y ×1,1 más por cada dígito extra. Multiplica la **Temperatura del Núcleo** y, elevado a 0,7, la **velocidad de fusión**.
- **Por qué no se usa el número medido:** en la pila real (`node balance/geometrias_capa4.mjs`, 20.000 granos), más vecinos dan menos derrumbes por grano. No es un error de la simulación: cada derrumbe aleja los granos del centro, y con más vecinos cada uno los aleja más, así que hacen falta menos.

| | Cruz | Espiral | Hexagonal | Diagonal | Radial |
| --- | --- | --- | --- | --- | --- |
| Derrumbes por grano | 685 | 372 | 301 | 111 | 240 |
| Granos que mueve cada derrumbe | 4 | 5 | 6 | 8 | ~6 |
| Área / radio² | 3,04 | 2,97 | 3,06 | 2,98 | 2,86 |
- La estimación de π que se muestra sale de un modelo de la forma de la pila (barato de calcular); la pila que se ve es la simulación real. Tiene que ser así: el área / radio² real se queda entre 2,86 y 3,06 en todas las geometrías y nunca daría los dígitos.
- **Cuántos dígitos tenés:** la redondez de la geometría (0 · 0,2 · 0,4 · 0,6 · 0,8) + las mejoras de Redondeo (0,15 cada una) + la energía de adentro (1 dígito cada 10 órdenes de magnitud). De a un dígito por visita.

### Que no se pueda romper (adentro no se reinicia nada)

- **Los Radianes pagan solo récords:** se guarda la mejor energía histórica lograda adentro, y al salir ganás solo la diferencia entre los Radianes de tu nuevo récord y los que ya cobraste. Entrar y salir mil veces sin mejorar da 0. Es el mismo criterio que los Taquiones de la Dilatación.
- **Lo de adentro se queda adentro:** las tres mejoras compradas con la energía del Vacío se reinician al salir; nada de lo que pasa adentro produce Cristales, Brasas ni Masa solar afuera.
- **La vuelta de afuera queda congelada** mientras estás adentro (no produce, no cuenta tiempo de vuelta), así no se puede producir en los dos lados a la vez.
- **Sin progreso offline adentro:** si cerrás el juego dentro del Vacío, al volver estás afuera.
- **El pico del tiempo guardado tiene techo:** cuánto se puede almacenar lo marcan las mejoras de espacio-tiempo, y lo que gana en Radianes pasa por la misma regla de récords.
- **El simulador lo prueba:** un bot “tramposo” que entra y sale en bucle y otro que solo junta tiempo y lo suelta no pueden superar al bot normal por más del 10 % (hoy los dos tardan más que él), y uno que nunca entra tiene que tardar al menos ×1,4. Números en [ritmo.md](ritmo.md).

### En el juego (prompt 8, detrás de la beta)

- **Lógica:** `src/capas/capa4/vacio.ts` (entrar, avanzar, medir, salir, Radianes, geometría). `src/core/tick.ts` congela lo de afuera; salir por ausencia, en `tick.ts` y en `src/guardado/lectores/vacio.ts`. El tiempo total de juego tampoco corre adentro.
- **La pila en las cinco grillas:** `src/capas/capa1/render/grillas.ts` (vecinas y dónde cae cada celda) y `geometriaGl.ts` (lo mismo en el shader); todas guardan sus celdas en la misma grilla de 513 × 513. Las pilas grandes ya resueltas están en `src/assets/pilas_*.bin` y las genera `scripts/snapshots.mjs`. Las miniaturas de logros y reliquias siguen en Cruz.
- **`geoPila()`** (`src/ui/juego.svelte.ts`) dice qué geometría dibujar. Es un derivado a propósito: leída directo del estado, cada tick rehacía la pila entera de la pantalla.
- **Tests:** `tests/capa4_vacio.test.ts` (cada regla de arriba y los dos bots tramposos), `tests/capa4_sim.test.ts` (mismos números que el simulador), `tests/grillas.test.ts` (las cinco grillas).
- **Capturas y cuadros:** `scripts/capturas-vacio.mjs` y `scripts/medir-geometrias.mjs`.
