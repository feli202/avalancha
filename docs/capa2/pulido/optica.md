# Pulido · La Óptica (le da salida al Vidrio)

Piezas con niveles, en una sección nueva del Horno (la ficha del estrato 9). Precios en Vidrio con escalado fuerte, en config. Hoy el Vidrio solo compra las 5 mejoras del Horno; la Óptica es su segundo gasto.

| Pieza | Se paga con | Qué hace | Qué entrelaza |
|---|---|---|---|
| Lupa | Vidrio | El sector del reparto que elijas recibe más calor; los otros, un poco menos | Motor + calor |
| Prisma | Vidrio | Los 4 colores de la pila multiplican más, y más todavía con Temperatura actual alta | Capa 0 + calor |
| Espejo | Vidrio + Brasas | Copia el efecto de fuego de un nodo que elijas (a media fuerza, sube con niveles) | Red de fuego |
| Lente de hielo | Vidrio + Esquirlas | Mientras enfriás, la producción baja mucho menos | Temple + Escarcha |

- **Lupa:** se abre con **Temple 5**, junto con la primera bifurcación (por precio en Vidrio caía a las 0:48 o a las 2:20: el Vidrio está casi plano esa primera hora). El sector elegido × (1 + 0,3 · √nivel), los otros × 0,9. Se arrastra sobre un sector del anillo del Motor (el control circular y los colores de `COLOR_SECTOR` que ya existen). Hito de Fundición: se reubica sola según la etapa de la vuelta.
- **Prisma:** colores × (1 + 0,01 · nivel · (1 + (T actual − 300) / 1000)).
- **Espejo:** se abre con la **Fusión del Infinito** (como la Lupa con Temple 5: los precios de Vidrio son 1eN enteros y el Vidrio crece poco entre 3:30 y 5:00, así que por precio caía a las ~3:45 con 1e9 o a las 5:41 con 1e10). Se apunta a un nodo de fuego desde el panel del nodo en la Red; copia 0,5 + 0,1 por nivel; el primer nivel cuesta 1e9 de Vidrio y cada nivel además 20 · 2^nivel Brasas.
- **Lente de hielo:** enfriando, la producción usa la T actual + (1 − 0,8^nivel) de lo que bajó desde el pico.
- Costos en Vidrio (log10): c0 + paso · L + cub · L³ / 6, en `config_capa2.json → pulido.optica` (calibrados para Prisma ~2:30, Espejo ~5:00, Lente ~7:30).
- Visual de cada pieza con la estética de vidrio (gotas del Horno). Se suma al Flujo y a "Qué te frena" del Motor ([motor.md](motor.md)).
- Las cargas 4 de los Defectos mejoran una pieza cada una ([defectos_giro.md](defectos_giro.md)).
