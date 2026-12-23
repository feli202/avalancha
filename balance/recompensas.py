"""Recompensas de los logros (config_capaN.json -> recompensas), igual que src/core/recompensas.ts.

Cada logro: {efecto: valor}. Efectos con el mismo nombre se juntan: los que terminan en _x y los `entre.*` (divisor de Brasas)
se multiplican; el resto (incluidos los `div.*`, ordenes de magnitud que se restan al precio) se suma.
"""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
R = {}
for n in (1, 2, 3): R.update(json.load(open(os.path.join(HERE, f'config_capa{n}.json'), encoding='utf-8')).get('recompensas', {}))
CAPA = {n: list(json.load(open(os.path.join(HERE, f'config_capa{n}.json'), encoding='utf-8')).get('recompensas', {})) for n in (1, 2, 3)}
def por(k): return k.endswith('_x') or k.startswith('entre.')
class Bonos(dict):
    """lo que dan los logros conseguidos: b['densidad'] = 0 sin ninguno (1 en los que multiplican)"""
    def __missing__(s, k): s[k] = 1 if por(k) else 0; return s[k]
def bonos(tiene):
    b = Bonos()
    for l in tiene:
        for k, v in R.get(l, {}).items():
            if k[0] != '_': b[k] = b[k] * v if por(k) else b[k] + v
    return b
