# Pulido de la Capa 2 · Principios

Leer antes de cada prompt del pulido. El pulido completo original está en `archivo/PULIDO_CAPA2.md` (no leerlo salvo pedido).

**Por qué:** después de la primera vuelta la Capa 2 es comprar nodos en fila, la Temperatura sube sola, el fuego y el hielo no se tocan, el Vidrio solo sirve para el Horno y la pila no participa. El pulido la rehace alrededor de una idea: **todo se entrelaza**. Todo va detrás de `esBeta()` (la 2.1 ya la volvió a cerrar).

## Los 7 principios

1. **Toda moneda tiene al menos 2 fuentes y 2 gastos**, y por lo menos uno de cada uno viene de otro sistema ([mapa.md](mapa.md)).
2. **Toda mecánica nueva toca al menos 2 sistemas viejos.** Nada de "× a lo mismo" aislado.
3. **Una decisión real por vuelta:** cuándo calentar y cuándo enfriar, fuego o hielo en cada bifurcación, dónde va la Lupa. Si se puede configurar una vez y olvidar, no es una decisión (salvo cuando ya se desbloqueó su automático).
4. **La pila está en el centro:** las avalanchas mueven la economía del fuego, y se ve.
5. **Primero manual, después automático:** cada mecánica activa tiene su automatización más adelante, ganada, nunca regalada.
6. **Fuego contra hielo** es el tema de la capa: casi todo tiene su lado caliente y su lado frío.
7. **Simulador primero** (`balance/sim_capa2.py` → `docs/capa2/pulido/` → código), y ninguna fuente pesa más del 40 % de la producción.

## Reglas al implementar

- **No pisar lo que ya existe.** Lo hecho en las fases 1–11 y después (WebGL del Motor, colores de sectores, control circular, Fundir en la Arena, autocomprador de Estratos, `redConFuego`, logros, etc.) se conserva y se conecta. Este pulido ya está adaptado a eso (acordado el 2026-11-29).
- Los números del pulido son **puntos de partida**: los fija el simulador (prompt 2) y viven solo en `balance/config_capa2.json`.
- **Nombres:** *Temple* es lo nuevo (ciclos caliente → frío). La mejora del Horno que se llamaba *Templado* pasa a llamarse **Recocido**. *Templanza* (Escarcha) queda.
- Cada cambio de guardado lleva migración y test, también para partidas beta de cualquier etapa. Nadie pierde Brasas, Vidrio ni Esquirlas: lo que se saca se devuelve.
- Una conversación nueva por prompt; leer solo el archivo de `pulido/` que nombra.
- Antes de cada push: decir cómo probarlo en local y esperar el OK.
