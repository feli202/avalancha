## Endgame: cuatro mecánicas nuevas

**Las cuatro llegan en el último tercio de la capa, cada una con un metal de transición (o el Potasio), y cada una toca al menos dos sistemas que ya existen.** Las elegimos porque no las vimos en otros incrementales.

### Criticalidad (Potasio)

- Es la ciencia real de la pila de arena: las avalanchas siguen una **ley de potencia**, muchas chicas y alguna gigante rarísima.
- Un **Sismógrafo** registra cada avalancha en un gráfico en vivo. Las mejoras suben la probabilidad de las gigantes.
- **Las gigantes dan recompensas desproporcionadas:** Masa solar extra en la vuelta y, si pasan dentro del Vacío, cuentan doble para los Radianes.
- Con el Cromo, el Sismógrafo avisa unos segundos antes de cada gigante, para soltar el tiempo guardado justo ahí.

**Cómo quedó** (`criticalidad.ts`, `core/criticalidad.ts`, constantes en `criticalidad` del config):

- **Sin azar:** la espera entre gigantes varía de una a otra con una secuencia fija, y en promedio es una cada 14 min. Cada nivel de **Más gigantes** suma una vez ese ritmo: 14:00 → 7:00 → 4:40.
- **Una gigante es de 100.000 derrumbes o más.** Afuera multiplica la Masa solar de la vuelta; adentro del Vacío suma el doble, pero a los Radianes de la visita. No se guarda para la vuelta siguiente.
- **El papel** es lo que hay que atender: entran 3 gigantes, y lleno, las que siguen no dan nada. Lo cambian el botón, el Colapso y entrar o salir del Vacío. Con el Cromo se compra el **Rollo continuo** (se cambia solo).
- **El Sismógrafo** (`pantallas/Criticalidad.svelte`, `render/sismo.ts`) tiene su propia pila de radio 40, de verdad, con la geometría que tengas: anota cada grano y cuenta las avalanchas por tamaño. La recta usa el exponente medido en `balance/avalanchas_capa4.mjs` (≈ 0,3). Las gigantes son las de la economía y se marcan en el color de la estrella.

### Antiarena (Escandio)

**En una frase: es la pila al revés.** Un grano suma y empuja hacia afuera; un antigrano resta y tira hacia adentro.

- **El antigrano:** cuando cae sobre una celda, le saca un grano. Si una celda queda “en negativo”, se derrumba al revés: les pide un grano a sus 4 vecinas. Eso es una **implosión**, una avalancha que se mueve hacia adentro y se ve como una onda oscura que se cierra.
- **Para qué sirve, primero:** el centro de la pila está lleno por el Pozo gravitatorio. Una implosión lo vacía, el Pozo se recarga antes y la pila queda lista para una avalancha gigante. Decisión: guardar el centro lleno (más tiempo) o vaciarlo (más avalanchas).
- **Para qué sirve, después: Rebobinar.** Al colapsar, la estrella guarda un “eco” de la vuelta. Al empezar la siguiente, podés gastar antigranos para rebobinar ese eco y arrancar con un porcentaje del progreso de la vuelta anterior (5 %, con mejoras hasta 40 %). **El porcentaje es de los órdenes de magnitud de las Brasas**, no de las Brasas: 40 % de 10^10 son 10^4. Con el 40 % de las Brasas en sí se recuperaba casi toda la Temperatura y las vueltas duraban segundos.
- **De dónde salen los antigranos:** de las implosiones mismas (cada una devuelve un poco) y de las avalanchas gigantes de la Criticalidad.
- **Visual:** los antigranos son puntos negros con borde brillante; las implosiones son ondas oscuras sobre la estrella.

**Cómo quedó** (`antiarena.ts`, constantes en `antiarena` del config):

