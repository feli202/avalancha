"""Simulador de la Capa 4 (Vacio) de Avalancha. Primera parte: Colapso, Masa solar y Gravedad (docs/capa4/colapso.md).

    python sim_capa4.py   -> chequeos contra los numeros que dan los docs (asserts) y una tabla de Colapsos

Pendiente (no hay constantes en los docs todavia): costos de los 26 elementos, velocidad de fusion del Nucleo,
crecimiento de la temperatura, bots de control y tramposos, tabla contra docs/capa4/ritmo.md.
Constantes: config_capa4.json. Todo numero grande en log10.
"""
import json, math, os

HERE = os.path.dirname(os.path.abspath(__file__))
L4 = json.load(open(os.path.join(HERE, 'config_capa4.json'), encoding='utf-8'))
COL = L4['colapso']

def t_req(n):
    """Temperatura pedida por el Colapso n (1 = Ignicion): T_req(n) = 5778 * 1,4^(min(n,30)-1) K, y x1,05 por Colapso despues del 30."""
    base = COL['T_ignicion'] * COL['factor_T'] ** (min(n, COL['tope_factor_n']) - 1)
    return base * COL['factor_T_tras_tope'] ** max(0, n - COL['tope_factor_n'])

def masa_solar(n, t_max):
    """Masa solar que da el Colapso n con temperatura maxima t_max: floor(M_MS * (t_max / T_req)^3)."""
    ratio = t_max / t_req(n)
    if ratio < 1:
        return 0
    return math.floor(COL['M_MS'] * ratio ** COL['exp_masa'])

def gravedad(masa_total):
    """Exponente de produccion de la Gravedad: 1 + 0,05 * log10(1 + Masa solar total)."""
    return 1 + COL['grav_k'] * math.log10(1 + masa_total)

def chequeos():
    # El doc dice que el Colapso 30 pide del orden de 10^8 K
    l = math.log10(t_req(30))
    assert 7.9 < l < 8.1, l  # Colapso 30 = 1e8 K
    assert t_req(1) == COL['T_ignicion']
    # Pasar el requisito con margen da mas: la masa crece con T_max / T_req
    assert masa_solar(5, 2 * t_req(5)) > masa_solar(5, 1.1 * t_req(5))
    # Sin masas la Gravedad da ^1,00, y no ^1,05 como dice el texto del doc (ver arte.md y PROGRESO)
    assert abs(gravedad(0) - 1.0) < 1e-12

if __name__ == '__main__':
    chequeos()
    print('chequeos OK')
    print(' n   T_req (K)       log10')
    for n in (1, 2, 5, 10, 20, 30):
        print(f'{n:2d}   {t_req(n):12.3e}   {math.log10(t_req(n)):6.2f}')
    print('Gravedad con 0 / 10 / 100 / 1000 masas solares:',
          ', '.join(f'^{gravedad(m):.3f}' for m in (0, 10, 100, 1000)))
