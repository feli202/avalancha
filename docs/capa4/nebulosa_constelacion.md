### Nebulosa (antes, la Escarcha) y el Vidrio

- Se abre con el Boro. Es una nube de polvo alrededor de la estrella que crece con el tiempo y da **Polvo**.
- **El Polvo forma planetas:** acelera la subida de nivel de los planetas, como pasa en la realidad.
- Sigue la lógica de fuego y hielo: al enfriar, la Nebulosa recibe el calor descargado y crece más rápido.
- **El Vidrio sigue siendo clave:** las mejoras de la Escarcha evolucionan en mejoras de la Nebulosa y se pagan con **Vidrio** (Condensación: más Polvo; Brillo estelar: la Nebulosa calienta el Núcleo; Acreción: los planetas alimentan más a la estrella): el Horno-Núcleo lo sigue produciendo. Con el Aluminio el Vidrio pasa a ser permanente, y con el Silicio se abre el **Telescopio**, piezas de Óptica nuevas (también con Vidrio) que ven más lejos en la Nebulosa y después sirven de detectores para la Materia oscura.

### Constelación (antes, la Red)

- Los nodos pasan a ser estrellas unidas por líneas finas, sobre fondo negro. **Todos sus niveles normales salen potenciados** por la Gravedad.
- **Nivel estelar (Carbono):** después del nivel de fuego, cada nodo gana un nivel más, el estelar, que no solo lo hace más fuerte: **cambia cómo se juega**. En el panel aparece un sexto cuadradito con forma de estrella. Ejemplos (falta diseñar los otros 18). **Cada nivel estelar suma además ×1,035 a la Temperatura del Núcleo**, y los 25 están repartidos entre las 5 y las 18 h: son los que evitan los huecos sin nada nuevo. Costos en `balance/config_capa4.json`:

| Nodo | Nivel estelar | Qué cambia |
| --- | --- | --- |
| Ruptura | Horizonte de sucesos | Los Infinitos se vuelven continuos: los Cristales entran por segundo, sin hacer Infinito |
| Estratos | Capas estelares | Los 8 estratos pasan a ser las capas de la estrella y alimentan directo al Núcleo |
| Cascada+ | Lluvia de meteoros | Las avalanchas empiezan en varios puntos a la vez |
| Mutación+ | Evolución estelar | Las Mutaciones cambian el tipo de estrella (enana, gigante, supergigante), cada una con su efecto |
| Engarces | Sistema planetario | Un quinto planeta a elección |
| Defectos | Anomalías | Los Defectos se pueden jugar dentro del Vacío, con recompensas en Radianes |
| Memoria | Memoria cósmica | Los Colapsos conservan parte del progreso de la vuelta anterior (se suma a Rebobinar, 5 %; ver [endgame.md](endgame.md)) |

- Con el Nitrógeno, la Constelación conserva sus niveles 1–4 entre Colapsos.

### Cómo está hecho (prompt 6, beta)

- **Nivel estelar** (`src/capas/capa4/estelar.ts`): pide el Carbono, el fuego del nodo y Masa solar; queda para siempre. **Funcionan los 25** (los 18 últimos, abajo). Anomalías son solo Radianes ×1,5: los Defectos no se juegan adentro del Vacío.
- **Evolución estelar:** enana (el Núcleo fusiona ×1,58), gigante (las avalanchas calientan ×2), supergigante (cada Colapso da ×1,58 Masa solar, la de inicio). Se elige en la ficha de Mutación+ y vale desde el próximo Colapso.
- **Lluvia de meteoros** suma calor a las avalanchas; que empiecen en varios puntos a la vez no se dibuja todavía.
- **Nebulosa** (`nebulosa.ts`): crece por horas, también fuera de línea, y ningún Colapso la reinicia. Enfriar la acelera ×2. Calienta el Núcleo; el Polvo acelera a los planetas y Acreción sube lo que le dan a la fusión y a la Temperatura (prompt 7).
- **Telescopio** (Silicio): Espejo, más Polvo (+0,25 por nivel), y Placa fotográfica, la Nebulosa crece más rápido (+0,2 por nivel). Se pagan con Vidrio.
- **Horizonte de sucesos** no corre fuera de línea, igual que el hito de 3.000 K.
- Tests: `tests/capa4_sistemas.test.ts` y, contra el simulador, `tests/capa4_sim.test.ts`.

### Los otros 18 (2026-12-25, beta; efectos aprobados por Feli)

Cada uno suma además el ×1,035 de Temperatura del Núcleo de siempre. En orden de costo original. Los valores están en `estelar.nodos` de `balance/config_capa4.json`; ritmo en [ritmo.md](ritmo.md). **Se juega** = le da al jugador algo nuevo que decidir; los demás conectan dos sistemas y trabajan solos.

