# Avalancha — Guía Capa 4

21 dic 2026 · @Felipe

## Cómo trabajar

**Una conversación nueva de Claude Code por prompt, en orden, probando con tu partida real antes de pasar al siguiente.** Antes del prompt 0 tienen que estar hechos el refactor escalable y Graphify.

| Para qué | Modelo | Esfuerzo |
| --- | --- | --- |
| Simulador, economía, guardado, balance, auditoría | Opus 5.5 | xhigh |
| Pantallas, visuales, mecánicas sin fórmulas nuevas | Opus 5.5 | high |
| Docs, textos, publicar, arreglos chicos | Sonnet 5.5 | medium |

- **Antes de empezar (vos):** exportá el doc *Avalancha — Capa 4: Vacío (diseño)* a Markdown (menú al lado del nombre) y guardalo en el repo como `docs/capa4/DISENO.md`.
- **El grafo primero:** cada prompt navega con Graphify y abre archivos solo cuando hace falta. Al final de cada prompt, el grafo se actualiza.
- **Beta:** todo lo de la Capa 4 va detrás de la puerta de beta con código, como la Capa 3 en su momento. El juego público no cambia hasta el prompt 13.
- **Tu partida beta siempre va a estar adelantada:** cada prompt tiene que funcionar con partidas que ya pasaron por ahí, y si la partida llega más lejos que lo hecho, muestra “próximamente” sin romperse.
- **Si una conversación se llena:** abrí otra con el mismo prompt y “seguí desde PROGRESO.md”.
- **max** solo si un problema se traba dos veces con xhigh.

## Dirección de arte: cósmico, pero no de IA

**La idea: un atlas estelar científico, no un fondo de pantalla espacial.** Lo cósmico “de IA” es siempre lo mismo; la Capa 4 se diferencia usando datos y física reales como material visual, y la pila pixelada de siempre como protagonista.

### Lo que NO va (la cara de IA)

- Degradés violeta-azul-rosa, nebulosas genéricas de colores, neones y brillos por todos lados.
- Campos de estrellas aleatorios, destellos de lente, partículas flotando sin motivo.
- Paneles de vidrio esmerilado (glassmorphism), bordes redondeados genéricos, íconos de librería.
- Tipografías “futuristas” y textos con efecto de brillo.
- Imágenes generadas con IA: los gráficos del juego no son de IA, y eso no cambia.

### Lo que SÍ va

- **La estrella tiene el color real de su temperatura.** El color de la pila sale de la física del cuerpo negro: rojiza a 3.000 K, blanca a 6.000 K, azul a 20.000 K. Cuando el Colapso pide más temperatura, la estrella cambia de color de verdad.
- **Cada elemento se identifica por su espectro real:** su ícono es su “código de barras” de líneas de emisión (el hidrógeno con sus 4 líneas visibles, el sodio con su doble línea amarilla). Los metales alcalinos y alcalinotérreos usan además el color real de su ensayo a la llama: litio carmín, sodio amarillo, potasio lila, calcio naranja.
- **La Constelación usa estrellas reales:** posiciones y brillos de un catálogo público de estrellas (de dominio público), no puntos al azar.
- **Estética de lámina científica:** negro profundo, líneas finas color papel, retículas y escalas como en un atlas del siglo XIX, números en tipografía técnica monoespaciada. El brillo es solo de la estrella; todo lo demás se ilumina por ella.
- **Una paleta corta:** negro, blanco papel, el color de cuerpo negro de la estrella y los colores de llama de los elementos. Nada más.
- **La pila sigue pixelada,** con dithering en vez de degradés suaves: la misma familia visual de las Capas 1–3.
- **Sonido:** grave y lejano, generado por código a partir de la pila, como la música actual.

### Los assets

- **Hechos por código (procedurales) y revisados a ojo,** con datos reales: espectros, catálogo de estrellas, cuerpo negro.
- **Dibujados por vos o por una persona** donde haga falta algo único (por ejemplo, el ícono de cada planeta o el arte de la Supernova).
- **Cada pantalla nueva pasa por una lámina de prueba** (el prompt 1) antes de programarse en serio.

## Prompts 0 a 4

### Prompt 0 — Pasar el diseño al repo · Sonnet 5.5 · medium

