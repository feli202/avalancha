# Avalancha — Pulido de la Capa 2

Nov 29, 2026 · @Felipe

## Por qué y con qué reglas

**La Capa 2 hoy está vacía:** la primera vuelta después de fundir se siente bien, pero después todo es comprar nodos en fila, la Temperatura es una barra que sube sola, el fuego y el hielo no se tocan, el Vidrio solo sirve para el Horno, la pila no participa y faltan los autocompradores de la Capa 1. Este pulido la vuelve a cerrar detrás del código de beta y la rehace alrededor de una idea: **todo se entrelaza**.

### Principios (Claude Code los tiene que respetar en cada prompt)

1. **Toda moneda tiene al menos 2 fuentes y 2 gastos**, y por lo menos uno de cada uno viene de otro sistema.
2. **Toda mecánica nueva toca al menos 2 sistemas viejos.** Nada de "× a lo mismo" aislado.
3. **Una decisión real por vuelta:** cuándo calentar y cuándo enfriar, fuego o hielo en cada bifurcación, dónde va la Lupa. Si se puede configurar una vez y olvidar, no es una decisión (salvo cuando ya se desbloqueó su automático).
4. **La pila está en el centro:** lo que pasa en la pila (avalanchas) mueve la economía del fuego, y se ve.
5. **Primero manual, después automático:** cada mecánica activa tiene su automatización más adelante, ganada, nunca regalada.
6. **Fuego contra hielo** es el tema de la capa: casi todo tiene su lado caliente y su lado frío.
7. **Simulador primero**, y ningún sistema pesa más del 40 % de la producción.

## Prompts 0 y 1: cerrar la Capa 2 y preparar los docs

### Prompt 0 — Volver a cerrar la Capa 2 · Opus 5.5 · high

Decisión tomada: **quien ya fundió no pierde nada** y queda adentro de la beta automáticamente; los demás necesitan código. Si preferís que también ellos necesiten código (con el progreso guardado y congelado hasta que lo pongan), cambiá el punto 2.

```
Leé CLAUDE.md y PROGRESO.md. La Capa 2 quedó abierta para todos y la quiero volver a cerrar detrás del código
de beta mientras la pulimos.

1) Que todo lo de la Capa 2 vuelva a depender de esBeta(). Sin código: al llegar a 1e308 Cristales, la pantalla
   de fin de la Capa 1 con el botón "Jugar beta" (código o solicitarlo), como en la fase 1B.
2) Las partidas que YA fundieron al menos una vez quedan marcadas como beta automáticamente y no pierden nada.
   Aviso corto una sola vez: "La Capa 2 vuelve a beta mientras la mejoramos mucho. Tu progreso se conserva."
3) Las partidas que llegaron a 1e308 sin fundir quedan en el fin de la Capa 1 (sin perder nada).
4) Revisá que la puerta de la beta (pedir código por mail, aprobar, entrar) siga andando.
5) Aviso de actualización y changelog corto en español e inglés.
Tests: partida sin fundir, partida que ya fundió, partida con código, juego público sin la Capa 2.
Decime cómo probarlo en local y esperá mi OK para el push. PROGRESO.md.
```

### Prompt 1 — Adaptar el pulido a tus cambios y pasarlo al repo · Opus 5.5 · high

Antes: exportá este doc a Markdown (menú al lado del nombre) y guardalo como `docs/capa2/PULIDO.md`.

