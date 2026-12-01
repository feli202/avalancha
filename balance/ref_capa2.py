"""Referencia de la Fundicion, la Temperatura, el Horno y las liberaciones para tests/fuego.test.ts, horno.test.ts y liberaciones.test.ts.

Llama a brasas_al_fundir, Fuego.T, Fuego.dens, vidrio_log, costo_horno, Fuego.flujo_x, Fuego.relic_x, efectivo, extra, costo, comprar,
Arena.D y Jugador.v de sim_capa2.py (sin copiarlas) con unos casos y escribe el resultado en tests/fixtures/capa2_sim.json,
capa2_horno.json y capa2_liberaciones.json.

    python balance/ref_capa2.py

Volver a correrlo si cambian las formulas o las constantes de las Brasas, la Temperatura, el Horno o las liberaciones.
"""
import json, os, sys
import sim_capa2 as S2
# Desde la fase 4 del pulido el juego tiene las tres temperaturas, desde la 5 el Temple, desde la 6 la Optica y desde la 7 las bifurcaciones,
# Colada, Corriente termica y Eco del temple.

def caliente(F):
    """una partida que llego al equilibrio: Temperatura actual = maxima = de equilibrio (el juego: tAct = tMax = tEquilibrio)"""
    F.Ta = F.Tmax = F.pico = F.Teq(); return F

class P:  # lo unico que brasas_al_fundir lee del jugador: log10 de los Cristales totales
    def __init__(s, Ctot): s.Ctot = Ctot

CASOS = [  # nombre, log10 de los Cristales totales, Brasas totales, Temple, segundos de la vuelta, fuegos (sin Brasas: la primera Fundicion)
    ('primera Fundicion', S2.INF, 0, 0, 0, ()),
    ('una Brasa', S2.INF, 1, 0, 0, ()),
    ('600 Brasas', S2.INF, 600, 0, 0, ()),
    ('1e5 Brasas', S2.INF, 100000, 0, 0, ()),
    ('pasado el tope', 400.0, 50, 0, 0, ()),
    ('muy pasado el tope', 2000.0, 12345, 0, 0, ()),
    ('por debajo de 308', 100.0, 3, 0, 0, ()),
    ('Temple 99', 400.0, 600, 99, 0, ()),
    ('vuelta de 20 min sin Fusion', 400.0, 600, 0, 1200, ()),
    ('vuelta de 20 min con Fusion', 400.0, 600, 0, 1200, ('ruptura',)),
    ('vuelta de 40 min con Fusion y Temple', 400.0, 600, 15, 2400, ('ruptura',)),
    ('vuelta de 2 h con Fusion', 400.0, 600, 0, 7200, ('ruptura',)),
]

out = []
for nombre, Ctot, Btot, temple, tv, fuegos in CASOS:
    F = caliente(S2.Fuego()); F.Btot = Btot; F.nF = 1 if Btot else 0; F.temple = temple; F.fuego = set(fuegos); caliente(F)
    out.append({'nombre': nombre, 'Ctot': Ctot, 'Btot': Btot, 'temple': temple, 'vuelta': tv, 'fuegos': list(fuegos), 'nF': F.nF,
                'brasas': S2.brasas_al_fundir(F, P(Ctot), tv or None), 'T': F.T(), 'dens': F.dens()})
ruta = os.path.join(os.path.dirname(__file__), '..', 'tests', 'fixtures', 'capa2_sim.json')
with open(ruta, 'w', encoding='utf8') as f: json.dump(out, f, ensure_ascii=False, indent=1)
for c in out: print(f"{c['nombre']:38s} Brasas {c['brasas']:6d}  T {c['T']:8.2f} K  dens {c['dens']:.4f}")

# --- calor de la pila y Temperatura actual (pulido/calor_temple.md 1-2): calor_pila y un paso de tick calentando
class AS:  # lo que calor_pila y tick leen de la Arena: log10 de los granos, c de la Cascada, el jugador y sus modificadores
    def __init__(s, F, lG, c): s.lG = lG; s.c = c; s.P = type('J', (), {'F': F})(); s.m = {}
    def casc_c(s): return s.c