```
Leé CLAUDE.md, docs/INDICE.md y docs/NUEVA_CAPA.md. El diseño de la Capa 4 (Vacío) está en docs/capa4/DISENO.md.
1) Seguí la receta de NUEVA_CAPA.md para crear la carpeta de la Capa 4 (vacía, sin lógica todavía).
2) Partí el diseño en archivos cortos en docs/capa4/: colapso.md, tabla_periodica.md, vacio_pi.md,
   espacio_tiempo.md, planetas.md, nebulosa_constelacion.md, endgame.md, logros.md, mapa.md, supernova.md,
   ritmo.md. Sin cambiar el contenido. Una línea por archivo en docs/INDICE.md. DISENO.md a archivo/.
3) PROGRESO.md: sección "Capa 4" con los prompts 0 a 13 de la guía. Marcá el 0 como hecho.
Actualizá el grafo. Commit y push.
```

### Prompt 1 — La lámina de arte · Opus 5.5 · high

```
Leé CLAUDE.md y PROGRESO.md. Usá el skill frontend-design si lo tenés. Antes de programar la Capa 4 quiero fijar
su dirección de arte. NO toques la lógica del juego.
1) Escribí docs/capa4/arte.md con estas reglas: atlas estelar científico, no fondo de pantalla espacial.
   PROHIBIDO: degradés violeta-azul-rosa, nebulosas genéricas, neón, brillos en todo, campos de estrellas
   aleatorios, destellos de lente, glassmorphism, íconos de librería, tipografías "futuristas", imágenes de IA.
   SÍ: la estrella con el color real de cuerpo negro de su temperatura; cada elemento identificado por su
   espectro de emisión real (y el color real de ensayo a la llama en alcalinos y alcalinotérreos); la
   Constelación con posiciones y brillos de un catálogo de estrellas de dominio público (decime cuál y su
   licencia); negro profundo, líneas finas color papel, retículas y escalas de lámina científica, tipografía
   técnica monoespaciada; paleta corta; la pila pixelada con dithering; la luz sale solo de la estrella.
2) Funciones compartidas: color de cuerpo negro para una temperatura (con test contra valores conocidos),
   dibujo de un espectro de emisión a partir de sus líneas (datos reales en un JSON de la capa), tokens de color y
   tipografía de la capa.
3) Una lámina de prueba (página de debug, no en el juego público) con 3 maquetas: la pantalla del Colapso con la
   Gravedad, la tabla periódica y la entrada al Vacío. Capturas en PC y 390x844.
4) Mirá las capturas como un director de arte exigente: si algo parece plantilla, wallpaper espacial o hecho
   por IA, rehacelo antes de mostrármelo.
Mostrame las capturas y ESPERÁ mi OK. Commit. PROGRESO.md.
```

**Qué revisás:** que las 3 maquetas se vean de calidad, propias del juego, y que no parezcan un fondo espacial genérico.

### Prompt 2 — Logros con recompensa (Capas 1–3) · Opus 5.5 · xhigh

```
Leé CLAUDE.md, PROGRESO.md y docs/capa4/logros.md. Esto es para TODOS (no detrás de la beta).
1) Dale una recompensa concreta a cada logro de las Capas 1–3 (divisor de costo, multiplicador,
   automatización, calidad de vida o desbloqueo), al estilo Revolution Idle. Algunos son llave (por ejemplo, los
   de Cristalización dividen el costo de nodos clave de la Red). Los secretos dan solo calidad de vida o
   estética, nunca llaves. Proponeme la lista en una tabla (logro, recompensa, si es llave) y ESPERÁ mi OK.
2) Con la lista aprobada: sumá las recompensas a los simuladores de las Capas 1–3 y recalibrá hasta que las
   tablas de ritmo sigan en rango. Si no entran, FRENÁ y explicame.
3) Implementá: cada logro muestra "Da: …" antes de conseguirlo, filtro "con recompensa pendiente", y las
   partidas existentes reciben lo ya ganado.
Tests de cada recompensa. Decime cómo probarlo en local y esperá mi OK para el push. PROGRESO.md.
```

**Qué probás:** que cada logro tenga una recompensa que se note y que las primeras capas no se vuelvan demasiado fáciles.

### Prompt 3 — Simulador de la Capa 4 · Opus 5.5 · xhigh