```
Leé CLAUDE.md y docs/INDICE.md. En docs/capa2/PULIDO.md está el pulido de la Capa 2.

0) IMPORTANTE: los docs actuales de docs/capa2/ (y el juego) tienen muchos cambios y agregados míos que este pulido
   no conoce. Compará el pulido con lo que hay hoy. Donde choquen, NO pises lo mío: adaptá el pulido para que
   funcione con mis cambios, con el mismo espíritu (sistemas entrelazados, fuego contra hielo, cada moneda con 2
   fuentes y 2 gastos). Si algo mío ya cubre una idea del pulido, usá lo mío y conectalo. Mostrame una lista
   corta: qué adaptaste, qué de lo mío ya cubre algo, y qué conflictos tengo que decidir yo. ESPERÁ mi respuesta
   antes de seguir.
1) Con lo acordado, partí el pulido en archivos cortos en docs/capa2/pulido/: principios.md, mapa.md,
   calor_temple.md, brasas.md, optica.md, bifurcaciones.md, defectos_giro.md, hitos_autocompradores.md,
   limpieza.md, motor.md, ritmo.md. Una línea por archivo en docs/INDICE.md. Mové PULIDO.md a archivo/.
2) En los docs viejos de docs/capa2/ que el pulido reemplaza en parte, una línea arriba: "Reemplazado en parte
   por docs/capa2/pulido/<archivo>.md".
3) En CLAUDE.md, sección Capa 2, una línea: "Antes de cada prompt del pulido leé
   docs/capa2/pulido/principios.md".
4) En PROGRESO.md, una sección "Pulido Capa 2" con los prompts 0 a 11 y el 5B. Marcá 0 y 1 como hechos.
Commit y push.
```

## El mapa: cómo se entrelaza todo

### El ciclo de una vuelta

1. Las **avalanchas de la pila** generan **Calor**.
2. Con calor alto, el **Horno** funde arena en **Vidrio** y la producción sube.
3. El Vidrio se gasta en **Óptica**: la Lupa concentra calor en un sector, el Prisma potencia los colores de la pila, el Espejo copia un nodo de fuego.
4. Cuando decidís **enfriar**, el calor se descarga en la **Escarcha eterna**, que crece rápido y da **Esquirlas**.
5. Cada vez que completás un ciclo caliente → frío ganás **Temple** (permanente), más cuanto más grande fue el salto.
6. Las Esquirlas compran **Refrigerante** y mejoras del temple: ciclos más rápidos y más amplios.
7. Al fundir, las **Brasas** salen multiplicadas por el Temple y por lo rápido que fue la vuelta.
8. Las Brasas compran **nodos de fuego**, muchos con **bifurcación fuego o hielo**, que cambian cómo funciona el ciclo de la vuelta siguiente.

### Cada recurso: de dónde sale y a dónde va

| Recurso | Sale de | Se usa en |
| --- | --- | --- |
| **Calor** (Temperatura actual, sube y baja) | Avalanchas grandes de la pila; Calor latente del Horno; la Lupa lo concentra | Hace producir al Horno; multiplica la producción; al enfriar se descarga en la Escarcha |
| **Temperatura máxima** (permanente) | El pico de calor de cada ciclo | Suma a la Densidad; marca la Ignición (5.778 K); abre etapas del Motor |
| **Temple** (permanente) | Ciclos completos caliente → frío, según el salto | Multiplica las Brasas; abre bifurcaciones; refuerza el Templado de reliquias |
| **Brasas** | Fundición (× Temple × vuelta rápida); cargas de Defectos | Nodos de fuego; cambiar una bifurcación a mitad de vuelta; el Espejo |
| **Vidrio** | Horno (con calor); Cristal fundido (Infinitos) | Óptica (Lupa, Prisma, Espejo); mejoras del Horno |
| **Esquirlas** | Escarcha eterna (sobre todo al enfriar); Defectos de hielo | Refrigerante y mejoras del temple; mejoras de la Escarcha; Geoda |
| **Cristales** | Infinitos; el Prisma (colores) | Red y Estratos de la Capa 1; requisito de la Fundición |

Resultado: el fuego necesita al hielo (para templar) y el hielo necesita al fuego (el calor descargado es lo que lo hace crecer). Ningún sistema se puede ignorar sin que otro se frene.

## Mecánicas centrales

Todos los números son **puntos de partida** para el simulador.

### 1. El calor de la pila

- Cada avalancha da calor según su tamaño (cantidad de derrumbes): **Calor/s = k · (log10 del tamaño medio de avalancha)² · M\_calor**. Las avalanchas gigantes dan un golpe extra de calor al instante.
- La Cascada, las Mutaciones y todo lo que agranda las avalanchas de la Capa 0 pasa a importar también en el fuego.
- **Visual:** las celdas que se derrumban seguido se ponen incandescentes (rojo → naranja → blanco según la Temperatura actual). Una avalancha grande deja una estela de brasas que se apaga despacio. Con "Reducir destellos", sin estela.

### 2. Dos temperaturas

