"""Simulacion de la Capa 4 por tick de 1 min: Arena -> energia de la vuelta -> temperatura lineal en log10 ->
Colapso (T >= T_req(n)) -> Masa solar. Los elementos se compran en orden cuando alcanza la Masa.
Bots (primera version, sin Vacio: falta pi):
  normal  : acomoda las orbitas en resonancia 2:1
  control : orbitas sin acomodar (radios fijos)
Constantes: config_capa4.json ('bots'); produccion en produccion_capa4.py; requisito en sim_capa4.py.

    python bots_capa4.py   -> tiempo a la Supernova (Hierro comprado) de cada bot, y el atraso del control
"""
import json, math, os
import produccion_capa4 as PR
import sim_capa4 as SC

HERE = os.path.dirname(os.path.abspath(__file__))
C = json.load(open(os.path.join(HERE, 'config_capa4.json'), encoding='utf-8'))
B = C['bots']
from ritmo_capa4 import costo  # costos de elementos (Masa), misma fuente que el chequeo de ritmo
ELEMENTOS = list(range(3, 27))  # Li..Fe (H y He son gratis)
TOTAL_COSTO = sum(costo(z) for z in ELEMENTOS)

def correr(bot, horas_max=40):
    dt = 60.0
    radios = [1.0, 2 ** (2 / 3)] if bot == 'normal' else [1.0, 1.7]
    niveles = [0.0, 0.0]
    lE = -math.inf           # log10 de la energia de la vuelta
    masa = 0; n = 1; spent = 0; idx = 0; comprados = []
    for t in range(int(horas_max * 3600 / dt)):
        ts = t * dt
        # niveles de planetas: avanzan con la velocidad de la orbita (Kepler: v ~ r^-1/2)
        for i, r in enumerate(radios):
            niveles[i] += B['nivel_por_s'] / math.sqrt(r) * dt
        rate = PR.produccion(ts, masa, [(radios[i], niveles[i]) for i in range(2)])
        lE = math.log10(10 ** lE + rate * dt) if lE > -math.inf else math.log10(rate * dt)
        T = B['T_base'] + B['c_K_por_log10E'] * lE
        Treq = SC.t_req(n)
        if T >= Treq:
            masa += math.floor((T / Treq) ** SC.COL['exp_masa'] * SC.COL['M_MS'])
            n += 1; lE = -math.inf  # el Colapso reinicia la vuelta; planetas y Masa se quedan
        while idx < len(ELEMENTOS) and masa - spent >= costo(ELEMENTOS[idx]):
            spent += costo(ELEMENTOS[idx]); comprados.append(ts); idx += 1
        if idx == len(ELEMENTOS):
            return ts / 3600, n - 1
    return None, n - 1

if __name__ == '__main__':
    h_n, c_n = correr('normal'); h_c, c_c = correr('control')
    print(f'costo total de elementos Li..Fe: {TOTAL_COSTO} Masa')
    print(f'normal : Supernova a {h_n} h, Colapsos {c_n}' if h_n else f'normal : no llega en el tope, Colapsos {c_n}')
    print(f'control: Supernova a {h_c} h, Colapsos {c_c}' if h_c else f'control: no llega en el tope, Colapsos {c_c}')
    if h_n and h_c:
        print(f'atraso del control: {100 * (h_c / h_n - 1):.1f} %  (el doc pide al menos 40 %)')
