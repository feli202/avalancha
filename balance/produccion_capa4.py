"""Modelo de produccion de la Capa 4 (lo que necesitan los bots): Arena con Gravedad, planetas con Kepler y
resonancias, Pozo gravitatorio con pulsos, tiempo guardado y el Vacio con Radianes por record.
Valores propios de partida en config_capa4.json ('produccion'). Potencias en log10 cuando son grandes.

    python produccion_capa4.py   -> chequeos (cada regla hace lo que dice el doc) y una corrida de ejemplo
"""
import json, math, os
HERE = os.path.dirname(os.path.abspath(__file__))
P = json.load(open(os.path.join(HERE, 'config_capa4.json'), encoding='utf-8'))['produccion']

def gravedad(masa_total):
    return 1 + P['grav_k'] * math.log10(1 + masa_total)

def kepler_periodo(r):
    """Periodo de la orbita de radio r (ley de Kepler: T ~ r^1,5); v ~ r^-0,5."""
    return r ** 1.5

def en_resonancia(T1, T2):
    """Dos planetas se potencian si sus periodos estan en 2:1 o 3:2 (con tolerancia)."""
    q = max(T1, T2) / min(T1, T2)
    return any(abs(q - r) / r < P['tolerancia_resonancia'] for r in (2.0, 1.5))

def bonus_planetas(planetas):
    """planetas: lista de (radio, nivel). Cada planeta da 1 + nivel*k_planeta; resonancia multiplica x mult_res."""
    b = 1.0
    for _, niv in planetas:
        b *= 1 + niv * P['k_planeta']
    for i in range(len(planetas)):
        for j in range(i + 1, len(planetas)):
            if en_resonancia(kepler_periodo(planetas[i][0]), kepler_periodo(planetas[j][0])):
                b *= P['mult_resonancia']
    return b

def pozo_activo(t):
    """Pulsos del Pozo: activo pulso_s segundos cada recarga_s segundos (desde t = 0)."""
    return (t % P['pozo_recarga_s']) < P['pozo_pulso_s']

def produccion(t, masa_total, planetas, geometria_mult=1.0):
    """Arena por segundo en el tiempo t (log no: multiplicadores que se multiplican)."""
    base = P['arena_base']
    pozo = P['pozo_mult'] if pozo_activo(t) else 1.0
    return base * gravedad(masa_total) * bonus_planetas(planetas) * pozo * geometria_mult

def radianes(mejor_energia_log10):
    """Radianes por el record de energia dentro del Vacio: floor(log10 E / paso). Solo cuenta lo nuevo."""
    return math.floor(mejor_energia_log10 / P['paso_radianes_log10'])

def salir_vacio(mejor_nueva_log10, mejor_historica_log10):
    """Al salir: Radianes solo de la diferencia con los ya cobrados (no se cobra dos veces)."""
    return max(0, radianes(mejor_nueva_log10) - radianes(mejor_historica_log10))

# --- Tiempo guardado y pila del Vacio (docs/capa4/espacio_tiempo.md, vacio_pi.md) ---
def tiempo_por_pulso():
    """Tiempo guardado que junta cada pulso del Pozo, con techo."""
    return P['tiempo_por_pulso_s']

def juntar(guardado_s):
    return min(P['techo_tiempo_s'], guardado_s + P['tiempo_por_pulso_s'])

def energia_vacio_log10(rate_log10, geometria):
    """Dentro del Vacio la produccion tiene exponente x0,5 (en log10) y la geometria multiplica."""
    return P['vacio_exp'] * rate_log10 + math.log10(P['geometria_mult'][geometria])

def soltar(guardado_s):
    """Suelta el tiempo guardado: la pila corre xN durante suelta_s segundos, y solo se puede soltar
    hasta lo guardado. Devuelve (tiempo_usado_s, multiplicador_extra_log10)."""
    usado = min(guardado_s, P['suelta_s'])
    extra = usado * (P['suelta_N'] - 1)  # segundos extra de produccion
    return usado, math.log10(1 + extra)

def chequear_suelta():
    """Soltar el techo entero nunca da mas de un paso de Radianes de golpe."""
    usado, extra_log = soltar(P['techo_tiempo_s'])
    # el extra de la suelta, en log10 sobre la energia base de un segundo, no pasa de un paso
    return extra_log < P['paso_radianes_log10']

def chequeos():
    # 1) La Gravedad crece con la Masa y arranca en ^1,00 sin masas (ver colapso.md)
    assert abs(gravedad(0) - 1) < 1e-12 and gravedad(1000) > gravedad(10)
    # 2) Kepler: lo lejano tarda mas (T crece con r)
    assert kepler_periodo(4) > kepler_periodo(1)
    # 3) Resonancia 2:1 se detecta y multiplica; sin resonancia no
    r_a = 1.0; r_b = 2 ** (2 / 3)  # periodos 1 y 2
    assert en_resonancia(kepler_periodo(r_a), kepler_periodo(r_b))
    assert bonus_planetas([(r_a, 1), (r_b, 1)]) > bonus_planetas([(r_a, 1), (1.7, 1)])
    # 4) El Pozo multiplica solo en su pulso
    assert pozo_activo(0) and not pozo_activo(P['pozo_pulso_s'] + 1)
    assert produccion(0, 0, []) > produccion(P['pozo_pulso_s'] + 1, 0, [])
    # 5) Radianes no se cobran dos veces: re-entrar sin record da 0
    assert salir_vacio(10, 10) == 0 and salir_vacio(12, 10) > 0 and salir_vacio(10, 12) == 0

if __name__ == '__main__':
    chequeos()
    print('chequeos OK')
    ok = chequear_suelta()
    print('suelta del techo <= 1 digito de golpe:', 'SI' if ok else 'NO (ver config produccion.suelta_N / suelta_s / techo_tiempo_s)')
    for t in (0, P['pozo_pulso_s'] + 1):
        print(f't={t:4d}s  Arena/s = {produccion(t, 0, [(1.0, 1), (2 ** (2 / 3), 1)]):.3f}')
    print('Suelta del techo: extra log10', round(soltar(P['techo_tiempo_s'])[1], 3))
    print('Radianes al salir con record 10^12 desde 10^10:', salir_vacio(12, 10))