- **Temperatura actual** (sube y baja): entre 300 K y la Temperatura de equilibrio, que es hasta donde llega tu calor contra lo que se pierde. Mientras más alta, más produce el Horno y más rinde todo: producción × 10^(0,5 · (T\_actual − 300) / 1000).
- **Temperatura máxima** (permanente): el pico más alto que alcanzaste. Es la que suma a la Densidad (D\_total = D + (T\_máx − 300) / 1000), la que abre etapas del Motor y la que marca la **Ignición a 5.778 K**.
- La Temperatura de equilibrio sube con nodos, Óptica y Temple: **la T máxima se gana mejorando, no esperando**.

### 3. El Temple (fuego contra hielo)

- Hay dos modos, con un botón grande en el Motor y uno chico al lado de la pila: **Calentar** (el calor se acumula) y **Enfriar** (el calor se descarga en la Escarcha eterna, que crece mucho más rápido mientras recibe calor).
- **Un ciclo** = subir por encima del 70 % del equilibrio y después bajar por debajo del 30 %. Al cerrarlo: **Temple += (salto / 1000)^1,5 · M\_temple**, donde el salto es pico menos valle.
- **Qué da el Temple:** multiplica las Brasas, abre las bifurcaciones (en 5, 25, 100, 400 y 1.500 de Temple) y refuerza el Templado de reliquias.
- **La velocidad del ciclo está entrelazada:** calentar más rápido se compra con Vidrio (Tiro, en el Horno); enfriar más rápido se compra con Esquirlas (**Refrigerante**, nuevo).
- **Decisión:** caliente rinde más ahora, frío da Esquirlas y Temple. Ciclos cortos dan poco Temple cada uno; ciclos amplios dan mucho pero tardan.
- **Automático:** el **Termostato** (hito de Fundición 8) alterna solo, con los umbrales que elijas.

### 4. Las Brasas, de nuevo

```latex
\text{Brasas} = \left\lfloor M_B \cdot \sqrt{1 + \text{Temple}} \cdot V \cdot 10^{\frac{\max(0,\ \log_{10} C - 308)}{50}} \right\rfloor
```

- **V (vuelta rápida)** = 60 / minutos de la vuelta, entre ×1 y ×10: fundir una vuelta de 6 minutos da 10 veces más que una de una hora.
- La primera Fundición da al menos **3 Brasas**, para poder comprar algo que se sienta.
- Las cargas de Defectos dan Brasas una sola vez, como antes.
- Así hay Brasas suficientes temprano, sin esperar a la Fusión del Infinito.

## Óptica, bifurcaciones, Defectos, hitos y limpieza

### La Óptica (le da salida al Vidrio)

Piezas con niveles, en una sección nueva del Horno. Precios en Vidrio con escalado fuerte.

| Pieza | Se paga con | Qué hace | Qué entrelaza |
| --- | --- | --- | --- |
| Lupa | Vidrio | El sector del reparto que elijas recibe más calor; los otros, un poco menos | Motor + calor |
| Prisma | Vidrio | Los 4 colores de la pila multiplican más, y más todavía con Temperatura actual alta | Capa 0 + calor |
| Espejo | Vidrio + Brasas | Copia el efecto de fuego de un nodo que elijas (a media fuerza, sube con niveles) | Red de fuego |
| Lente de hielo | Vidrio + Esquirlas | Mientras enfriás, la producción baja mucho menos | Temple + Escarcha |

### Bifurcaciones: fuego o hielo

Se abren con el Temple (5, 25, 100, 400 y 1.500). En cada una elegís una versión; cambiarla al fundir es gratis y a mitad de vuelta cuesta Brasas.

| Nodo | Fuego | Hielo |
| --- | --- | --- |
| Compactación | Densidad ígnea: la T máxima suma más a la Densidad | Densidad helada: el espesor de la Escarcha suma a la Densidad |
| Presión | Magma: el peso de los estratos crece con la T actual | Glaciar: los estratos crecen más mientras enfriás |
| Eco | Resonancia: el Eco cuenta las Brasas totales | Eco frío: el Eco cuenta las Esquirlas totales |
| Cristalografía | Cristal fundido: Vidrio en cada Infinito | Cristal templado: un poco de Temple en cada Infinito |
| Abismo | Abismo ardiente: cada estrato lleno multiplica el Horno | Abismo helado: cada estrato lleno multiplica las Esquirlas |