```
Leé CLAUDE.md, PROGRESO.md y todo docs/capa4/ (salvo arte.md). NO toques código del juego.
1) Simulador de la Capa 4 sobre los de las capas anteriores (importalos), con su config: Colapso con requisito
   creciente, Masa solar, Gravedad, Núcleo y los 26 elementos, Vacío con Radianes por récord y dígitos de π,
   geometrías, Pozo con pulsos, luz, tiempo guardado, planetas con Kepler y resonancias, Nebulosa, nivel estelar,
   Criticalidad, Antiarena, Materia oscura y Expansión.
2) Multiplicador de cada geometría MEDIDO: simulá la pila real en cada grilla (en C si hace falta velocidad) y
   contá los derrumbes por grano. Ese número va al config.
3) Bots: uno normal; de control (nunca entra al Vacío; nunca acomoda órbitas) que tienen que llegar a la
   Supernova al menos 40 % más tarde; y tramposos del Vacío (entra y sale en bucle; solo junta tiempo y lo
   suelta) que no pueden superar al normal por más de 10 %.
4) Tabla contra docs/capa4/ritmo.md (±30 min), desglose por fuente (ninguna > 40 %), huecos (< 40 min).
   Calibrá sin tocar el config hasta que entre; recién ahí escribí el config y actualizá los docs.
5) Si no entra, FRENÁ y decime qué cambiarías del diseño.
Mostrame la tabla. PROGRESO.md. Commit.
```

**Qué revisás:** la tabla, los bots tramposos y que el Vacío y las órbitas valgan la pena.

### Prompt 4 — Entrada, Colapso y Gravedad · Opus 5.5 · xhigh

```
Leé CLAUDE.md, PROGRESO.md, docs/capa4/colapso.md y docs/capa4/arte.md. Detrás de la beta de la Capa 4.
1) Guardado con migración (también desde partidas en la Ignición).
2) La entrada después de la Ignición: cinemática (el plasma se encoge hasta ser una estrella), reinicio grande
   (se conservan logros con sus recompensas, aspectos y estadísticas) y la Capa 4 en la barra lateral.
3) Colapso con requisito creciente, Masa solar y Gravedad desde el config; Colapso automático preparado para el
   Cromo, sin activarlo.
4) Pantalla del Colapso: la estrella con su color de cuerpo negro hundiendo el espacio, líneas desde el pozo a
   cada sistema que potencia la Gravedad con su multiplicador, y desglose al tocar cada línea.
5) Test contra el simulador: mismo estado => misma Masa solar y misma Gravedad.
Capturas en PC y celular con ojo de director de arte. Esperá mi OK para el push. PROGRESO.md.
```

**Qué probás:** entrar a la Capa 4 con tu partida real y que la primera vuelta se sienta rápida, no un castigo.

## Prompts 5 a 9

Todos empiezan leyendo CLAUDE.md, PROGRESO.md y docs/capa4/arte.md, navegan con el grafo y van detrás de la beta de la Capa 4.

### Prompt 5 — Núcleo y tabla periódica · Opus 5.5 · xhigh

```
Leé CLAUDE.md, PROGRESO.md, docs/capa4/tabla_periodica.md y docs/capa4/arte.md.
1) El Núcleo: el Horno fusiona el último elemento en el siguiente, con velocidad según la Temperatura actual y la
   Masa solar, y una temperatura mínima por elemento (config). Hidrógeno y helio gratis en la primera vuelta;
   desde el litio se compran con Masa solar.
2) Los 26 elementos con sus efectos desde el config. Los que dependen de sistemas que todavía no existen quedan
   cargados y muestran "próximamente" en su efecto.
3) Pantalla de la tabla periódica: filas 1 a 4 como la tabla real, se puede girar y hacer zoom, cada elemento con
   su espectro de emisión real como ícono (y color de llama en las familias que corresponde), familia marcada,
   dato real corto al tocarlo, y su efecto.
4) Guías la primera vez (Núcleo, tabla, familias).
Tests contra el simulador. Capturas con ojo de director de arte. Esperá mi OK para el push. PROGRESO.md.
```

**Qué probás:** conseguir hidrógeno y helio en la primera vuelta y que la tabla se sienta como un mapa, no como un menú.

### Prompt 6 — Reskin de las Capas 1–3, Constelación y Nebulosa · Opus 5.5 · high

```
Leé CLAUDE.md, PROGRESO.md, docs/capa4/nebulosa_constelacion.md y docs/capa4/arte.md.
1) Dentro de la Capa 4, las pantallas de las Capas 1–3 cambian de piel según arte.md: la Arena con granos de luz,
   la Red como Constelación (estrellas del catálogo real unidas por líneas finas), la Escarcha como Nebulosa, el
   Horno como Núcleo. Mismas mecánicas.
2) Nivel estelar de la Constelación (Carbono): sexto cuadradito con forma de estrella en el panel del nodo; los 7
   nodos del doc con su efecto que cambia el juego (el resto de los 25 queda en el config con "próximamente" si el
   simulador todavía no los define). Los niveles normales potenciados por la Gravedad. Nitrógeno: conserva niveles.
3) Nebulosa (Boro): Polvo, mejoras de la Escarcha evolucionadas (Condensación, Brillo estelar, Acreción)
   pagadas con Vidrio. Aluminio: Vidrio y Óptica permanentes. Silicio: el Telescopio (piezas nuevas con Vidrio).
4) Rendimiento: render a demanda, nada animado fuera de pantalla, "Reducir destellos".
Tests. Capturas en PC y celular. Esperá mi OK para el push. PROGRESO.md.
```

