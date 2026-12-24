## Entrada y Colapso

**Cada vuelta de la Capa 4 recorre las tres capas anteriores y termina con un Colapso, que da Masa solar; cada Colapso pide más temperatura que el anterior, así la capa escala de forma controlada.** La primera vuelta dura unas 3 h; la química las va acortando hasta 5–10 min al final.

> **Implementado (prompt 4, 2026-12-23, detrás de la beta).** Fórmulas en `src/core/gravedad.ts` (lo que potencia las Capas 1–3) y `src/capas/capa4/colapso.ts` (requisito, Masa solar, entrada y Colapso); constantes solo en `balance/config_capa4.json` (`colapso`, `gravedad`, `parte_blanda`). Al final, "Cómo quedó en el juego".

### La entrada (una sola vez)

- Después de la cinemática de la Ignición, la pila en plasma se encoge hasta ser una estrella en un fondo negro. Aparece la Capa 4 en la barra lateral.
- **Reinicio grande:** se reinicia todo lo de las Capas 1–3, incluido lo permanente de Fuego (Brasas, Temple, nodos de fuego, Vidrio, Óptica, hitos de Fundición, Automatización). Se conservan los logros (con sus recompensas), los aspectos y las estadísticas.

### La Gravedad: el empuje base, visible

- Para que rehacer las capas no sea un castigo, la estrella da **Gravedad**: un empuje a todo lo de las Capas 1–3. Arranca fuerte y crece con la Masa solar total M (calibrado con `balance/sim_capa4.py`; con ^1,05 al arrancar, el primer Colapso no llegaba a las 3 h):

| Sistema | Al entrar | Con 1.000 de Masa solar (tope) |
| --- | --- | --- |
| Arena (producción) | ^2 | ^2,15 |
| Cristales | ^3,1 | ^4,15 |
| Brasas | ×4 | ×32 |
| Temperatura del Núcleo | ×1 | ×(1 + M)^0,05, sin tope |
| Vidrio | ×1 | ×(1 + M)^0,5, sin tope |

- **Lo de las capas de abajo tiene tope:** si la Gravedad siguiera empujando Arena, Cristales y Brasas, el bucle Energía → Cristales → Brasas → calor → Energía se dispara y las vueltas duran segundos. Pasados los 1.000 de Masa solar solo crecen la Temperatura del Núcleo y el Vidrio.
- **Tope blando de la Arena:** en la Capa 4, cada fuente de la producción que pasa de 10^30.000 crece con exponente 0,2. Hace falta por lo mismo, y además evita que Colores y Cauce tapen a las demás.
- **Se ve en la pantalla del Colapso:** la estrella en el centro curva el espacio como una tela que se hunde, y desde el pozo salen líneas de luz hacia cada sistema que potencia, cada una con su número: Arena ^2, Cristales ^3,1, Brasas ×4, Temperatura del Núcleo ×, Vidrio ×. Cuando la Gravedad sube, el pozo se hunde más y las líneas brillan más.
- Al tocar una línea, un desglose de cuánto aporta la Gravedad a ese sistema.

### Dos temperaturas

- **La del Fuego** es la de la Capa 3 y se rehace en cada vuelta. **La del Núcleo** = la del Fuego × todo lo que comprime la estrella (Gravedad, geometrías, planetas, Pozo, Nebulosa, nivel estelar, luz…). El requisito del Colapso y las mínimas de los elementos miran la del Núcleo.
- Los multiplicadores de la Capa 4 actúan ahí y en la velocidad de fusión, no en la producción: un ×5 sobre 10^1.000 no se nota, y sobre la Temperatura sí.

### El Colapso

- **Requisito que sube:** el Colapso número n pide llegar a una Temperatura del Núcleo cada vez más alta en la vuelta:

```latex
T_{\text{req}}(n) = 5778 \cdot 1{,}4^{\,\min(n,24)-1} \cdot 1{,}05^{\,\max(0,\,n-24)}\ \text{K}
```