**Nodos repetidos que se fusionan o cambian:**

- Convección se une con Tiro (velocidad de calentar y flujo en los estratos).
- Sedimento fundido se une con Eco del Horno y queda **Colada** (más arena al Horno, y el Eco multiplica el Vidrio).
- **Capilaridad** (fuego) pasa a ser **Corriente térmica**: el calor de la pila también acelera los estratos.
- **Eco II** (fuego) pasa a ser **Eco del temple**: 30 s después de cada ciclo, se repite un 10 % de su Temple.

### Defectos con giro

- **Cargas 2 y 3:** la regla del Defecto, más fuerte, con meta más alta.
- **Carga 4, combinada:** el Defecto junto con su pareja (1+5, 2+6, 3+7, 4+8).
- **Carga 5, fundida:** el Defecto más una regla de calor, distinta en cada uno: sin enfriar, siempre frío, sin calor de la pila, Horno apagado, etc.
- **Recompensas que entrelazan:** cada carga 4 mejora una pieza de la Óptica, y cada carga 5 da una mejora única del ciclo térmico (más Temple por salto, equilibrio más alto, Refrigerante gratis…). Las Brasas una sola vez se mantienen.

### Hitos de Fundición y autocompradores de la Capa 1

Una sección **Hitos de Fundición en la pantalla de la Fundición** (no en Automatización): una escalera visual con barra de progreso, el próximo hito destacado y los ganados encendidos. Se ganan por cantidad de Fundiciones y no se pierden nunca. En Automatización solo quedan las filas para prender, apagar y configurar los autocompradores ya ganados.

| Fundiciones | Qué se gana |
| --- | --- |
| 1 | Autocomprador de la Red (sube los nodos hasta nivel 4 en buen orden); Infinito automático desde el inicio de la vuelta |
| 2 | Autocompradores de Estratos, Permeabilidad y Presión; los estratos arrancan abiertos |
| 3 | Autocompradores de las mejoras de la Escarcha |
| 4 | Compresiones conservadas siempre; Cascada y Mutaciones arrancan en su máximo de la Capa 1 |
| 5 | Cada vuelta arranca con 1e50 Cristales |
| 8 | **Termostato**: el ciclo caliente/frío se alterna solo |
| 12 | Fundición automática |
| 20 | La Lupa se reubica sola según la etapa de la vuelta |
| 30 | Las bifurcaciones cambian solas según el modo (fuego al calentar, hielo al enfriar) |

### Limpieza

- **Se va el Pulido de reliquias.** Las Esquirlas gastadas se devuelven.
- **El Relicario es una pantalla resumen:** las 3 reliquias, su nivel y el Templado. Sin inventario para mirar.
- **Esquirla de fuego sale** y la reemplaza el Refrigerante. Geoda queda.
- **El reparto del calor** reparte la Temperatura actual (no un número fijo), así que cambia con el ciclo, y la Lupa lo modifica.

## El Motor: la página de la capa

Hoy el Motor es un círculo casi vacío. Pasa a ser **el corazón de la Capa 2**: la pantalla donde se ve y se maneja todo el ciclo. En PC, el iris en el centro y las secciones alrededor; en celular, el iris arriba y las secciones como tarjetas que se deslizan. Cada sección aparece cuando su sistema existe (el iris se sigue abriendo por etapas).

| Sección | Qué muestra y qué se hace |
| --- | --- |
| Corazón (el iris) | Temperatura actual y máxima, el fuego que sube y baja con el ciclo, el botón grande **Calentar / Enfriar** y el medidor del ciclo con el pico y el valle |
| Reparto del calor | Los sectores, los 3 repartos guardados y la Lupa encima del sector elegido |
| Temple | Temple total, qué te está dando, el próximo umbral de bifurcación y el Termostato cuando lo tengas |
| Bifurcaciones | Las 5, con el lado elegido (llama o cristal) y cambio rápido |
| Flujo | El mapa de las monedas hecho pantalla: de dónde viene y a dónde va cada una ahora, con sus números por segundo. Es donde se ve que todo está conectado |
| Camino a la Ignición | Barra de la Temperatura máxima hasta 5.778 K, con los hitos de la capa marcados |
| Qué te frena | Avisos cortos y automáticos según tu estado: "el Horno está frío", "la Escarcha no recibe calor", "te conviene fundir: la próxima Fundición da ×3" |

