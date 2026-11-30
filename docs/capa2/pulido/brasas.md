# Pulido · Las Brasas, de nuevo

Reemplaza en parte la fórmula de [../fundicion.md](../fundicion.md). Se conserva la fórmula de potencia actual (la exponencial 10^((log10 C − 308)/50) del pulido original se descartó: con ella una sola vuelta terminaba la capa) y se le suman Temple y vuelta rápida:

```latex
\text{Brasas} = \max\left(3_{\text{1.ª}},\ \left\lfloor M_B \cdot \left(\frac{\log_{10} C}{308}\right)^{q} \cdot \sqrt{1 + \text{Temple}} \cdot V \right\rfloor\right)
```

- **M_B, q y el freno de la Fusión del Infinito**: como hoy (M_B = (1 + Crisol) × 1,002^cargas × Facetas; q = 5,2, ×1,387 con Fusión).
- **V (vuelta rápida)** = 60 / minutos de la vuelta, entre ×1 y **×3**; antes de la Fusión del Infinito, **×1** (con los hitos 4–5 las vueltas de antes de la Fusión duran ~40 s). Calibrado 2026-11-29.
- **Freno de los Cristales pasado el tope** (Fusión del Infinito): ^**0,55** (antes 0,757). Con 0,757, Temple y V, todo lo de después de la Fusión se compraba en 1 h.
- **La primera Fundición de la partida da al menos 3 Brasas**, para comprar algo que se sienta.
- Las cargas de Defectos siguen dando Brasas una sola vez (2, 3, 7, 14).
- Fundición automática "multiplicar mis Brasas" y "apenas llegás" siguen igual; el bot tiene en cuenta V.
- **En el juego (fase 4, 2026-11-30):** `brasasAlFundir` y `vueltaRapida` en `src/core/fuego.ts` (V con `fuego.vuelta`, Fusión = Ruptura de fuego); Temple guardado en `fuego.temple` (lo sube la fase 5). Contra el sim en `tests/fuego.test.ts` (`balance/ref_capa2.py`).
- La Temperatura de equilibrio sigue saliendo de las Brasas totales ([calor_temple.md](calor_temple.md)), así que más Brasas = techo más alto.
