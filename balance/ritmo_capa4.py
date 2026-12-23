"""Chequeo de costos y ritmo de la Capa 4 contra docs/capa4/ritmo.md (valores propios, de partida).

Modelo: los hitos (elemento o mecanica) se desbloquean a una hora fija (ritmo.md); cada Colapso da
M_COL = floor(k^3) Masa solar (k = Tmax / T_req, el margen con el que pasa el requisito); el elemento Z cuesta
c(Z) Masa solar. Chequea: 1) hasta cada hito, la Masa acumulada alcanza para lo que ya se desbloqueo;
2) hay menos de 40 min entre hitos despues de la primera vuelta; 3) el k minimo para pagar todo.
    python ritmo_capa4.py
"""
import json, math, os
HERE = os.path.dirname(os.path.abspath(__file__))
L4 = json.load(open(os.path.join(HERE, 'config_capa4.json'), encoding='utf-8'))
R = L4['ritmo']
# hora de hito (min) y nombre, segun ritmo.md. Colapsos: 1 a 3 h, vueltas despues segun duracion.
D1 = R['dur_primera_vuelta_min']; F = R['factor_vuelta']; DMIN = R['dur_min_vuelta_min']
def dur_vuelta(n):  # duracion de la vuelta n (n = 1 es la primera), minutos
    return DMIN + (D1 - DMIN) * F ** (n - 1)
COLAPSOS = []
t = 0.0
for n in range(1, R['colapsos_totales'] + 1):
    t += dur_vuelta(n); COLAPSOS.append(t)
def colapsos_hasta(m):
    return sum(1 for c in COLAPSOS if c <= m)
def costo(z):  # Masa solar del elemento z (1..26); H y He cuestan 0 (gratis)
    if z == -1: return R['costo_mecanica']  # mecanica (sin elemento)
    return 0 if z <= 2 else math.floor(R['costo_base'] ** (z - 3))
HITOS = [(int(round(h * 60)), z, nombre) for h, z, nombre in R['hitos']]

def chequear(k):
    M_COL = math.floor(k ** 3)
    ok = True; fila = []; acum_cost = 0
    for m, z, nombre in sorted(HITOS):
        masa = colapsos_hasta(m) * M_COL
        acum_cost += costo(z)
        pasa = masa >= acum_cost
        ok &= pasa
        fila.append((m, z, nombre, masa, acum_cost, pasa))
    return ok, fila

def k_minimo():
    k = 1.0
    while not chequear(k)[0]:
        k += 0.05
        if k > 200: return None
    return round(k, 2)

if __name__ == '__main__':
    print(f'Colapsos hasta 20 h: {colapsos_hasta(20 * 60)}  (primer Colapso a {COLAPSOS[0]:.0f} min)')
    k = k_minimo()
    print(f'k minimo para pagar el ritmo: {k}  (M_COL = {math.floor(k ** 3)} Masa por Colapso)')
    ok, fila = chequear(k)
    print(' hora   Z  hito                  masa   costo_acum  ok')
    for m, z, nombre, masa, c, p in fila:
        print(f'{m // 60:2d}:{m % 60:02d}  {z:2d}  {nombre:20s} {masa:9d} {c:11d}  {"si" if p else "NO"}')
    hitos_min = sorted(m for m, _, _ in HITOS)
    gaps = [(b - a, a) for a, b in zip(hitos_min, hitos_min[1:])]
    grandes = [(g, a) for g, a in gaps if g > 40 and a >= R['primera_vuelta_fin_min']]
    print('huecos > 40 min despues de la primera vuelta:', grandes or 'ninguno')
    print('k a Colapso 30 (Tmax = k * T_req):', k, 'x', f"{5778 * 1.4 ** 29:.2e} K")