## Ritmo nuevo (10–12 h activas)

El cambio grande: **la Escarcha eterna llega temprano** (es la mitad fría del Temple) y cada 30–45 minutos aparece algo nuevo durante las primeras 6 horas.

| Hora | Qué pasa |
| --- | --- |
| 0:00 | Primera Fundición (3 Brasas), hito 1: autocomprador de la Red. Memoria eterna |
| \~0:45 | Fundiciones 2–3. El Horno: aparece la Temperatura actual y el primer Vidrio. Se ve la pila incandescente |
| \~1:15 | Escarcha eterna: empieza el Temple a mano (Calentar / Enfriar) |
| \~1:45 | Temple 5: primera bifurcación. Lupa |
| \~2:30 | DESBORDE. Prisma. Fundición 5: cada vuelta arranca con 1e50 |
| \~3:30 | METAMORFOSIS. Fallas: cargas 2–3 de los Defectos 1–4 |
| \~4:00 | Fundición 8: Termostato. Temple 25 |
| \~5:00 | Fusión del Infinito (pasar 1e308). Espejo. INERCIA ETERNA |
| \~6:00 | Fundición 12: Fundición automática. Cargas 4 combinadas |
| \~7:30 | Temple 400. Lente de hielo. Fallas profundas |
| \~9:00 | Cargas 5 fundidas; vueltas de 3–5 min |
| 10–12 h | Ignición a 5.778 K de Temperatura máxima |

**Reglas del simulador para este ritmo:**

- ±30 min por hito.
- Ninguna fuente pesa más del 40 %.
- Nunca más de 30 min activos sin algo nuevo.
- **Medir que el Temple valga la pena:** un bot que nunca enfría tiene que llegar a la Ignición al menos un 40 % más tarde que uno que cicla bien. Si no, el ciclo no es una decisión real.
- Lo mismo con las bifurcaciones: en cada una, las dos opciones tienen que ganar en algún momento de la capa.

## Prompts 2 a 11

Todos van detrás de esBeta() y empiezan leyendo `docs/capa2/pulido/principios.md`. Una conversación nueva por prompt.

### Prompt 2 — Simulador recalibrado · Opus 5.5 · xhigh

```
Leé CLAUDE.md, PROGRESO.md y todo docs/capa2/pulido/. NO toques código del juego.
Actualizá balance/sim_capa2.py y config_capa2.json con el pulido: calor de la pila, Temperatura actual y máxima,
Temple (ciclos caliente/frío con Refrigerante y Tiro), Brasas nuevas (Temple y vuelta rápida), Óptica,
bifurcaciones, Defectos con giro, hitos de Fundición y Escarcha eterna temprana.
El bot tiene que ciclar, elegir bifurcaciones y ubicar la Lupa de forma razonable. Agregá dos bots de control:
uno que nunca enfría y otro que siempre elige fuego.
Tabla contra docs/capa2/pulido/ritmo.md con las reglas de ahí (incluidas las de los bots de control). Calibrá
con tune.py sin tocar el config hasta que entre; recién ahí escribí el config y reemplazá los puntos de partida
de los docs. Si no entra, FRENÁ y explicame qué cambiarías del diseño. Mostrame la tabla. PROGRESO.md. Commit.
```

**Qué revisás:** la tabla y que ciclar le gane claramente a no enfriar.

### Prompt 3 — Hitos de Fundición y autocompradores · Opus 5.5 · high

```
Leé CLAUDE.md, PROGRESO.md, docs/capa2/pulido/principios.md y hitos_autocompradores.md.
1) Sección "Hitos de Fundición" en la pantalla de la Fundición (NO en Automatización): la tabla del doc como una
   escalera visual con barra de progreso, el próximo hito destacado y los ganados encendidos.
2) Los autocompradores de la Capa 1 (Red en buen orden hasta nivel 4, Estratos, Permeabilidad, Presión, mejoras
   de la Escarcha). Se desbloquean con los hitos; en Automatización solo tienen su fila para prenderlos,
   apagarlos y configurarlos, como los demás.
3) Los arranques de vuelta: estratos abiertos, compresiones, Cascada y Mutaciones al máximo, 1e50 Cristales.
4) Partidas que ya tienen Fundiciones: se les otorgan los hitos al cargar.
Tests de cada hito. Probá una vuelta completa. Esperá mi OK para el push. PROGRESO.md.
```