- **Cuentas:** una gigante anotada deja 4 antigranos. Una implosión cuesta 12 y devuelve 2, así que ninguna cadena se paga sola. Rebobinar cuesta 6.
- **Implosionar:** vacía el centro por 60 s. En ese rato no se guarda tiempo ni se puede implosionar de nuevo. El Pozo empieza otro pulso y la próxima gigante cae a los 3 s.
- **Adentro del Vacío** el Pozo está en pausa y la implosión no lo toca: solo trae la gigante, que ahí cuenta doble.
- **Rebobinar:** una vez por vuelta, en cualquier momento. Antes de la primera Fundición las Brasas las suma ella; después llegan en el acto. Empieza en ^0,05 y con **Más atrás** llega a ^0,40.
- **Automática (Manganeso):** rebobina apenas puede e implosiona solo con lo que sobra para la próxima rebobinada, siempre afuera. Adentro decide el jugador.
- **La pantalla** (`pantallas/Antiarena.svelte`) usa la regla de verdad: sacar granos es soltarlos en la pila dada vuelta (`PilaGeo.invertir`).
- **Tests:** `tests/capa4_criticalidad.test.ts` y los números contra el simulador en `tests/capa4_sim.test.ts`. Capturas y control: `node scripts/capturas-criticalidad.mjs`.

### Materia oscura (Vanadio)

- Un recurso que **nunca se muestra como número**. Solo se deduce por sus efectos: los planetas giran más rápido de lo que deberían.
- Se invierte “a ciegas” en detectores, y los detectores dan pistas: velocidades de órbita, curvas de rotación. Leer las pistas bien es la habilidad.
- Afecta la gravedad: fortalece el Pozo (× (1 + 0,04 · nivel)) y las resonancias (× (1 + 0,1 · nivel)).

**Cómo quedó** (`oscura.ts`, `core/universo.ts`, constantes en `oscura` del config):

- **Está en nubes, de a una**, a un radio escondido entre 1,3 y 7,3 UA (secuencia fija, sin azar). El Telescopio junta lo que tiene adelante: apuntando justo, una nube se vacía en 15 min; a 0,6 UA de distancia, rinde poco más de un tercio. Vaciada, la siguiente está en otro lado. Apuntar es gratis.
- **La pista es la curva de rotación** (`pantallas/Oscura.svelte`): la velocidad de cada órbita contra la que daría la estrella sola. Donde las mediciones saltan por encima de la punteada, empieza una nube; si acertaste, el salto se achica. Los planetas también miden, donde los tengas.
- **Detectores** (Masa solar): 4 mediciones más y menos error por nivel, y junta más rápido. Con el Manganeso, **Seguimiento** apunta solo.
- **El nivel** es 0,4 · √(lo juntado) y no aparece en ningún lado, ni en la Ayuda. El Colapso no lo reinicia. Adentro del Vacío no se junta.

### Expansión del universo (Manganeso)

- La grilla **se expande** con el tiempo y aparecen celdas nuevas en el borde.
- Lo lejano rinde menos (**corrimiento al rojo**: el borde de la pila se ve rojizo), pero hay mucho más espacio para avalanchas.
- **También agranda la pila del Vacío:** es lo que trae los dígitos 6 y 7 (3,141592 y 3,1415926), entre el Manganeso y el Hierro.
- Se mejora con la **constante de Hubble**. La geometría Radial aprovecha mejor la expansión, y las órbitas de los planetas se agrandan solas.

**Cómo quedó** (`core/universo.ts`, constantes en `expansion` del config):

- **Cuentas:** el corrimiento del borde es z = segundos de la vuelta / 60 y una celda a z rinde 1 / (1 + z). La suma es un logaritmo: crece siempre y cada vez menos. **Hubble** la multiplica y con la Radial rinde ×1,5. Suma en la Temperatura y agranda la pila del Vacío. El Colapso la vuelve a cero.
- **La grilla de la Arena arranca más chica y crece hasta el tamaño de siempre** (radio ×1,5; 513 × 513 celdas), en vez de pasarse: así no pide más memoria ni más cuadros que antes. Lo que crece después cuenta, pero no se dibuja, y la pantalla lo dice.
- **El borde enrojece** en la Arena y en su pantalla (`pantallas/Expansion.svelte`) según lo que rinde cada celda.
- **Las órbitas** se agrandan igual que la grilla y juntan más Polvo. El período no cambia, para que las resonancias no se rompan solas.
- **Tests de las dos:** `tests/capa4_universo.test.ts`, `tests/grillas_borde.test.ts` y los números contra el simulador en `tests/capa4_sim.test.ts`. Capturas y control: `node scripts/capturas-universo.mjs`.

Cada una arranca manual y tiene su automatización más adelante, ganada con mejoras propias.