### Prompt 7 — Planetas · Opus 5.5 · high

```
Leé CLAUDE.md, PROGRESO.md, docs/capa4/planetas.md y docs/capa4/arte.md.
Los 4 planetas (Litio, Berilio, Magnesio, Calcio) reemplazan a las reliquias en la Capa 4: sin inventario, suben
de nivel solos por segundo según su órbita (ley de Kepler), radio de órbita elegido con Masa solar, el Polvo
acelera su nivel, resonancias 2:1 y 3:2 (Magnesio) y el Cometa con su golpe en cada paso cercano. Pantalla del
sistema: órbitas como lámina científica, períodos visibles y las resonancias marcadas cuando se forman. El Argón
automatiza las órbitas. Migración de las reliquias sin perder poder. Tests contra el simulador. Capturas.
Esperá mi OK para el push. PROGRESO.md.
```

**Qué probás:** que acomodar órbitas para lograr una resonancia se sienta como resolver algo.

### Prompt 8 — El Vacío, π y las geometrías · Opus 5.5 · xhigh

```
Leé CLAUDE.md, PROGRESO.md, docs/capa4/vacio_pi.md y docs/capa4/arte.md.
1) El Vacío (Sodio): entrar y salir cuando querés; adentro, la pila diminuta nerfeada y sus 3 mejoras propias.
   Estimación de π de la pila, dígito por dígito, con los correctos encendidos.
2) Reglas anti-trampas, TODAS con test: Radianes solo por récord (mejor energía histórica menos lo ya cobrado);
   mejoras de adentro que se reinician al salir; la vuelta de afuera congelada mientras estás adentro; sin
   progreso offline adentro (al volver, estás afuera).
3) Las 5 geometrías en el worker de la pila (Cruz, Espiral, Hexagonal, Diagonal, Radial), cada una con el
   multiplicador medido por el simulador, y que cambian la pila en TODAS las capas. Medí fps en celular con cada una.
4) Mejoras con Radianes y el bonus de afuera. Guías la primera vez.
Tests contra el simulador, incluidos los bots tramposos. Capturas. Esperá mi OK para el push. PROGRESO.md.
```

**Qué probás:** tratar de hacer trampa entrando y saliendo, y ver aparecer la Espiral.

### Prompt 9 — Espacio-tiempo · Opus 5.5 · xhigh

```
Leé CLAUDE.md, PROGRESO.md, docs/capa4/espacio_tiempo.md y docs/capa4/arte.md.
1) Pozo gravitatorio (Flúor) en pulsos: duración, recarga y fuerza mejorables; con todo al máximo queda activo
   siempre. Barra circular del pulso alrededor de la pila; el centro se hunde.
2) Velocidad de la luz (Fósforo): las avalanchas se propagan a velocidad c, visible.
3) Tiempo guardado (Cloro): se junta en los pulsos hasta un techo y se suelta en el Vacío; test de que soltarlo
   nunca dé más de un dígito de π de golpe y de que los Radianes sigan pagando solo récords.
4) Automatización tardía de la suelta. Guías la primera vez.
Tests contra el simulador. Capturas. Esperá mi OK para el push. PROGRESO.md.
```

**Qué probás:** que el Pozo pase de “de a ratos” a “casi siempre” a medida que lo mejorás.

## Prompts 10 a 13 y mantenimiento

### Prompt 10 — Criticalidad y Antiarena · Opus 5.5 · high

```
Leé CLAUDE.md, PROGRESO.md, docs/capa4/endgame.md (Criticalidad y Antiarena) y docs/capa4/arte.md.
1) Criticalidad (Potasio): Sismógrafo en vivo con la distribución real de avalanchas (ley de potencia), mejoras
   de probabilidad de gigantes, recompensas de las gigantes (Masa solar afuera, doble para Radianes adentro).
2) Antiarena (Escandio): antigranos que restan, implosiones (derrumbe al revés, onda oscura), que vacían el centro
   y recargan el Pozo; Rebobinar al empezar una vuelta con un porcentaje de la anterior; antigranos que salen de
   implosiones y gigantes. Explicá la Antiarena con una guía corta y clara ("es la pila al revés").
3) Automatización tardía de cada una.
Tests contra el simulador (incluido que las implosiones no rompan el Pozo ni el Vacío). Capturas. Esperá mi OK
para el push. PROGRESO.md.
```