**Qué probás:** que después de fundir no tengas que tocar la Capa 1 a mano.

### Prompt 4 — Calor de la pila, dos temperaturas y Brasas nuevas · Opus 5.5 · xhigh

```
Leé CLAUDE.md, PROGRESO.md, docs/capa2/pulido/principios.md, calor_temple.md (partes 1 y 2) y brasas.md.
1) Calor desde las avalanchas de la pila (fórmula del config) y golpe extra en las gigantes.
2) Temperatura actual (sube y baja, multiplica la producción y el Horno) y Temperatura máxima (permanente: suma a
   la Densidad, abre el Motor, marca la Ignición). Migrá la Temperatura vieja a la máxima sin perder nada.
3) El reparto del calor reparte la Temperatura actual.
4) Brasas nuevas con Temple y vuelta rápida (mínimo 3 en la primera Fundición).
5) Visual: celdas incandescentes según la Temperatura actual y estela en avalanchas grandes, en la misma pasada de
   render de la pila (sin costo extra notable). "Reducir destellos" sin estela. Medí fps antes y después.
Tests contra sim_capa2.py. Esperá mi OK para el push. PROGRESO.md.
```

**Qué probás:** que la pila se encienda con las avalanchas y que fundir rápido dé claramente más Brasas.

### Prompt 5 — El Temple · Opus 5.5 · xhigh

```
Leé CLAUDE.md, PROGRESO.md, docs/capa2/pulido/principios.md y calor_temple.md (parte 3).
1) Modos Calentar / Enfriar: botón grande en el Motor y uno chico al lado de la pila. Al enfriar, el calor se
   descarga en la Escarcha eterna, que crece más rápido mientras lo recibe.
2) Ciclos (70 % / 30 % del equilibrio), Temple por salto, efectos del Temple y umbrales de las bifurcaciones.
3) Refrigerante (Esquirlas) y Tiro (Vidrio) como velocidades del ciclo. Escarcha eterna más temprano, según el
   config.
4) Termostato (hito 8) con umbrales configurables.
5) Visual: medidor del ciclo con el pico y el valle; la pila pasa de incandescente a escarchada al enfriar.
Tests contra sim_capa2.py. Capturas en celular y PC. Esperá mi OK para el push. PROGRESO.md.
```

**Qué probás:** que alternar se sienta como una decisión y que se entienda sin leer nada.

### Prompt 5B — El Motor como corazón de la capa · Opus 5.5 · high

```
Leé CLAUDE.md, PROGRESO.md, docs/capa2/pulido/principios.md y motor.md. Usá el skill frontend-design si lo tenés.
Convertí el Motor en la página principal de la Capa 2 con las secciones del doc: Corazón (iris, Temperatura
actual y máxima, Calentar / Enfriar, medidor del ciclo), Reparto del calor, Temple, Bifurcaciones, Flujo, Camino a
la Ignición y Qué te frena.
- PC: el iris en el centro y las secciones alrededor. Celular (390x844, 360x640): el iris arriba y las secciones
  como tarjetas deslizables, sin scroll de página.
- Las secciones de sistemas que todavía no existen no se muestran; las próximas fases agregan las suyas.
- Flujo: lee los mismos números del núcleo (test de que coinciden) y muestra de dónde viene y a dónde va cada
  moneda, con su ritmo por segundo.
- Qué te frena: reglas simples definidas en el config, máximo 2 avisos a la vez.
- Render a demanda y "Reducir destellos".
Capturas y ojo crítico: tiene que sentirse como la sala de máquinas de un horno, no como un panel de control web.
Esperá mi OK para el push. PROGRESO.md.
```

**Qué probás:** que al entrar al Motor entiendas de un vistazo cómo está tu vuelta y qué hacer ahora.

### Prompt 6 — La Óptica · Opus 5.5 · high