calor = []
for lG, nivel, Btot, Ta, dt in ((3.0, 0, 1, 300.0, 1.0), (8.0, 2, 50, 800.0, 10.0), (15.0, 6, 600, 1200.0, 60.0), (20.0, 10, 40000, 4000.0, 600.0), (12.0, 4, 600, 2500.0, 5.0)):
    F = S2.Fuego(); F.Btot = Btot; F.nF = 1; F.reparto = {'pila': 1.0}; F.Ta = F.pico = Ta; F.Tmax = max(Ta, 1500.0)
    A = AS(F, lG, nivel * S2.CAS['c_por_nivel']); Q = S2.calor_pila(F, A); S2.tick(A, dt, False, 0.0)
    calor.append({'granos_log10': lG, 'cascada': nivel, 'Btot': Btot, 'Ta0': Ta, 'Tmax0': max(Ta, 1500.0), 'dt': dt, 'Teq': F.Teq(), 'calor': Q, 'Ta': F.Ta, 'Tmax': F.Tmax})
ruta = os.path.join(os.path.dirname(__file__), '..', 'tests', 'fixtures', 'capa2_calor.json')
with open(ruta, 'w', encoding='utf8') as f: json.dump(calor, f, ensure_ascii=False, indent=1)
for c in calor: print(f"calor: G 1e{c['granos_log10']:g} Cascada {c['cascada']} -> {c['calor']:.3f}/s; T {c['Ta0']:.0f} -> {c['Ta']:.2f} K en {c['dt']:g} s (eq {c['Teq']:.0f})")

# --- el Horno (fase 5): mismo estado => mismo Vidrio/s, costos, M_B, Temperatura, flujo y reliquias
class PH:  # lo que vidrio_log lee del jugador: los estratos
    def __init__(s, s8): s.s = [0.0] * 7 + [s8]; s.est_open = 8
HORNO = [  # nombre, s_8, Brasas totales, parte de Estratos (el resto a Pila), niveles del Horno
    ('recien encendido', 290.9, 1, 0.0, {}),
    ('primer nivel', 300.0, 5, 0.1, {'temperatura': 1}),
    ('mitad de capa', 640.0, 300, 0.25, {'temperatura': 6, 'tiro': 3, 'crisol': 2, 'calor_latente': 2, 'templado': 1}),
    ('tarde', 1500.0, 40000, 0.6, {'temperatura': 12, 'tiro': 7, 'crisol': 4, 'calor_latente': 5, 'templado': 4}),
]
horno = []
for nombre, s8, Btot, pe, niveles in HORNO:
    F = S2.Fuego(); F.Btot = Btot; F.nF = 1; F.fuego = {'estratos'}; F.reparto = {'pila': 1 - pe, 'estratos': pe}
    F.horno.update(niveles); caliente(F)
    horno.append({'nombre': nombre, 's8': s8, 'Btot': Btot, 'estratos': pe, 'horno': dict(F.horno), 'vidrio_log': S2.vidrio_log(F, PH(s8)),
                  'T': F.T(), 'MB': F.MB(), 'flujo_x': F.flujo_x(), 'relic_x': F.relic_x(),
                  'costos': {k: S2.costo_horno(k, F.horno[k]) for k in F.horno}})
ruta = os.path.join(os.path.dirname(__file__), '..', 'tests', 'fixtures', 'capa2_horno.json')
with open(ruta, 'w', encoding='utf8') as f: json.dump(horno, f, ensure_ascii=False, indent=1)
for c in horno: print(f"{c['nombre']:18s} log10 Vidrio/s {c['vidrio_log']:9.4f}  T {c['T']:8.2f}  M_B {c['MB']}  flujo x{c['flujo_x']:.4f}")

# --- las liberaciones (fase 6): softcap comun, Desborde, Metamorfosis, Lecho, Densidad ignea, Inercia eterna y Magma
import sim_capa1 as S1
lib = {'softcap': [{'n': n, 'tope': t, 'efectivo': S2.efectivo(n, t), 'extra': S2.extra(n, t)} for t in (5, 10) for n in range(t - 2, t + 6)]}
CAS, MUT = S2.CAS, S2.MUT
lib['desborde'] = [{'L': L, 'tope': CAS['nivel_max'], 'costo': S2.costo(CAS['c0'], CAS['g'], 0, L) + S2.extra(L, CAS['nivel_max'])}
                   for L in range(CAS['nivel_max'] - 2, CAS['nivel_max'] + 6)]
