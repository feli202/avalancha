## Logros que son progresión (todas las capas)

**Los logros dejan de ser solo trofeos: cada uno da una recompensa concreta, como en Revolution Idle.** En las Capas 1–3 ya está (2026-12-23): tabla en [../capa1/interfaz.md](../capa1/interfaz.md). Esto se aplica a las cuatro capas, así que también se reworkean los logros de Arena, Cristalización y Fuego.

### Tipos de recompensa

| Tipo | Ejemplo |
| --- | --- |
| Divisor de costos | “Diez Infinitos”: los nodos del anillo 2 de la Red cuestan ÷10 |
| Multiplicador | “Mandala perfecto”: la producción de la Arena ×1,5 |
| Automatización | “Cinco Fundiciones rápidas”: el autocomprador de los estratos compra de a 10 |
| Calidad de vida | “Primer Colapso”: se puede comprar el máximo de cada fila de un toque |
| Desbloqueo | “Primer dígito de π”: una mejora nueva del Vacío |

### Reglas

- **El juego está balanceado contando con ellos.** Por ejemplo, los logros de Cristalización dividen el costo de nodos clave de la Red, y sin ellos esos nodos llegan mucho más tarde. En pantalla ninguno se presenta como «llave»: son recompensas como cualquier otra (Multiplicador, Divisor…), pedido de Feli. Esto le da a cada capa objetivos chicos y frecuentes además de los grandes.
- **Cada logro muestra su recompensa antes de conseguirlo** (“Da: Divisor Nodos del anillo 2 ÷10”) y un brillo cuando se cumple.
- **Los logros secretos dan recompensas de calidad de vida o estéticas,** nunca de balance: nadie se traba por no encontrar un secreto.
- **Las partidas existentes reciben todo lo que ya ganaron** al actualizar.
- **Balance:** cambia el ritmo de las Capas 1–3, así que cada simulador incorpora los logros y se recalibra antes de programarlo.
- **Pantalla de logros:** con las pestañas por capa que ya existen, y un filtro “con recompensa pendiente” para ver qué conviene perseguir.
- **Una recompensa por cada logro de la Capa 4:** por ejemplo, cada familia completa de la tabla (todos los gases nobles, todos los alcalinos) da un logro con una recompensa grande.

### Los 18 logros de la Capa 4 (2026-12-24, beta)

Lo que pide y lo que da cada uno está en `logros` y `recompensas` de `balance/config_capa4.json`. Los usan el simulador y el juego (`src/core/recompensas.ts`, fuente `logros` de `src/core/gravedad.ts`).

| Logro | Se gana con | Da |
| --- | --- | --- |
| Primera luz | encender la estrella | +2 h fuera de línea |
| Primer Colapso | 1 Colapso | Puñado de +15 granos |
| 25 Colapsos | 25 Colapsos | Vidrio ×10 |
| Arden en el agua | la familia de los alcalinos (Potasio) | Masa solar ×1,26 |
| Tierra firme | los alcalinotérreos (Calcio) | Masa solar ×1,26 |
| Formadores de sal | los halógenos (Cloro) | Brasas ×2 |
| Sangre azul | los gases nobles (Argón) | Masa solar ×1,26 |
| Ni una cosa ni la otra | los metaloides (Silicio) | la Nebulosa y el Telescopio se compran solos |
| Metal liviano | los otros metales (Aluminio) | +4 h fuera de línea |
| Lo que está vivo | los no metales (Azufre) | los elementos se compran solos, menos el Hierro |
| Corazón de hierro | los metales de transición (Hierro) | Masa solar ×10 |
| Tres coma uno | 1 decimal de π | fuera de línea ×1,25 |
| Casi redonda | 4 decimales de π | fuera de línea ×1,5 |
| Música de las esferas | 2 resonancias a la vez | +2 h fuera de línea |
| Cielo completo | los 25 nodos en nivel estelar | Brasas ×2 |
| Zona sísmica | 100 avalanchas gigantes | el papel del Sismógrafo guarda 3 más |
| A oscuras | 5 nubes de Materia oscura | Cristales: +0,05 al exponente |
| Más allá del rojo | corrimiento al rojo z = 10 | Brasas ×1,26 |

- **Entre el Sodio y el Argón dan comodidad y no multiplicadores**: un multiplicador ahí mueve los huecos del ritmo, que ya están en el límite de 40 min.
- **Cielo completo** (los 25 niveles estelares) se puede desde el 2026-12-25: el bot compra el último a las 17:53, antes de la Supernova ([ritmo.md](ritmo.md)).
- **El tiempo fuera de línea no está en el simulador.** Los logros suman 8 h de tope y ×1,875 de eficiencia.
- **Pantallas:** Logros → Vacío (`pantallas/ParedEstrella.svelte`) y Automatización → Vacío. Las partidas beta reciben al cargar lo que ya ganaron.
- **Test:** `tests/capa4_logros.test.ts` y, contra el simulador, `tests/capa4_sim.test.ts`. Capturas: `scripts/capturas-logros4.mjs` → `capturas/capa4_logros/`.

### Guías y ayuda

Cada mecánica de la capa muestra su guía la primera vez que se mira su pantalla, y la guía abre su página de la Ayuda con la fórmula. El prompt 12 agregó las que faltaban: Colapso, Gravedad, evolución estelar, Telescopio y quinto planeta. `tests/guias_capa3.test.ts` y `tests/ayuda.test.ts` fallan si una mecánica queda sin guía o sin página. Capturas: `scripts/capturas-guias4.mjs` → `capturas/capa4_guias/`.
