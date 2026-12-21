# Automatización (de todo el juego)

UI: `src/ui/Automatizacion.svelte`. Núcleo: autocompradores dentro de `tick` (`src/core/tick.ts`, `autocomprar`), regla única `autoDisponible`. Config1: `config_capa1.json → autocompradores`, `automatizacion` (`intervalo_s` = 1); `config_capa2.json → infinito_auto`. Test: `tests/automatizacion.test.ts`.

## Qué se desbloquea

- Capa 1: autocompradores de Caudal (C2), Ámbar y Coral (C3), Jade y Violeta (C4), Compresión automática (C6).
- Memoria (Red): nv1 todo eso desde el inicio de cada Infinito; nv2 Cascada automática; nv3 Mutaciones automáticas; nv4 Infinito automático ([cristales.md](cristales.md)).
- Capa 3, solo con la marca de beta: se abren con los hitos de Fundición ([../capa3/pulido/hitos_autocompradores.md](../capa3/pulido/hitos_autocompradores.md), `core/hitos.ts`, `pulido.hitos` de `config_capa3.json`). Hito 1: la Red (`red`, `comprarRedSolo` en `red.ts`: sube a nv4 lo más barato primero con `prioridad_bot`, como `do_shop`) y el Infinito automático sin Memoria nv4. Hito 2: Permeabilidad y Presión de los estratos (`estratos_perm`, `estratos_pres`). Hito 3: mejoras de la Escarcha (`escarcha_mejoras`, con la Escarcha abierta; antes solo con Deshielo automático, que lo sigue dando). Hito 4: Fundición automática (antes con Memoria eterna, que la sigue dando). `AUTOS_BETA` = Red y Estratos: un interruptor cada uno, arrancan apagados. En cada paso de los autocompradores suben el estrato abierto más barato mientras cueste a lo sumo Cristales / 10^`autocompradores_umbral_log10` (deja Cristales para la Red), `mejorarEstratosSolo` en `estratos.ts`. Sin la marca no se ven y "Encender todo" no los toca (`encenderTodo(s, si, beta)`). Las partidas de antes reciben los interruptores apagados al cargar (`completar`) y, como los hitos salen de `fuego.fundiciones`, ya tienen los hitos que les tocan. El simulador no cambia: su bot compra todo siempre. Tests: `tests/auto_estratos.test.ts`, `tests/hitos_fundicion.test.ts`.

Una sola regla (`autoDisponible`) decide si un autocomprador existe para la economía, la tienda y el panel. Con los valores por defecto el núcleo hace lo mismo que sin panel.

## Panel

- Ítem neutro en la barra de capas (abajo, separado por una línea), no es una capa.
- "Encender todo" / "Apagar todo" (de todas las pestañas).
- **Pestañas por capa** (2026-11-30), las de Logros (`PestanasCapa`): Arena, Cristalización y, solo con la marca de beta, Fuego. Una capa no alcanzada se ve gris con su requisito. La elegida se recuerda en los ajustes (`pestanaAutomat`, como `pestanaLogros`); los interruptores siguen en `s.auto` / `s.automat` (sin migración). Qué va en cada una: `GRUPOS_AUTO` en `src/ui/automatCapas.ts`, test `tests/automat_capas.test.ts`.
  - **Arena**: grupo Arena (Caudal, cuatro colores, Cascada, Mutaciones; cada una con intervalo mínimo 1 s, cantidad ×1 / ×10 / Máx e interruptor) y grupo Compresión (al llegar al umbral / esperar X s más).
  - **Cristalización**: Infinito automático (apenas llega; con Romper: al llegar a X Cristales o Multiplicar ×N), Escarcha (Romper la Escarcha, o Deshielo automático con la Escarcha eterna) y Reliquias (la regla, [relicario.md](relicario.md), visible con el Infinito automático).
  - **Fuego**: Fundición automática, Red y Estratos (Permeabilidad y Presión). Red y Estratos, solo interruptor; cerrados con "Fundí N veces" hasta su hito.
- Dos columnas del mismo ancho, cada una scrollea sola; interruptores siempre en el borde derecho de su tarjeta.
- Se ven los que el jugador tiene y, en cada pestaña, el siguiente como silueta con lo que lo desbloquea.
- Celular: los grupos de la pestaña uno debajo del otro, en una sola caja que scrollea; controles de 44 px.
- Lo automático no destella ni suena; el fundido al cambiar de pestaña se apaga con Reducir destellos o el ahorro de batería.