- Después del Colapso 24 el requisito sube solo ×1,05 por Colapso: es lo que baja las vueltas del final a 4–13 min (con el corte en 30, entre las 14 y las 18 h duraban 20–40). El primero es la Ignición (5.778 K), hacia el Colapso 24 se pide 1,3·10^7 K (como el centro del Sol) y el último de la capa, cerca del 55, unos 6·10^7 K. La capa crece, pero cada paso hay que ganarlo.
- **Masa solar al colapsar:** una estrella más caliente es más masiva, igual que en la realidad. Pasar el requisito con margen da más.

```latex
\text{Masa solar} = \left\lfloor 30 \cdot \left(\frac{T_{\max}}{T_{\text{req}}(n)}\right)^{2} \cdot \left(\frac{T_{\text{req}}(n)}{5778}\right)^{1{,}2} \right\rfloor
```

- El segundo factor hace que cada Colapso nuevo pague más que el anterior. Solo con el margen (T máx / T req), cada Colapso pagaba casi lo mismo y los elementos caros no llegaban.
- **Qué reinicia el Colapso:** todo lo de las Capas 1–3 de esa vuelta. **Qué es permanente:** Masa solar, Gravedad, elementos de la tabla, Radianes, dígitos de π, geometrías, planetas y todo lo de endgame.
- **Colapso automático:** muy tarde, con el Cromo (elemento 24).
- **Visual:** la estrella se encoge hacia adentro, un destello blanco y vuelve a nacer un grano en el centro.

### Cómo quedó en el juego

- **Entrar es un botón, no algo que pasa solo:** en la beta, la placa de la Capa 4 que sale después de la Ignición tiene "Encender la estrella". Una pregunta dice qué se reinicia, qué queda y qué da la Gravedad. Antes de entrar se guarda una copia de la partida (Ajustes → Partida → Respaldos automáticos, `avalancha.copia.antesDeLaCapa4`); si no se puede escribir la copia, no entra. Sin la marca de beta sigue "Próximamente".
- **Qué se reinicia** está en `src/core/reinicios.ts` (`entrada` y `colapso`). La entrada conserva logros, tiempo, granos totales y mejor corrida; los aspectos van en los ajustes. El Colapso conserva además la estrella, la Automatización elegida y la regla de las reliquias: es configuración, no progreso, y volver a armarla en cada vuelta sería castigo.
- **El primer Colapso pregunta; los siguientes, no.**
- **Cristales del primer Infinito de cada vuelta:** los normales, igual que el simulador (no los 10 fijos de la primera partida).
- **Temperatura del Núcleo** = la máxima de la vuelta × la Gravedad del canal T. Es la que cuenta para el requisito y la Masa solar; al lado va la de ahora.
- **Tope blando de la Arena:** por fuente, desde 10^30.000, solo con la estrella encendida. En el desglose de la Velocidad sale como "Tope de la Capa 4".
- **Colapso automático:** aparece en Automatización con el Cromo, con dos modos: “Apenas llegás” y “Multiplicar mi Masa solar ×N”. El N arranca en `colapso.auto_x` (×2, a elección de quien juega; el simulador no lo usa: colapsa apenas puede).
- **Pantalla** (`pantallas/Colapso.svelte`): tocar una línea abre su desglose (al encender, por tu Masa solar, ahora, después del próximo Colapso, hasta dónde crece). La regla de abajo muestra 30 Colapsos y corre con ellos. Las dos cinemáticas (entrada 7 s, Colapso 3,6 s) se dibujan ahí mismo; con "Reducir movimiento" son un fundido de 0,9 s (el Colapso, también con "Ahorrar batería"). El destello blanco del Colapso es tenue con "Reducir destellos".
- **Los shaders se compilan mientras se lee la placa de entrada** (`calentar` en `render/gl.ts`): si no, la primera vez la cinemática arrancaba con unos 2 s trabada.
- **Tests:** `tests/capa4_sim.test.ts` compara el juego con el simulador (mismo estado → misma Masa solar, misma Gravedad y mismo requisito; los valores salen de `python balance/ref_capa4.py`, que hay que volver a correr si cambia el config) y `tests/capa4.test.ts` cubre reinicios, guardado, partidas viejas y la copia. Recorrido con capturas: `node scripts/capturas-colapso.mjs [url] [carpeta] [pc|celu]`, con `npm run dev` abierto; salen en `capturas/capa4_colapso/` (en el repo, las principales en JPG).
