"""Referencia de la Capa 4 para tests/capa4_sim.test.ts: el requisito y la Masa solar del Colapso, la Gravedad, el tope blando y unos estados
enteros (mismo estado => misma produccion, Cristales, Brasas, Vidrio, Temperatura del Nucleo, Masa solar y Gravedad).

Llama a T_req, masa_colapso, Estrella.canal, ablandar, compresion, brasas, logV_parts y lograte de sim_capa4.py (sin copiarlas) y escribe
tests/fixtures/capa4_sim.json.

    python balance/ref_capa4.py

Volver a correrlo si cambian las formulas o las constantes de `colapso`, `gravedad` o `parte_blanda`.
"""
import json, math, os
import sim_capa4 as S4
C3, S = S4.C3, S4.S
S4.cargar()
CAN = ('prod', 'cris', 'bras', 'T', 'vid')

out = {'requisito': [{'n': n, 'T': S4.T_req(n)} for n in (1, 2, 3, 10, 23, 24, 25, 26, 30, 55)]}
out['masa'] = [{'n': n, 'T': S4.T_req(n) * x, 'masa': S4.masa_colapso(n, S4.T_req(n) * x)} for n in (1, 2, 12, 24, 40) for x in (0.99, 1.0, 1.3, 4.0)]
def estrella(mtot):
    S4.ES = e = S4.Estrella(); e.mtot = e.masa = mtot
    S4.ACT.clear(); S4.ACT.update({c: e.canal(c, pozo=False) for c in S4.CANALES})
    return e
out['gravedad'] = [{'masa': m, **{c: estrella(m).canal(c) for c in CAN}} for m in (0, 30, 500, 999, 1000, 12345, 1e9)]
out['blando'] = [{'x': x, 'y': S4.ablandar(x)} for x in (0, 10, 29999, 30000, 30001, 1e5, 1e7)]

# nombre, Masa solar total, Brasas totales, Temple, minutos de la vuelta de Fuego, Fundiciones, fuegos, log10 E, log10 G, caudal, colores, Cascada, Mutaciones, compresiones, Red, log10 C total, s_k
CASOS = [
    ('recien entrada', 0, 0, 0, 10, 0, [], 40.0, 3.0, 12, [20, 5, 0, 0], 0, [0, 0, 0, 0], 2, {}, 0.0, 0),
    ('primera vuelta, con fuego', 0, 900, 4, 25, 5, ['memoria', 'presion'], 5e3, 12.0, 90, [300, 250, 200, 150], 5, [3, 3, 3, 3], 16, {'memoria': 4, 'ruptura': 4, 'eco': 3, 'presion': 4, 'estratos': 4}, 310.0, 40.0),
    ('tercer Colapso, con el Horno', 95, 3e5, 40, 22, 14, ['memoria', 'presion', 'estratos', 'ruptura'], 2e5, 60.0, 400, [9000, 8000, 7000, 6000], 8, [5, 5, 5, 5], 16, {'memoria': 4, 'ruptura': 4, 'eco': 4, 'presion': 4, 'estratos': 4}, 4000.0, 900.0),
    ('pasado el tope de la Gravedad', 5e4, 5e9, 900, 30, 30, ['memoria', 'presion', 'estratos', 'ruptura', 'ruptura2'], 4e6, 90.0, 900, [40000, 36000, 30000, 26000], 10, [5, 5, 5, 5], 16, {'memoria': 4, 'ruptura': 4, 'eco': 4, 'presion': 4, 'estratos': 4}, 60000.0, 4000.0),
]
out['estados'] = []
for nombre, masa, Btot, temple, tv, nF, fuegos, E, G, caudal, colores, cascada, mut, comp, red, Ctot, sk in CASOS:
    estrella(masa); F = S4.Fuego(); F.Btot = Btot; F.temple = temple; F.nF = nF; F.fuego = set(fuegos); F.reparto = {'pila': 1.0}
    F.Ta = F.Tmax = F.pico = F.Teq() if nF else C3.L3['temperatura']['inicial']  # antes de la primera Fundicion no hay calor
    P = S4.Jugador(F); P.b = F.b; P.red.update(red); P.C = P.Ctot = Ctot; P.est_open = 8 if sk else 0; P.s = [float(sk)] * 8; P.ninf = 1
    A = C3.Arena(P, None); A.E = E; A.lG = G; A.Lf = caudal; A.Lc = list(colores); A.Lk = A.Lkr = cascada; A.mut = list(mut); A.mutRaw = list(mut); A.tier = comp
    # los Cristales y el Vidrio, en el orden de vuelta(): Gravedad y despues el freno
    lc = S.infinity_reward(P, A, None)
    if lc > 0: lc *= 1 + S4.ACT['cris']
    if F.tiene('ruptura'): lc = C3.soft_cristales(lc)
    vl = C3.vidrio_log(F, P) + S4.ACT['vid']; Tn = F.Ta * S4.compresion()
    out['estados'].append({'nombre': nombre, 'masa': masa, 'Btot': Btot, 'temple': temple, 'vuelta': tv * 60, 'nF': nF, 'fuegos': fuegos, 'E': E, 'G': G, 'caudal': caudal,
        'colores': colores, 'cascada': cascada, 'mut': mut, 'compresiones': comp, 'red': red, 'Ctot': Ctot, 'sk': sk, 'T': F.Ta, 'partes': A.logV_parts(), 'produccion': A.lograte(),
        'cristales': lc if lc > S.NEG else None, 'brasas': S4.brasas(F, P, tv * 60), 'vidrio': vl if vl > S.NEG else None, 'Tn': Tn,
        'colapso': [{'n': n, 'masa': math.floor(S4.masa_colapso(n, Tn))} for n in (1, 4, 12)]})
ruta = os.path.join(os.path.dirname(__file__), '..', 'tests', 'fixtures', 'capa4_sim.json')
with open(ruta, 'w', encoding='utf8') as f: json.dump(out, f, ensure_ascii=False, indent=1)
for g in out['gravedad']: print(' '.join(f'{k} {v:.4g}' for k, v in g.items()))
for c in out['estados']: print(f"{c['nombre']:32s} T {c['T']:.4g} Tn {c['Tn']:.4g} prod {c['produccion']:.6g} cris {c['cristales']} bras {c['brasas']} vid {c['vidrio']} partes", {k: round(v, 2) for k, v in c['partes'].items()})