```
Leé CLAUDE.md, PROGRESO.md, docs/capa2/pulido/principios.md y optica.md.
Sección Óptica en el Horno con Lupa, Prisma, Espejo y Lente de hielo, sus costos y efectos del config. La Lupa se
ubica sobre un sector del Motor arrastrándola; el Espejo se apunta a un nodo de fuego desde la Red. Visual de cada
pieza con la estética de vidrio. Sumá la Óptica al Flujo y a "Qué te frena" del Motor. Hito 20 (Lupa
automática). Tests contra sim_capa2.py. Esperá mi OK para el push. PROGRESO.md.
```

### Prompt 7 — Bifurcaciones fuego o hielo · Opus 5.5 · high

```
Leé CLAUDE.md, PROGRESO.md, docs/capa2/pulido/principios.md y bifurcaciones.md.
1) Las 5 bifurcaciones con sus umbrales de Temple. En el panel del nodo, el cuadradito de fuego se parte en dos
   (llama / cristal) para elegir. Cambio gratis al fundir, con costo en Brasas a mitad de vuelta.
2) La sección Bifurcaciones del Motor (las 5 con su lado elegido y cambio rápido).
3) Fusioná los nodos repetidos (Convección + Tiro, Colada) y los nuevos Corriente térmica y Eco del temple.
   Migración: quien ya tenía esos nodos no pierde Brasas (se devuelven o se convierten).
4) Hito 30 (cambio automático según el modo).
Tests contra sim_capa2.py. Esperá mi OK para el push. PROGRESO.md.
```

### Prompt 8 — Defectos con giro · Opus 5.5 · high

```
Leé CLAUDE.md, PROGRESO.md, docs/capa2/pulido/principios.md y defectos_giro.md.
Cargas 2–3 más fuertes, carga 4 combinada con su pareja, carga 5 fundida con su regla de calor, y las recompensas
que mejoran la Óptica y el ciclo térmico. Las cargas ya completas se conservan (si cambia la regla, quedan hechas).
Con el simulador, una corrida corta para confirmar que cada carga se puede hacer cerca de cuando se abre. Visual de
las cargas combinadas y fundidas sobre la pila. Tests de cada regla. Esperá mi OK para el push. PROGRESO.md.
```

### Prompt 9 — Limpieza y pasada visual · Opus 5.5 · high

```
Leé CLAUDE.md, PROGRESO.md, docs/capa2/pulido/principios.md y limpieza.md.
Sacá el Pulido de reliquias (devolviendo Esquirlas), Relicario como pantalla resumen, Esquirla de fuego reemplazada
por Refrigerante. Después, una pasada visual de toda la Capa 2 en 390x844, 360x640 y PC: que cada pantalla muestre
cómo se conecta con las otras (por ejemplo, en el Horno se ve de dónde viene el calor). Capturas y ojo crítico: si
algo parece plantilla, todavía no está. Esperá mi OK para el push. PROGRESO.md.
```

### Prompt 10 — Auditoría y balance completo · Opus 5.5 · xhigh

```
Leé CLAUDE.md, PROGRESO.md y docs/capa2/pulido/principios.md. Auditoría del pulido: que cada moneda tenga 2
fuentes y 2 gastos reales, que no haya sistemas que se puedan ignorar, bugs, números fuera del config, guardado y
migración de partidas beta de cada etapa, rendimiento en celular. tests/balance_capa2.test.ts de punta a punta
contra ritmo.md, con los bots de control. Lista por gravedad y arreglá lo grave. Si el balance no da, NO cambies
números: buscá la diferencia con el simulador y decime. Esperá mi OK para el push. PROGRESO.md.
```

### Prompt 11 — Reabrir la Capa 2 · Sonnet 5.5 · medium

```
Leé CLAUDE.md y PROGRESO.md. Abrí la Capa 2 para todos: deja de depender de esBeta(), la puerta de la beta queda
armada pero apagada para la Capa 3. Aviso de actualización y changelog 2.0 en español e inglés, zip para itch
probado en iframe. Tests y build en verde. Esperá mi OK, push a main y confirmame cuando esté publicado.
```

**Si en algún prompt Claude Code dice que falta algo de las fases originales** (por ejemplo, la Fusión del Infinito o la Ignición todavía no están), primero terminá esa fase con la Guía Capa 2 y después volvé acá.
