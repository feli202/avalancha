## Entrada y Colapso

**Cada vuelta de la Capa 4 recorre las tres capas anteriores y termina con un Colapso, que da Masa solar; cada Colapso pide más temperatura que el anterior, así la capa escala de forma controlada.** La primera vuelta dura unas 3 h; la química las va acortando hasta 5–10 min al final.

### La entrada (una sola vez)

- Después de la cinemática de la Ignición, la pila en plasma se encoge hasta ser una estrella en un fondo negro. Aparece la Capa 4 en la barra lateral.
- **Reinicio grande:** se reinicia todo lo de las Capas 1–3, incluido lo permanente de Fuego (Brasas, Temple, nodos de fuego, Vidrio, Óptica, hitos de Fundición, Automatización). Se conservan los logros (con sus recompensas), los aspectos y las estadísticas.

### La Gravedad: el empuje base, visible

- Para que rehacer las capas no sea un castigo, la estrella da **Gravedad**: un empuje a todo lo de las Capas 1–3. Arranca en producción ^1,05 y crece con la Masa solar total (punto de partida: ^(1 + 0,05 · log10(1 + Masa solar total))).
- **Se ve en la pantalla del Colapso:** la estrella en el centro curva el espacio como una tela que se hunde, y desde el pozo salen líneas de luz hacia cada sistema que potencia, cada una con su número: Arena ^1,05, Cristales ×, Brasas ×, Temperatura actual ×, Vidrio ×. Cuando la Gravedad sube, el pozo se hunde más y las líneas brillan más.
- Al tocar una línea, un desglose de cuánto aporta la Gravedad a ese sistema.

### El Colapso

- **Requisito que sube:** el Colapso número n pide llegar a una temperatura cada vez más alta en la vuelta (punto de partida):

```latex
T_{\text{req}}(n) = 5778 \cdot 1{,}4^{\,\min(n,30)-1} \cdot 1{,}05^{\,\max(0,\,n-30)}\ \text{K}
```

- Después del Colapso 30 el requisito sube solo ×1,05 por Colapso (antes subía ×1,4 sin tope, y a las ~110 vueltas de la capa pedía 10^17 K). Así el primero es la Ignición (5.778 K) y hacia el Colapso 30 se pide del orden de 10^8 K, las temperaturas reales de los núcleos estelares que queman helio y carbono. La capa crece, pero cada paso hay que ganarlo.
- **Masa solar al colapsar** (punto de partida): una estrella más caliente es más masiva, igual que en la realidad. Pasar el requisito con margen da más.

```latex
\text{Masa solar} = \left\lfloor M_{MS} \cdot \left(\frac{T_{\max}}{T_{\text{req}}(n)}\right)^{3} \right\rfloor
```

- **Qué reinicia el Colapso:** todo lo de las Capas 1–3 de esa vuelta. **Qué es permanente:** Masa solar, Gravedad, elementos de la tabla, Radianes, dígitos de π, geometrías, planetas y todo lo de endgame.
- **Colapso automático:** muy tarde, con el Cromo (elemento 24).
- **Visual:** la estrella se encoge hacia adentro, un destello blanco y vuelve a nacer un grano en el centro.