### Prompt 11 — Materia oscura y Expansión · Opus 5.5 · high

```
Leé CLAUDE.md, PROGRESO.md, docs/capa4/endgame.md (Materia oscura y Expansión) y docs/capa4/arte.md.
1) Materia oscura (Vanadio): recurso que nunca se muestra como número; detectores del Telescopio que dan pistas
   (velocidades de órbita, curvas de rotación como gráfico científico); efecto sobre el Pozo y las resonancias.
2) Expansión (Manganeso): la grilla crece con el tiempo, corrimiento al rojo en el borde (rinde menos, se ve
   rojizo), constante de Hubble mejorable, órbitas que se agrandan, la geometría Radial la aprovecha mejor. Medí
   fps y memoria en celular con la grilla en su tamaño máximo.
3) Colapso automático con el Cromo ("apenas llegás" o "multiplicar mi Masa solar ×N").
Tests contra el simulador. Capturas. Esperá mi OK para el push. PROGRESO.md.
```

### Prompt 12 — Supernova, logros, guías y balance · Opus 5.5 · xhigh

```
Leé CLAUDE.md, PROGRESO.md, docs/capa4/supernova.md, docs/capa4/logros.md y docs/capa4/arte.md.
1) Hierro: la Supernova. Cinemática (núcleo que se apaga, silencio, explosión blanca, elementos despedidos, el
   agujero negro en el centro, "Capa 5 próximamente"; con "Reducir destellos", un fundido). Resumen descargable
   como el de las otras capas, con links. Silueta de la Capa 5 en la barra lateral.
2) Logros de la Capa 4, todos con recompensa (las familias completas de la tabla con recompensas grandes).
3) Revisá que cada mecánica nueva tenga su guía la primera vez, con su página de ayuda y fórmula.
4) Test de balance de punta a punta de la Capa 4 contra docs/capa4/ritmo.md, con los bots de control y tramposos.
   Si no da, NO cambies números: buscá la diferencia con el simulador y decime.
Esperá mi OK para el push. PROGRESO.md con la tabla final.
```

**Qué probás:** llegar a la Supernova con tu partida real.

### Prompt 13 — Auditoría y publicación

**13A · Opus 5.5 · xhigh**

```
Leé CLAUDE.md, PROGRESO.md y docs/INDICE.md. Auditoría de la Capa 4 con el grafo: bugs, números fuera del
config, exploits (sobre todo del Vacío y el tiempo guardado), guardado y migración de partidas beta de cada
etapa, rendimiento y batería en celular, accesibilidad (3 destellos por segundo como máximo), textos en inglés.
Lista por gravedad y arreglá lo grave con tests. Esperá mi OK para el push.
```

**13B · Opus 5.5 · high**

```
Leé CLAUDE.md, PROGRESO.md y docs/capa4/arte.md. Revisá todas las pantallas de la Capa 4 en 390x844, 360x640 y
PC con ojo de director de arte: nada superpuesto, sin scroll de página, nada con cara de IA. Capturas de
producción para itch en marketing/itch/capa4/ (4 de PC en español e inglés, 3 de celular, un GIF de 5–8 s de un
Colapso).
```

**13C · Sonnet 5.5 · medium**

```
Leé CLAUDE.md y PROGRESO.md. Abrí la Capa 4 para todos (deja de depender de la beta; la puerta queda armada
para la Capa 5). Aviso de actualización, changelog 3.0 en español e inglés, zip para itch probado en iframe.
Tests y build en verde. Esperá mi OK, push a main y confirmame cuando esté publicado.
```

### Mantenimiento

**Cambiar el balance · Opus 5.5 · high:** “Quiero que \<tal cosa> pase antes/después. Probalo primero en el simulador de la Capa 4, mostrame la tabla y recién después cambiá el config y docs/capa4/. Sin análisis largo.”

**Algo se ve genérico · Opus 5.5 · high:** “Leé docs/capa4/arte.md. La pantalla \<X> se ve \<genérica / de IA / de plantilla> (captura adjunta). Rehacela siguiendo arte.md, mostrame antes y después, y esperá mi OK.”

**Bug · Sonnet 5.5 · medium (economía o guardado: Opus 5.5 · high):** “Leé CLAUDE.md. Bug: \<qué pasa, dónde, qué esperaba>. Encontrá la causa con el grafo, arreglala en un solo lugar, test que lo cubra. Esperá mi OK para el push.”