lib['metamorfosis'] = [{'mut': m, 'L': L, 'tope': MUT['nivel_max'], 'costo': S2.costo(MUT[m]['c0'], MUT[m]['g'], 0, L) + S2.extra(L, MUT['nivel_max'])}
                       for m in S2.MUTS for L in range(MUT['nivel_max'] - 1, MUT['nivel_max'] + 5)]
F = S2.Fuego(); F.brasas = S2.RF['sedimentacion']['precio']; F.fuego = {k for k in S2.RF if S2.RF[k]['precio'] < S2.RF['sedimentacion']['precio']} | {'memoria'}; J = S2.Jugador(F); J.red['sedimentacion'] = 4  # el bot compra los nodos de fuego por precio
comp0 = list(S1.COMP); S2.comprar(F, J, lambda m: None)  # el bot compra Lecho infinito y la lista de umbrales crece
assert 'sedimentacion' in F.fuego
A = S2.Arena(J, None); A.tier = len(S2.COMP0); d17 = A.D()
lib['lecho'] = {'umbrales': S1.COMP[len(S2.COMP0) - 1:len(S2.COMP0) + 8], 'densidad_extra': []}
for j in range(1, 6): A.tier = len(S2.COMP0) + j; lib['lecho']['densidad_extra'].append(A.D() - d17)
S1.COMP[:] = comp0
lib['nodos'] = []
for Btot, red, h in ((1, 0, 0.0), (300, 4, 2.25), (40000, 2, 7.5)):
    F = caliente(S2.Fuego()); F.Btot = Btot; F.fuego = {'compactacion', 'inercia', 'presion'}; F.tv = h * 3600; caliente(F); J = S2.Jugador(F)
    J.red['inercia'] = J.red['presion'] = red
    lib['nodos'].append({'Btot': Btot, 'red': red, 'horas': h, 'dens': F.dens(), 'impulso_x': J.v('inercia', 'impulso_x', 1), 'w_x': J.v('presion', 'w_x', 1)})
ruta = os.path.join(os.path.dirname(__file__), '..', 'tests', 'fixtures', 'capa2_liberaciones.json')
with open(ruta, 'w', encoding='utf8') as f: json.dump(lib, f, ensure_ascii=False, indent=1)
print('liberaciones:', lib['lecho']['umbrales'], [round(x, 4) for x in lib['lecho']['densidad_extra']])
for c in lib['nodos']: print(f"  Btot {c['Btot']:6d} red {c['red']} {c['horas']} h: dens {c['dens']:.4f} impulso x{c['impulso_x']:.4f} w x{c['w_x']:.4f}")

# --- la Escarcha eterna y el Relicario de fuego (fase 7): g con Hielo y fuego y el freno pasado P, P, m, Esquirlas/s, costos con
# el paso x3,86 y el efecto de las reliquias engarzadas con Templado, el sector Relicario y Engaste de lava
ESC = [  # nombre, logX, mejoras, Brasas totales, parte de Escarcha, parte de Relicario, fuegos, Templado
    ('recien eterna', 120.0, {'crecimiento': 8, 'brillo': 6, 'umbral': 2}, 9, 0.0, 0.0, {'frio'}, 0),
    ('pasado P', 1200.0, {'crecimiento': 12, 'brillo': 9, 'umbral': 3}, 60, 0.1, 0.0, {'frio', 'germen'}, 1),
    ('partida real', 10195.0, {'crecimiento': 30, 'brillo': 20, 'umbral': 10}, 300, 0.2, 0.1, {'frio', 'germen', 'engarces'}, 3),
    ('tarde', 25000.0, {'crecimiento': 40, 'brillo': 30, 'umbral': 14}, 40000, 0.05, 0.3, {'frio', 'germen', 'engarces', 'engarces2'}, 6),
]
ME = S1.L1['escarcha']['mejoras']; paso0 = {k: ME[k]['paso'] for k in ME}
esc = []
for nombre, logX, up, Btot, pe, pr, fuegos, templado in ESC:
    F = S2.Fuego(); F.Btot = Btot; F.nF = 1; F.fuego = set(fuegos); F.horno['templado'] = templado; caliente(F)
    F.reparto = {'pila': 1 - pe - pr, 'escarcha': pe, 'relicario': pr}
    J = S2.Jugador(F); J.logX = logX; J.escup = dict(up)
    g, H, m = J.esc_params()
    for k in ME: ME[k]['paso'] = paso0[k] * S2.EE['paso_x']
    costos = {k: S1.precio(ME[k]['c0'] + ME[k]['paso'] * up[k]) for k in ME}
    for k in ME: ME[k]['paso'] = paso0[k]
    J.equipped = [('cascada', 2), ('cauce', 0)]
    m2 = J.mods(None)  # sin Defectos completos, cBonus y cauceX son solo las reliquias
    esc.append({'nombre': nombre, 'logX': logX, 'mejoras': up, 'Btot': Btot, 'escarcha': pe, 'relicario': pr, 'fuegos': sorted(fuegos), 'templado': templado,
                'g': g, 'P': S2.S.Player.esc_params(J)[1], 'm': m, 'esq_log': S2.esq_log(F, J), 'costos': costos,
                'slots': J.slots(), 'cBonus': m2['cBonus'], 'cauceX': m2['cauceX']})