| Nodo | Nivel estelar | Qué hace | Se juega |
| --- | --- | --- | --- |
| Sedimentación | Disco de acreción | Cada Compresión hace crecer la Nebulosa 0,1 s más | |
| Eco | Eco de luz | Fusión ×1,26 hasta que la vuelta pase la Temperatura máxima del Núcleo de la anterior | |
| Compactación | Materia degenerada | La Densidad calienta el Núcleo: Temperatura × Densidad^0,02 | |
| Frío | Nube molecular | Enfriando, la Nebulosa suma otra hora de crecimiento por hora | Sí: enfriar más seguido |
| Inercia | Órbita estable | Un planeta que no se mueve sube cada vez más rápido: hasta ×1,5 en 1 h. Moverlo lo vuelve a ×1 | Sí: mover o dejar |
| Presión | Equilibrio | Calentando, Temperatura del Núcleo ×1,10; enfriando, fusión ×1,26 | Sí: elegir el modo según qué falta |
| Cristalografía | Cristal de π | Vidrio ×10 por cada decimal de π | |
| Germen | Protoplaneta | El planeta de menos nivel sube ×2 | |
| Capilaridad | Convección | Las gigantes mezclan el Núcleo: fusión ×(1 + gigantes esperadas cada 20 s) | |
| Sedimentación II | Polvo de estrellas | Vidrio ×(1 + gigantes esperadas cada 10 min) | |
| Defectos II | Marea | Las gigantes de adentro del Vacío suman ×3 a los Radianes, en vez de ×2 | Sí: entrar cuando viene una |
| Compactación II | Rebote | Cada implosión, Temperatura del Núcleo ×1,02 hasta el Colapso (cuentan 10) | Sí: gastar la Antiarena en implosionar o en rebobinar |
| Eco II | Réplicas | La mitad de las gigantes de la vuelta anterior también cuenta para la Masa solar | |
| Deshielo | Cola del cometa | El paso del Cometa dura 8 min, en vez de 4 | Sí: más lugar para preparar la vuelta |
| Cristalografía II | Lente gravitacional | Las nubes de Materia oscura se juntan ×1,5 más rápido | |
| Engarces II | Planeta regente | Elegís un planeta: sus niveles alimentan a la estrella ×1,5 | Sí: cuál |
| Abismo | Radiación de Hawking | Al salir del Vacío, Temperatura del Núcleo ×1,2 por el tiempo que estuviste adentro, hasta 5 min | Sí: visitar justo antes de colapsar |
| Ruptura II | Nucleosíntesis | Fusión ×1,015 por cada elemento de la tabla | |

**Cómo está hecho:**

- **Los que dependen de cómo va la vuelta** (Eco, Compactación, Presión, Cristalografía, Capilaridad, Sedimentación II, Compactación II, Abismo, Ruptura II) son la tabla `VIVOS` de `src/core/gravedad.ts`. Encendidos, su ficha dice cuánto dan ahora. Los demás están en el sistema que tocan (`estelarX`).
- **Estado nuevo:** `tAntes` (la Temperatura máxima de la vuelta anterior; al cargar una partida vieja, lo que pidió su último Colapso), `criticalidad.anterior`, `antiarena.implosiones`, `orbitas.*.quieta`, `regente`, y `vacio.segundos` y `vacio.halo`.
- **Órbita estable y la Radiación de Hawking** no corren adentro del Vacío. Mover un planeta (también el Argón) lo vuelve a ×1.
- **Planeta regente:** se elige en la pantalla Planetas, al lado del quinto planeta, con su guía. **Radiación de Hawking:** lo que le queda se ve en la pantalla Vacío.
- **Tests:** contra el simulador en `tests/capa4_sim.test.ts` y las reglas en `tests/capa4_sistemas.test.ts`. Capturas y control de las 25 fichas en PC, celular e inglés: `node scripts/capturas-estelar.mjs`.

**Lo que daban antes de recalibrar** (medido en una copia; un cambio chico en el orden de las compras mueve la Supernova hasta 45 min):

| | Supernova | Hueco más largo |
| --- | --- | --- |
| Hoy, con 7 niveles a la venta | 17:44 | 72 min |
| Los 25 a la venta, solo con su ×1,035 | 17:03 | 52 min |
| **Los 25 con estos efectos** | **14:32** | **40 min** |

- **Los huecos entran en el máximo (40 min)** y ninguna fuente pasa del 40 % en la partida normal. Queda en 12 de 20 hitos: todo lo de después de las 11 h se adelanta. La recalibración lo frena.
- **Quién empuja:** Eco, Compactación, Presión y Cristalografía juntos valen 1:18; los siete de Nebulosa, planetas, Cometa y Materia oscura, 48 min; los cinco de gigantes, implosiones y Vacío, 14 min.
- **Tramposos y control:** implosionar siempre ×1,05; bucle y acumular no llegan en 20 h; sin Vacío ×1,62. No se corrió el bot sin acomodar órbitas.
- **Abismo y Ruptura II no se llegan a comprar** antes de la Supernova (cuestan 15 y 30 millones). Rebajados a 2 y 3 millones entran a las 12:53 y 13:28 y adelantan 11 min. Recalibrado, se compran los 25 ([ritmo.md](ritmo.md)).
- **Qué no mide:** el bot no aprovecha los que se juegan (no espera una gigante para entrar al Vacío ni sale justo antes de colapsar). Un jugador atento va a ir más rápido.
