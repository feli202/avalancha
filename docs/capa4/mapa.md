# Avalancha — Capa 4: Vacío (diseño)

21 dic 2026 · @Felipe

## Resumen

**La Capa 4 dura 15–20 h activas: después de la Ignición, la pila se vuelve una estrella en el vacío, y la química (la tabla periódica hasta el hierro) es el mapa que guía toda la capa.** Termina con la **Supernova**: el hierro no se puede fusionar y la estrella explota.

**Decisiones tomadas:**

| Tema | Decisión |
| --- | --- |
| Duración | 15–20 h activas; primera vuelta de varias horas, desde la quinta 20–30 min, al final 5–10 min |
| Entrada | Reinicio grande al entrar: se conservan solo logros y aspectos |
| Reinicio que se repite | **Colapso**, que da **Masa solar; cada Colapso pide más temperatura que el anterior** |
| Mapa de la capa | **Nucleosíntesis**: la tabla periódica, del hidrógeno al hierro (26 elementos) |
| Capas 1–3 | Siguen, con estética de vacío y más fuertes: la Red pasa a ser una Constelación con nivel estelar, la Escarcha una Nebulosa; la Gravedad las potencia y se ve en la pantalla del Colapso |
| π | **El Vacío**: se entra y se sale cuando se quiere (como la Dilatación de Antimatter Dimensions) y da **Radianes** |
| Geometrías | 5, en escalera: Cruz → Espiral → Hexagonal → Diagonal → Radial, una por cada dígito de π |
| Planetas | 3 (Cauce, Cascada, Mutaciones) + Cometa, sin inventario, suben solos, con resonancias de órbita |
| Mitad de capa | Espacio-tiempo: pozo gravitatorio, velocidad de la luz, tiempo guardado |
| Endgame | Criticalidad, Antiarena, Materia oscura y Expansión |
| Actividad | Cada mecánica arranca manual y se automatiza con elementos de la tabla |
| Estética | Negro profundo; la pila es la estrella y la única fuente de luz |
| Nombre en el juego | Capa 4 |

Todos los números del doc son **puntos de partida**: se calibran en el simulador antes de programar.

## Cómo se entrelaza todo

**Cada recurso de la Capa 4 tiene al menos dos fuentes y dos gastos, y casi siempre uno de ellos está en otro sistema.** Ningún sistema se puede ignorar sin que otro se frene.

| Recurso | Sale de | Se usa en |
| --- | --- | --- |
| Masa solar | Colapso (según cuánto pasás el requisito); avalanchas gigantes | Comprar elementos; radio de las órbitas; Gravedad |
| Gravedad | Masa solar total | Potencia todo lo de las Capas 1–3 (se ve en la pantalla del Colapso) |
| Elementos (cantidad en el Núcleo) | Fusión del Núcleo, que depende de la Temperatura actual de Fuego | Desbloquear el siguiente elemento de la tabla |
| Vidrio | El Horno-Núcleo | Mejoras de la Nebulosa; Telescopio |
| Radianes | Salir del Vacío con récord nuevo; gigantes dentro del Vacío | Mejoras del Vacío; bonus afuera |
| Dígitos de π | La redondez de la pila del Vacío | Geometrías (que cambian la pila en todas las capas) |
| Tiempo guardado | Los pulsos del Pozo gravitatorio | Soltarlo en el Vacío para picos de energía |
| Polvo | La Nebulosa (crece más al enfriar) | Subida de nivel de los planetas |
| Niveles de planetas | Su órbita (segundos) + Polvo + resonancias | Efectos tipo reliquia sobre Cauce, Cascada y Mutaciones |
| Antigranos | Implosiones; avalanchas gigantes | Implosiones (alivian el Pozo); Rebobinar |
| Materia oscura (invisible) | Detectores del Telescopio | Gravedad: Pozo y resonancias más fuertes |
| Recompensas de logros | Cumplir logros de cualquier capa | Divisores de costo, multiplicadores, automatizaciones, calidad de vida |

**Los lazos más importantes:**

- **Fuego alimenta a la química:** sin un buen ciclo de calentar y enfriar, el Núcleo no llega a la temperatura del elemento siguiente.
- **El Vacío alimenta a todas las capas:** las geometrías que ganás con π cambian la pila en todos lados.
- **El espacio-tiempo une la vuelta normal con el Vacío:** el tiempo se guarda afuera y se gasta adentro.
- **La Nebulosa alimenta a los planetas,** y los planetas potencian a las Capas 1 y 2.
- **La Criticalidad conecta todo:** las gigantes dan Masa solar afuera y Radianes adentro.