ruta = os.path.join(os.path.dirname(__file__), '..', 'tests', 'fixtures', 'capa2_escarcha.json')
with open(ruta, 'w', encoding='utf8') as f: json.dump(esc, f, ensure_ascii=False, indent=1)
for c in esc: print(f"{c['nombre']:14s} g {c['g']:.6g} P {c['P']:.4f} m {c['m']:.4f} log10 Esq/s {c['esq_log']:.4f} costos {c['costos']} cBonus {c['cBonus']:.4f}")

# --- Fusion del Infinito y escalado (fase 9): freno de los Cristales, Brasas con Fusion, Temperatura con Esquirla de fuego y
# Compresion termica, Esquirlas/s con Geoda, costos de Esquirla de fuego y Geoda, Permeabilidad x(1 + 0,3 F) con softcap y los
# nodos Conveccion, Sedimento fundido, Abismo ardiente y Eco del Horno
esc9 = {'freno': [{'lc': lc, 'freno': S2.soft_cristales(lc)} for lc in (100.0, S2.INF, S2.INF + 0.5, S2.INF + 1.5, 400.0, 1000.0, 1e5, 1e6)]}
esc9['brasas'] = []
for Ctot, crisol, cargas, fuegos in ((S2.INF, 0, 0, set()), (450.0, 1, 0, set()), (700.0, 2, 6, {'cristalografia2'}), (700.0, 2, 6, {'cristalografia2', 'ruptura2'}),
                                     (1000.0, 4, 28, {'cristalografia2', 'ruptura2'}), (1e5, 4, 28, {'ruptura2'}), (1e6, 4, 32, {'cristalografia2', 'ruptura2'})):
    F = S2.Fuego(); F.nF = 1; F.horno['crisol'] = crisol; F.fuego = set(fuegos)  # no la primera (esa da al menos 3)
    for d in list(F.cargas)[:cargas // 4]: F.cargas[d] = 5
    esc9['brasas'].append({'Ctot': Ctot, 'crisol': crisol, 'cargas': F.cargas_hechas(), 'fuegos': sorted(fuegos), 'brasas': S2.brasas_al_fundir(F, P(Ctot))})
esc9['T'] = []
for Btot, esqf, comps, cl in ((1, 0, 0, 0), (300, 4, 0, 1), (5000, 20, 1200, 3), (100000, 60, 40000, 6)):
    F = S2.Fuego(); F.Btot = Btot; F.esqf['esquirla_fuego'] = esqf; F.horno['calor_latente'] = cl
    for _ in range(comps): F.Tcomp += S2.RF['compactacion2']['K_por_compresion']  # como reset_run con Compresion termica
    caliente(F)
    esc9['T'].append({'Btot': Btot, 'esquirla_fuego': esqf, 'compresiones': comps, 'calor_latente': cl, 'T': F.T()})
esc9['esquirlas'] = []
for logX, geoda in ((120.0, 0), (400.0, 3), (10195.0, 12)):
    F = S2.Fuego(); F.nF = 1; F.fuego = {'frio'}; F.esqf['geoda'] = geoda; J = S2.Jugador(F); J.logX = logX
    esc9['esquirlas'].append({'logX': logX, 'geoda': geoda, 'esq_log': S2.esq_log(F, J)})
esc9['costos'] = {k: [S2.costo_esqf(k, L) for L in range(6)] for k in ('esquirla_fuego', 'geoda')}
perm = S1.L1['estratos']['permeabilidad']; g0 = perm['suma_gamma']; base = (g0, S1.L1['estratos']['presion']['suma_w'], {})
esc9['escalado'] = []
for nF in (0, 1, 2, 5, 20, 21, 24, 45, 100):
    F = S2.Fuego(); F.nF = nF; S2.escalado(F, base); esc9['escalado'].append({'F': nF, 'x': perm['suma_gamma'] / g0})
perm['suma_gamma'] = g0
esc9['vidrio'] = []
for nombre, s8, llenos_, eco, Ctot, Btot, fuegos in (('Colada sin Eco', 640.0, 8, 0, 400.0, 300, {'estratos', 'sedimento2'}),
                                                     ('Abismo, 5 llenos', 900.0, 5, 0, 500.0, 2000, {'estratos', 'abismo'}),
                                                     ('Colada con Eco', 900.0, 8, 4, 700.0, 4000, {'estratos', 'sedimento2'}),
                                                     ('los tres', 1500.0, 6, 4, 1000.0, 40000, {'estratos', 'sedimento2', 'abismo', 'eco2', 'capilaridad'})):
    F = S2.Fuego(); F.Btot = Btot; F.nF = 1; F.fuego = set(fuegos); F.reparto = {'pila': 1.0}; caliente(F)
    F.Qm = S2.calor_pila(F, AS(F, 12.0, 0.0))  # Corriente termica: el calor de la pila con 1e12 granos (el juego lo lee sin suavizar)
    J = S2.Jugador(F); J.red['eco'] = eco; J.est_open = 8; J.Ctot = Ctot
    sep = J.sep(); J.s = [s8 + (7 - k) * sep for k in range(8)]
    for k in range(llenos_, 8): J.s[k] -= 3 * sep  # los de abajo, a medio llenar (los primeros `llenos_` quedan en su tope)
    esc9['vidrio'].append({'nombre': nombre, 's': J.s, 'eco': eco, 'Ctot': Ctot, 'Btot': Btot, 'fuegos': sorted(fuegos), 'llenos': S2.llenos(J),
                           'granos_log10': 12.0, 'vidrio_log': S2.vidrio_log(F, J), 'flujo_x': F.flujo_x()})
ruta = os.path.join(os.path.dirname(__file__), '..', 'tests', 'fixtures', 'capa2_escalado.json')
with open(ruta, 'w', encoding='utf8') as f: json.dump(esc9, f, ensure_ascii=False, indent=1)
print('escalado:', [round(c['x'], 4) for c in esc9['escalado']], 'brasas:', [c['brasas'] for c in esc9['brasas']])
for c in esc9['vidrio']: print(f"  {c['nombre']:18s} llenos {c['llenos']} log10 Vidrio/s {c['vidrio_log']:.4f} flujo x{c['flujo_x']:.4f}")

# --- el Temple (pulido fase 5, calor_temple.md 3): un paso de tick calentando (con Tiro) o enfriando (con Refrigerante y Deshielo),
# ciclos que cierran (Temple += M (salto/1000)^2), costos de Refrigerante, reliquias con Temple y Recocido, la Escarcha al enfriar
temple = {'pasos': []}
PASOS = [  # nombre, granos log10, Cascada, Brasas totales, Tiro, Refrigerante, Deshielo, modo, T actual (fraccion de T_eq), pico (fraccion), alto, Temple, dt
    ('calentar con Tiro 4', 15.0, 6, 600, 4, 0, False, 'cal', 0.4, 0.4, False, 0.0, 60.0),
    ('calentar pasa el 70 %', 20.0, 10, 600, 2, 0, False, 'cal', 0.68, 0.68, False, 3.0, 600.0),
    ('enfriar sin cerrar', 15.0, 6, 600, 0, 0, False, 'enf', 0.8, 0.95, True, 1.0, 30.0),
    ('enfriar cierra el ciclo', 15.0, 6, 600, 0, 3, True, 'enf', 0.31, 0.95, True, 2.5, 60.0),
    ('enfriar sin haber pasado el 70 %', 15.0, 6, 40000, 0, 1, False, 'enf', 0.32, 0.6, False, 7.0, 120.0),
    ('ciclo grande tarde', 20.0, 10, 40000, 6, 8, True, 'enf', 0.305, 0.97, True, 40.0, 30.0),
]
for nombre, lG, nivel, Btot, tiro, refrig, desh, modo, fa, fp, alto, tp, dt in PASOS:
    F = S2.Fuego(); F.Btot = Btot; F.nF = 1; F.reparto = {'pila': 1.0}; F.fuego = {'frio'} | ({'deshielo'} if desh else set())
    F.horno['tiro'] = tiro; F.refrig = refrig; F.modo = modo; Teq = F.Teq(); F.Ta = fa * Teq; F.pico = fp * Teq; F.Tmax = F.pico; F.alto = alto; F.temple = tp
    A = AS(F, lG, nivel * S2.CAS['c_por_nivel']); S2.tick(A, dt, False, 0.0)
    temple['pasos'].append({'nombre': nombre, 'granos_log10': lG, 'cascada': nivel, 'Btot': Btot, 'tiro': tiro, 'refrigerante': refrig, 'deshielo': desh,
                            'enfriando': modo == 'enf', 'Ta0': fa * Teq, 'pico0': fp * Teq, 'alto0': alto, 'temple0': tp, 'dt': dt, 'Teq': Teq,
                            'Ta': F.Ta, 'Tmax': F.Tmax, 'pico': F.pico, 'alto': F.alto, 'temple': F.temple, 'ciclos': F.ciclos})
temple['refrigerante'] = [S2.costo_refrig(L) for L in range(8)]
temple['reliquias'] = []
for templado, tp in ((0, 0.0), (0, 5.0), (3, 40.0), (6, 250.0)):
    F = S2.Fuego(); F.nF = 1; F.horno['templado'] = templado; F.temple = tp
    temple['reliquias'].append({'templado': templado, 'temple': tp, 'relic_x': F.relic_x()})
temple['escarcha'] = []
for fa, Btot in ((0.9, 600), (0.5, 40000), (0.0, 600)):
    F = S2.Fuego(); F.Btot = Btot; F.nF = 1; F.fuego = {'frio'}; F.Ta = TaE = L0T = S2.L2['temperatura']['inicial'] + fa * (F.Teq() - S2.L2['temperatura']['inicial'])
    J = S2.Jugador(F); J.logX = 50.0; J.escup = {'crecimiento': 0, 'brillo': 0, 'umbral': 0}
    g_cal = J.esc_params()[0]; F.modo = 'enf'; g_enf = J.esc_params()[0]
    temple['escarcha'].append({'Ta': F.Ta, 'Btot': Btot, 'x': g_enf / g_cal})
ruta = os.path.join(os.path.dirname(__file__), '..', 'tests', 'fixtures', 'capa2_temple.json')
with open(ruta, 'w', encoding='utf8') as f: json.dump(temple, f, ensure_ascii=False, indent=1)
for c in temple['pasos']: print(f"temple: {c['nombre']:34s} T {c['Ta0']:.0f} -> {c['Ta']:.2f} (eq {c['Teq']:.0f}) Temple {c['temple0']} -> {c['temple']:.4f} ciclos {c['ciclos']}")
print('refrigerante:', temple['refrigerante'], 'reliquias:', [round(c['relic_x'], 4) for c in temple['reliquias']], 'escarcha:', [round(c['x'], 4) for c in temple['escarcha']])

# --- la Optica (pulido fase 6, optica.md): costos de las 4 piezas, calor de cada sector con la Lupa, la T que rinde con la
# Lente de hielo, el multiplicador del Prisma (colores y cauce) y la Densidad con el Espejo apuntado a Densidad ignea
optica = {'costos': {p: [list(S2.costo_optica(p, L)) for L in range(9)] for p in S2.OPT}, 'calor': [], 'tef': [], 'densidad': []}
for p in optica['costos']:
    for c in optica['costos'][p]: c[2] = None if c[2] == S2.NEG else c[2]  # sin Esquirlas
CALOR = [  # nombre, Brasas totales, T actual (fraccion de T_eq), reparto, sector de la Lupa, nivel de la Lupa
    ('sin Lupa', 600, 0.8, {'pila': 0.5, 'red': 0.2, 'estratos': 0.3}, 'pila', 0),
    ('Lupa nv1 en Pila', 600, 0.8, {'pila': 0.5, 'red': 0.2, 'estratos': 0.3}, 'pila', 1),
    ('Lupa nv4 en Estratos', 40000, 0.6, {'pila': 0.4, 'red': 0.1, 'estratos': 0.2, 'escarcha': 0.2, 'relicario': 0.1}, 'estratos', 4),
    ('Lupa nv9 en un sector sin parte', 40000, 0.9, {'pila': 0.7, 'red': 0.3, 'escarcha': 0.0}, 'escarcha', 9),
]
for nombre, Btot, fa, rep, lupa, n in CALOR:
    F = S2.Fuego(); F.Btot = Btot; F.nF = 1; F.fuego = {'estratos', 'frio', 'engarces'}; F.Ta = F.Tmax = F.pico = fa * F.Teq()
    F.reparto = rep; F.lupa = lupa; F.optica['lupa'] = n
    optica['calor'].append({'nombre': nombre, 'Btot': Btot, 'Ta': F.Ta, 'reparto': rep, 'lupa': lupa, 'nivel': n, 'calor': {k: F.calor(k) for k in S2.MOT['reparto_bot']}})
TEF = [  # nombre, modo, T actual, pico, nivel de la Lente, nivel del Prisma
    ('calentando con Lente 3', 'cal', 2500.0, 2500.0, 3, 2),
    ('enfriando sin Lente', 'enf', 1200.0, 3000.0, 0, 5),
    ('enfriando con Lente 1', 'enf', 1200.0, 3000.0, 1, 5),
    ('enfriando con Lente 6', 'enf', 400.0, 3500.0, 6, 12),
]
for nombre, modo, Ta, pico, n, prisma in TEF:
    F = S2.Fuego(); F.nF = 1; F.fuego = {'frio'}; F.modo = modo; F.Ta = Ta; F.pico = F.Tmax = pico; F.optica['lente'] = n
    optica['tef'].append({'nombre': nombre, 'enfriando': modo == 'enf', 'Ta': Ta, 'pico': pico, 'lente': n, 'Tef': F.Tef(), 'prisma': prisma,
                          'prisma_x': 1 + S2.PU['optica']['prisma']['x'] * prisma * (1 + max(0.0, F.dk()))})  # Arena.D: colores y cauce x esto
for n, Tmax in ((0, 3000.0), (1, 3000.0), (4, 4500.0)):
    F = S2.Fuego(); F.nF = 1; F.fuego = {'compactacion', 'ruptura'}; F.Tmax = Tmax; F.optica['espejo'] = n
    optica['densidad'].append({'espejo': n, 'Tmax': Tmax, 'densidad': F.dens()})
ruta = os.path.join(os.path.dirname(__file__), '..', 'tests', 'fixtures', 'capa2_optica.json')
with open(ruta, 'w', encoding='utf8') as f: json.dump(optica, f, ensure_ascii=False, indent=1)
print('optica: costos', {p: v[:3] for p, v in optica['costos'].items()}, 'Tef', [round(c['Tef'], 1) for c in optica['tef']], 'densidad', [round(c['densidad'], 4) for c in optica['densidad']])

# --- las bifurcaciones (pulido fase 7, bifurcaciones.md): cada lado de hielo contra su lado de fuego (Densidad helada, Glaciar, Eco frio,
# Abismo helado; Cristal templado y los lados solos con el hito se prueban en el juego sin numeros del sim) y Eco del temple
bif = {'densidad': [], 'flujo': [], 'eco': [], 'esquirlas': [], 'eco_temple': []}
for lado, temple_, Tmax, logX in (('f', 10.0, 2000.0, 300.0), ('h', 10.0, 2000.0, 300.0), ('h', 2.0, 2000.0, 300.0), ('h', 10.0, 4500.0, 1500.0)):
    F = S2.Fuego(); F.nF = 1; F.fuego = {'compactacion'}; F.temple = temple_; F.lado['compactacion'] = lado; F.Tmax = Tmax; F.logX = logX
    bif['densidad'].append({'lado': lado, 'temple': temple_, 'Tmax': Tmax, 'logX': logX, 'densidad': F.dens()})
for lado, frac, Ta in (('f', 0.0, 2000.0), ('h', 0.5, 2000.0), ('h', 1.0, 3000.0)):
    F = S2.Fuego(); F.nF = 1; F.Btot = 600; F.fuego = {'presion'}; F.temple = 50.0; F.lado['presion'] = lado; F.frac_enf = frac; F.Ta = F.Tmax = F.pico = Ta
    F.reparto = {'pila': 1.0}; J = S2.Jugador(F)
    bif['flujo'].append({'lado': lado, 'fracEnf': frac, 'Ta': Ta, 'flujo_x': F.flujo_x(), 'w_x': J.v('presion', 'w_x')})
for lado, eco, esq_tot, Btot in (('f', 4, 6.0, 3000), ('h', 4, 6.0, 3000), ('h', 2, 12.0, 40000)):
    F = S2.Fuego(); F.nF = 1; F.Btot = Btot; F.fuego = {'eco'}; F.temple = 100.0; F.lado['eco'] = lado; F.esq_tot = esq_tot
    J = S2.Jugador(F); J.red['eco'] = eco; p = J.v('eco', 'p')
    extra = p * S2.RF['eco']['res_x'] * Btot ** S2.RF['eco']['res_exp'] if lado == 'f' else p * S2.PU['bifurcaciones']['eco']['fr_x'] * esq_tot ** S2.PU['bifurcaciones']['eco']['fr_exp']
    bif['eco'].append({'lado': lado, 'eco': eco, 'esq_tot_log10': esq_tot, 'Btot': Btot, 'extra': extra})  # lo que mods suma a m['eco']
for lado, llenos_, logX in (('f', 6, 400.0), ('h', 6, 400.0), ('h', 8, 900.0)):
    F = S2.Fuego(); F.nF = 1; F.fuego = {'estratos', 'frio', 'abismo'}; F.temple = 300.0; F.lado['abismo'] = lado; F.reparto = {'pila': 1.0}
    J = S2.Jugador(F); J.est_open = 8; J.logX = logX; sep = J.sep(); J.s = [700.0 + (7 - k) * sep for k in range(8)]
    for k in range(llenos_, 8): J.s[k] -= 3 * sep
    bif['esquirlas'].append({'lado': lado, 'logX': logX, 's': J.s, 'llenos': S2.llenos(J), 'esq_log': S2.esq_log(F, J)})
for eco2, pico in ((False, 3000.0), (True, 3000.0)):
    F = S2.Fuego(); F.Btot = 600; F.nF = 1; F.fuego = {'frio'} | ({'eco2'} if eco2 else set()); F.reparto = {'pila': 1.0}
    F.modo = 'enf'; Teq = F.Teq(); F.pico = F.Tmax = pico; F.Ta = 0.305 * Teq; F.alto = True
    A = AS(F, 15.0, 0.0); S2.tick(A, 30.0, False, 0.0)
    bif['eco_temple'].append({'eco2': eco2, 'Btot': 600, 'pico': pico, 'Ta0': 0.305 * Teq, 'dt': 30.0, 'temple': F.temple, 'Ta': F.Ta})
ruta = os.path.join(os.path.dirname(__file__), '..', 'tests', 'fixtures', 'capa2_bifurcaciones.json')
with open(ruta, 'w', encoding='utf8') as f: json.dump(bif, f, ensure_ascii=False, indent=1)
print('bifurcaciones: densidad', [round(c['densidad'], 4) for c in bif['densidad']], 'flujo', [round(c['flujo_x'], 4) for c in bif['flujo']],
      'eco', [round(c['extra'], 2) for c in bif['eco']], 'esquirlas', [round(c['esq_log'], 4) for c in bif['esquirlas']], 'eco del temple', [round(c['temple'], 4) for c in bif['eco_temple']])
