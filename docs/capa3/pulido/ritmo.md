# Pulido · Ritmo nuevo (10–12 h activas)

Reemplaza en parte la tabla de [../ritmo_balance.md](../ritmo_balance.md). El cambio grande: **la Escarcha eterna llega temprano** (es la mitad fría del Temple; hoy llega a las ~3:52, se adelanta bajando el precio de Frío) y cada 30–45 minutos aparece algo nuevo durante las primeras 6 horas.

| Hora | Qué pasa |
|---|---|
| 0:00 | Primera Fundición (≥ 3 Brasas), hito 1: autocomprador de la Red. Memoria eterna |
| ~0:45 | Fundiciones 2–3 (autocomprador de Estratos). El Horno: aparece la Temperatura actual y el primer Vidrio. La pila incandescente |
| ~1:15 | Escarcha eterna: empieza el Temple a mano (Calentar / Enfriar) |
| ~1:45 | Temple 5: primera bifurcación. Lupa |
| ~2:00 | Fundición automática (hito 4) |
| ~2:30 | DESBORDE. Prisma. Hito: cada vuelta arranca con 1e50 |
| ~3:30 | METAMORFOSIS. Fallas: cargas 2–3 de los Defectos 1–4 |
| ~4:00 | Termostato. Temple 40 |
| ~5:00 | Fusión del Infinito (pasar 1e308). Espejo. INERCIA ETERNA |
| ~6:00 | Cargas 4 combinadas |
| ~7:30 | Temple 150. Lente de hielo. Fallas profundas |
| ~9:00 | Cargas 5 fundidas; vueltas de 3–5 min |
| 10–12 h | Ignición a 5.778 K de Temperatura máxima |

## Reglas del simulador

- ±30 min por hito.
- Ninguna fuente pesa más del 40 % (hoy en el núcleo la Presión llega a 48,7 %).
- Nunca más de 30 min activos sin algo nuevo (hoy el hueco de la 1.ª vuelta es de ~56 min; los hitos 1–3 y el Horno temprano lo tienen que cerrar).
- **El Temple tiene que valer la pena:** un bot que nunca enfría llega a la Ignición al menos un 40 % más tarde que uno que cicla bien.
- **Bifurcaciones:** en cada una, los dos lados ganan en algún momento de la capa (bot de control que siempre elige fuego).
- Las cantidades de Fundiciones de los hitos se calibran acá (ver [hitos_autocompradores.md](hitos_autocompradores.md)).
- Calibrar con `python balance/tune_capa3.py` sin tocar el config; recién cuando entra, escribir el config y reemplazar los puntos de partida de estos docs. Si no entra, frenar y proponer cambios de diseño.
- **Excepción aceptada (2026-11-29):** la 2.ª vuelta (la de transición desde la Capa 2) queda fuera de la regla del 40 %: Presión 47,5 %, heredada de la partida de fin de Capa 2 (la Escarcha eterna arranca con el espesor bajo del momento de la compra).

## Con las recompensas de los logros (2026-12-23)

`python balance/sim_capa3.py`: **24/25** hitos en rango (fuera El Horno, 0:08 contra 0:45, como antes); Ignición 10:03; segunda Fundición 0:46; hueco máximo 17 min; el bot que nunca enfría llega ×1,45 más tarde y el de siempre fuego ×1,10 (10:59); las 5 bifurcaciones ganan los dos lados. En el núcleo (`npm run test:capa3`): **23/25** (fuera El Horno 0:06 y Vueltas de 3–5 min 9:58), Ignición 10:14, hueco 24,8 min. La fuente más pesada sigue pasada del 40 %: Cauce 52 % sobre el final (55 % en el núcleo). Para compensar subieron los precios de los nodos de fuego y del Horno, bajó el Temple por ciclo (0,45 → 0,41) y subieron las metas de las cargas 4 y 5. Fusión del Infinito quedó en 3.000 (1.500 con Sin límites) y Anillo de hielo da ÷1e25 al anillo 3: se gana al final de Cristalización, así que acorta la primera vuelta de Fuego sin tocar la capa anterior.

## Calibración (2026-11-30, `python balance/sim_capa3.py`)

25/25 hitos en rango; Ignición 11:02; hueco máximo 26 min; fuente más pesada bajo el 40 % salvo la 2.ª vuelta (excepción de arriba); el bot que nunca enfría llega ×1,45 más tarde (> 15:57) y el de siempre fuego ×1,14 (12:31); las 5 bifurcaciones ganan los dos lados. Espejo 5:23 (se abre con la Fusión del Infinito, [optica.md](optica.md)); cargas 5 de 8:34 a 9:40 y vueltas ≤ 5 min desde las 9:27 (k_x por Defecto, [defectos_giro.md](defectos_giro.md)). Tabla completa en `PROGRESO.md`.

**Ya no vale del todo (auditoría, 2026-12-01).** Los precios que el simulador pisaba con `pulido.sobre` pasaron a `red_fuego` (`sobre` vacío): `npm run test:capa3` da 22/25 (Ignición 11:58; fuera El Horno 0:14, Cargas 4 5:12, Vueltas ≤ 5 min 10:24) y el simulador 21/25 (Ignición 11:25; fuera Fusión 5:38, Espejo 5:41, Cargas 4 5:24, Vueltas 9:52), corrido desde que entró "Fallas carga 1 permanente" de `master`. Falta recalibrar con `tune_capa3.py`. Detalle en `PROGRESO.md`.
