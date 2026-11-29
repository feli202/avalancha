# Pulido · Las Brasas, de nuevo

Reemplaza en parte la fórmula de [../fundicion.md](../fundicion.md). Se conserva la fórmula de potencia actual (la exponencial 10^((log10 C − 308)/50) del pulido original se descartó: con ella una sola vuelta terminaba la capa) y se le suman Temple y vuelta rápida:

```latex
\text{Brasas} = \max\left(3_{\text{1.ª}},\ \left\lfloor M_B \cdot \left(\frac{\log_{10} C}{308}\right)^{q} \cdot \sqrt{1 + \text{Temple}} \cdot V \right\rfloor\right)
```

- **M_B, q y el freno de la Fusión del Infinito**: como hoy (M_B = (1 + Crisol) × 1,002^cargas × Facetas; q = 5,2, ×1,387 con Fusión).
- **V (vuelta rápida)** = 60 / minutos de la vuelta, entre ×1 y ×10: una vuelta de 6 minutos da 10 veces más que una de una hora. Ojo: antes de la Fusión el bot hoy hace vueltas de 1,5–2 min para juntar M_B. Si con V el simulador da vueltas de 1 minuto o menos, V se frena antes de la Fusión (lo decide el prompt 2).
- **La primera Fundición de la partida da al menos 3 Brasas**, para comprar algo que se sienta.
- Las cargas de Defectos siguen dando Brasas una sola vez (2, 3, 7, 14).
- Fundición automática "multiplicar mis Brasas" y "apenas llegás" siguen igual; el bot tiene en cuenta V.
- La Temperatura de equilibrio sigue saliendo de las Brasas totales ([calor_temple.md](calor_temple.md)), así que más Brasas = techo más alto.
