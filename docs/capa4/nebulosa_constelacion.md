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

- **Nivel estelar** (`src/capas/capa4/estelar.ts`): pide el Carbono, el fuego del nodo y Masa solar; queda para siempre. **Funcionan los 7**: Horizonte de sucesos, Capas estelares, Lluvia de meteoros, Evolución estelar, Sistema planetario, Memoria cósmica y Anomalías (por ahora solo Radianes ×1,5: los Defectos no se juegan adentro del Vacío). Los otros 18 dicen "Próximamente" y no se venden.
- **Ojo:** el simulador sí compra los 25 y cuenta el ×1,035 de cada uno. Hasta que existan todos, el juego va un poco más lento que la tabla de `ritmo.md`.
- **Evolución estelar:** enana (el Núcleo fusiona ×1,58), gigante (las avalanchas calientan ×2), supergigante (cada Colapso da ×1,58 Masa solar, la de inicio). Se elige en la ficha de Mutación+ y vale desde el próximo Colapso.
- **Lluvia de meteoros** suma calor a las avalanchas; que empiecen en varios puntos a la vez no se dibuja todavía.
- **Nebulosa** (`nebulosa.ts`): crece por horas, también fuera de línea, y ningún Colapso la reinicia. Enfriar la acelera ×2. Calienta el Núcleo; el Polvo acelera a los planetas y Acreción sube lo que le dan a la fusión y a la Temperatura (prompt 7).
- **Telescopio** (Silicio): Espejo, más Polvo (+0,25 por nivel), y Placa fotográfica, la Nebulosa crece más rápido (+0,2 por nivel). Se pagan con Vidrio.
- **Horizonte de sucesos** no corre fuera de línea, igual que el hito de 3.000 K.
- Tests: `tests/capa4_sistemas.test.ts` y, contra el simulador, `tests/capa4_sim.test.ts`.
