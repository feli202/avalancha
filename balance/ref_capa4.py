"""Referencia de la Capa 4 para tests/capa4_sim.test.ts: el requisito y la Masa solar del Colapso, la Gravedad, el tope blando y unos estados
enteros, el Nucleo y lo que da cada elemento (mismo estado => misma produccion, Cristales, Brasas, Vidrio, Temperatura del Nucleo, Masa solar y Gravedad).

Llama a T_req, masa_colapso, Estrella.canal, ablandar, compresion, brasas, logV_parts y lograte de sim_capa4.py (sin copiarlas) y escribe
tests/fixtures/capa4_sim.json.

    python balance/ref_capa4.py

Volver a correrlo si cambian las formulas o las constantes de `colapso`, `gravedad`, `parte_blanda`, `nucleo`, `elementos`, `nebulosa`, `estelar`, `planetas`, `vacio`, `geometrias`, `pozo`, `luz`, `tiempo`, `criticalidad`, `antiarena`, `oscura`, `expansion` o `mejoras`.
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
# el Nucleo: un paso de fundir_nucleo con cada elemento. Donde el simulador compra solo, el juego espera al jugador: 'z' es despues de comprar.
out['nucleo'] = []
for z in range(1, 26):
    for T, Trec, fus, masa, dt in ((S4.T_min(z + 1), S4.T_min(z + 1), 0.2, 1e8, 60), (S4.T_min(z + 1) * 0.3, S4.T_min(z + 1) * 1.2, 0.5, 0, 30), (S4.T_min(z + 1) * 40, S4.T_min(z + 1) * 40, 0.1, 0, 600),
                                    (S4.T_min(z + 1) * 0.9, S4.T_min(z + 1) * 0.99, 0.3, 1e8, 60), (S4.T_min(z + 1), S4.T_min(z + 1), 1.0, S4.costo(z + 1), 1), (S4.T_min(z + 1), S4.T_min(z + 1), 1.0, max(0, S4.costo(z + 1) - 1), 1)):
        e = estrella(0); e.bot = 'sin_orbitas'; e.F = S4.Fuego(); e.P = S4.Jugador(e.F)
        e.z, e.fus, e.Trec, e.masa = z, fus, Trec, masa; S4.fundir_nucleo(T, dt)
        out['nucleo'].append(dict(de=z, T=T, tRecord=Trec, fusion=fus, masa=masa, dt=dt, z=e.z, fusionDespues=e.fus, masaDespues=e.masa))
# lo que da cada elemento, al fabricarlo y al empezar una vuelta (tienen que coincidir)
out['elementos'] = []
def dado(F, P): return dict(red=dict(P.red), fuego=sorted(F.fuego), defectos=sorted(P.done), hitos=sorted(h for h in C3.PU['hitos'] if F.hito(h)), temple_x=F.bon['temple_x'], estratos=P.est_open)
for z in range(1, 27):
    e = estrella(0); e.bot = 'sin_orbitas'; F = S4.Fuego(); P = S4.Jugador(F); e.masa = 1e9
    for k in range(1, z + 1): S4.ganar(k)
    ya = dado(F, P); F = S4.Fuego(); P = S4.Jugador(F)
    if e.tiene('N'): C3.estratos_llenos(P)
    assert ya == dado(F, P), S4.ELEM[z - 1]
    out['elementos'].append({'z': z, 's': S4.ELEM[z - 1], **ya})
# los logros: cuales se cumplen y lo que suman a los canales
out['logros'] = []
for z, dig, n, nodos, ng, nubes, exp, radios in ((0, 0, 1, 0, 0, 0, 0, ()), (5, 1, 2, 3, 0, 0, 0, (4.0, 4.0)), (14, 2, 12, 9, 0, 0, 0, (1.0, 2 ** (2 / 3), 2 ** (4 / 3))), (20, 4, 26, 18, 100, 0, 0, (1.0, 2 ** (2 / 3), 4.0)), (25, 5, 45, 24, 99, 5, 600, (4.0, 4.0, 4.0)), (26, 6, 60, 25, 300, 9, 599, (4.0, 4.0, 4.0))):
    e = estrella(1e5); e.z = z; e.dig = dig; e.n = n; e.estelar = set(list(S4.K['estelar']['nodos'])[:nodos]); e.ng = ng; e.osc['n'] = nubes; e.exp = exp
    for p, r in zip(S4.TODOS, radios): e.radio[p] = r; e.xp[p] = 0.0
    out['logros'].append(dict(z=z, cifras=dig, colapsos=n - 1, estelar=nodos, gigantes=ng, nubes=nubes, expansion=exp, radios=radios, canales=e.fuentes()['logros'], tiene=sorted(e.logros)))
FUENTES = ('gravedad', 'nebulosa', 'estelar', 'planetas', 'resonancias', 'cometa', 'geometria', 'radianes', 'pozo', 'luz', 'criticalidad', 'expansion')
def canales(e, **kw):
    f = e.fuentes(**{'pozo': False, **kw}); return {c: sum(f[k].get(c, 0.0) for k in FUENTES if k in f) for c in ('prod', 'bras', 'T', 'fus', 'calor', 'masa')}
def orbitas(e, radios, horas):
    for p, r, h in zip(S4.TODOS, radios, horas): e.radio[p] = r; e.xp[p] = h * 3600.0
    return dict(radios=radios, horas=horas)
# la Nebulosa, el Telescopio y los niveles estelares, con los tres planetas quietos en 4 UA
out['estelares'] = []; TODOS = list(S4.K['estelar']['nodos'])
for masa, neb, nebm, tel, nodos, tipo, eco in ((0, 0, (0, 0, 0), (0, 0), [], 'supergigante', 0), (500, 2.5, (2, 1, 0), (0, 0), ['ruptura', 'estratos'], 'supergigante', 1e6),
        (5e4, 9, (4, 3, 2), (1, 1), ['ruptura', 'estratos', 'cascada_plus', 'mutacion_plus', 'memoria'], 'enana', 3e12), (5e4, 9, (4, 3, 2), (3, 2), ['mutacion_plus'], 'gigante', 0),
        (1e8, 25, (8, 7, 5), (5, 4), TODOS, 'supergigante', 1e40), (1e8, 25, (8, 7, 5), (5, 4), TODOS, 'gigante', 1e40)):
    e = estrella(masa); e.z = 14; e.neb = neb; e.nebm = dict(zip(e.nebm, nebm)); e.tel = dict(zip(e.tel, tel)); e.estelar = set(nodos); e.tipo = tipo; e.eco = eco; orbitas(e, (4.0, 4.0, 4.0), (0, 0, 0))
    caso = dict(masa=masa, neb=neb, nebm=e.nebm, tel=e.tel, estelar=nodos, tipo=tipo, eco=eco, canales=canales(e), polvo=e.polvo(), memoria=S4.brasas_eco(e) if 'memoria' in nodos else 0)
    S4.crecer_nebulosa(3600, False); out['estelares'].append({**caso, 'crece': e.neb - neb})
# los planetas: periodo, resonancias, velocidad, nivel, la reliquia que valen y lo que empujan, con y sin Cometa; y la cadena que arma el bot
out['planetas'] = []
for z, radios, horas, hereda, neb, nebm, tel in ((3, (4.0,), (0.5,), (3,), 0, (0, 0, 0), (0, 0)), (4, (1.0, 2 ** (2 / 3)), (2, 1), (0, 2), 0, (0, 0, 0), (0, 0)), (5, (1.0, 1.59), (3, 2.2), (0, 0), 4, (1, 0, 1), (0, 0)),
        (12, (1.0, 2 ** (2 / 3), 2 ** (4 / 3)), (20, 14, 6), (0, 0, 0), 30, (3, 2, 2), (0, 0)), (12, (1.0, 1.31, 1.717), (20, 14, 6), (0, 7, 0), 30, (3, 2, 2), (0, 0)), (14, (1.0, 1.0, 1.31), (40, 30, 25), (0, 0, 0), 60, (4, 3, 3), (1, 1)),
        (20, (2.0, 3.0, 8.0), (90, 70, 33.3), (0, 0, 0), 90, (6, 5, 5), (3, 2)), (22, (1.5, 2.38, 3.12), (200, 150, 99), (0, 0, 0), 120, (8, 7, 6), (4, 3))):
    e = estrella(1e5); e.z = z; e.neb = neb; e.nebm = dict(zip(e.nebm, nebm)); e.tel = dict(zip(e.tel, tel)); o = orbitas(e, radios, horas); e.hereda = dict(zip(S4.TODOS, hereda))
    caso = dict(z=z, neb=neb, nebm=e.nebm, tel=e.tel, hereda=hereda, **o, polvo=e.polvo(), canales=canales(e), conCometa=canales(e, cometa=1.0),
        cada=[dict(periodo=e.periodo(p), resonancias=e.resonancias(p), vel=e.vel(p), nivel=e.nivel(p), nivelReliquia=e.nivel_rel(p)) for p in e.xp])
    e.masa = 10; S4.acomodar(); out['planetas'].append({**caso, 'acomodada': [e.radio[p] for p in e.xp], 'masa': e.masa})
out['costosNebulosa'] = [{'k': k, 'nivel': n, 'costo': q['c0'] + q['paso'] * n} for g in ('mejoras', 'telescopio') for k, q in S4.K['nebulosa'][g].items() for n in (0, 1, 5)]
# el Vacio: la energia de una visita comprando apenas alcanza, lo que paga al salir, las mejoras con Radianes y lo que da afuera ; con el Potasio, las gigantes que caen adentro, y una implosion al entrar
out['vacio'] = []
for z, nodos, dig, vac, rad, rec, tau, gu, crit, implota in (*((*c, 0, 0, False) for c in ((11, [], 0, (0, 0), 0, 0.0, 30), (11, [], 0, (0, 0), 0, 0.0, 300), (11, [], 1, (2, 1), 40, 9.0, 600), (16, ['defectos'], 2, (3, 3), 900, 12.0, 300), (18, ['defectos'], 3, (6, 7), 5e4, 30.0, 900),
        (18, [], 4, (10, 9), 1e7, 5.0, 1800), (18, [], 6, (12, 11), 1e9, 900.0, 60))),
        (17, [], 2, (3, 3), 900, 12.0, 300, 90, 0, False), (17, [], 2, (3, 3), 900, 40.0, 120, 600, 0, False), (18, [], 3, (6, 7), 5e4, 30.0, 600, 3600, 0, False), (16, [], 2, (3, 3), 900, 12.0, 300, 600, 0, False),
        (19, [], 3, (6, 7), 5e4, 30.0, 100, 0, 0, False), (19, ['defectos'], 3, (6, 7), 5e4, 30.0, 900, 600, 4, False), (21, [], 4, (10, 9), 1e7, 5.0, 120, 0, 0, True), (21, [], 4, (10, 9), 1e7, 5.0, 600, 3600, 9, True), (25, [], 4, (10, 9), 1e7, 5.0, 600, 3600, 9, False)):
    e = estrella(5e4); e.z = z; e.estelar = set(nodos); e.dig = dig; e.vac = dict(zip(e.vac, vac)); e.rad_tot = rad; e.rec = rec; e.guardado = gu; e.niv['criticalidad'] = crit; e.anti = S4.K['antiarena']['implosion'] if implota else 0; orbitas(e, (4.0, 4.0, 4.0), (0, 0, 0)); S4.ACT['prod'] = canales(e)['prod']
    caso = dict(z=z, estelar=nodos, cifras=dig, mejoras=dict(e.vac), radTotal=rad, record=rec, tau=tau, guardado=gu, criticalidad=crit, implota=implota, fuerza=S4.fuerza_vacio(), energia=S4.energia_vacio(tau), precision=S4.precision(S4.energia_vacio(tau)))
    S4.entrar_vacio(tau, implota=implota); out['vacio'].append({**caso, 'despues': dict(gigantes=e.gx, antigranos=e.anti, rad=e.rad, radTotal=e.rad_tot, record=e.rec, cifras=e.dig, mejoras=dict(e.vac)), 'canales': canales(e)})
out['costosVacio'] = [{'k': k, 'nivel': n, 'log10': S4.costo_adentro(k, n)} for k in S4.ADENTRO for n in (0, 1, 4)]
# el espacio-tiempo: el pulso del Pozo segun sus mejoras, cuando esta activo, lo que da con la Velocidad de la luz, el techo del tiempo guardado y el pico de soltarlo
out['espacio'] = []
for z, n in ((9, (0, 0, 0, 0, 0)), (9, (1, 0, 2, 0, 0)), (15, (2, 3, 5, 4, 0)), (17, (4, 4, 8, 10, 3)), (18, (5, 3, 12, 13, 4)), (18, (5, 4, 15, 17, 5)), (18, (5, 5, 20, 20, 5))):
    e = estrella(1e5); e.z = z; orbitas(e, (4.0, 4.0, 4.0), (0, 0, 0)); e.niv.update(zip(('pozo_dura', 'pozo_recarga', 'pozo_fuerza', 'luz', 'tiempo'), n)); d, r = S4.pozo_pulso(e)
    out['espacio'].append(dict(z=z, niveles={k: e.niv[k] for k in ('pozo_dura', 'pozo_recarga', 'pozo_fuerza', 'luz', 'tiempo')}, dura=d, recarga=r, activo=[[t, t % (d + r) < d] for t in (0, 9, 11, 100, 299, 301, 12345)],
        techo=S4.techo(e), prendido=canales(e, pozo=True), apagado=canales(e)))
out['suelta'] = [{'s': g, 'pico': S4.suelta(g)} for g in (0, 1, 600, 1800, 3599, 3600, 1e6)]
out['costosEspacio'] = [{'k': k, 'nivel': n, 'costo': q['c0'] * q['x'] ** n, 'max': q['max']} for k, q in S4.K['mejoras'].items() if k[0] != '_' for n in sorted({0, min(1, q['max'] - 1), q['max'] - 1})]
# la Criticalidad y la Antiarena: cuando cae cada gigante y su tamano; una vuelta entera (la implosion trae la siguiente) y las Brasas de Rebobinar
out['gigantes'] = [{'n': n, 'espera': S4.espera(n), 'tamano': S4.tamano(n)} for n in (*range(12), 99, 1000)]
out['criticalidad'] = []
for z, crit in ((18, 0), (19, 0), (19, 3), (21, 0), (24, 7)):
    e = estrella(1e5); e.z = z; e.niv['criticalidad'] = crit; orbitas(e, (4.0, 4.0, 4.0), (0, 0, 0)); pasos = []
    for dt in (30, 600, 1, 4, 3000, 59, 2, 7200, 4, 60):
        S4.avanzar_gigantes(dt); si = S4.implosionar()
        pasos.append(dict(dt=dt, n=e.ng, falta=e.falta, vuelta=e.gv, antigranos=e.anti, centro=e.centro, implosiono=si, masa=canales(e)['masa']))
    out['criticalidad'].append(dict(z=z, nivel=crit, pasos=pasos))
# los niveles estelares que dependen de como va la vuelta: con las Compresiones que dan esa Densidad, calentando y enfriando
out['vivos'] = []; L1 = S.L1['compresion']
for z, comp, enf, dig, crit, imp, gig, antes, halo, Tn, Tprev, horas, quieta in ((8, 0, False, 0, 0, 0, 0, 0, 0, 0, 0, (0, 0), 0), (14, 17, False, 2, 0, 0, 0, 0, 0, 6e4, 7e4, (20, 14, 6), 600), (19, 17, True, 3, 2, 0, 5.5, 8, 0, 9e4, 7e4, (20, 14, 6), 1800), (25, 9, False, 6, 7, 4, 30, 12, 60, 1e6, 2e6, (90, 60, 95), 3600), (25, 17, True, 4, 9, 25, 3, 40, 0, 1e6, 2e6, (9, 60, 9), 9e4)):
    e = estrella(1e5); e.z = z; e.estelar = set(TODOS) - {'mutacion_plus'}; e.D = 1 + L1['densidad_por_nivel'] * comp; e.F = S4.Fuego(); e.F.modo = 'enf' if enf else 'cal'; e.dig = dig; e.niv['criticalidad'] = crit
    e.cuenta['implosiones'] = imp; e.gv = gig; e.gprev = antes; e.gx = gig; e.t = 1e5; e.halo = 1e5 + halo; e.Tn = Tn; e.Tprev = Tprev; e.neb = 30; orbitas(e, (1.0, 2 ** (2 / 3), 2 ** (4 / 3))[:len(horas)], horas); e.quieto = {p: 1e5 - quieta for p in e.xp}
    caso = dict(z=z, compresiones=comp, enfria=enf, cifras=dig, criticalidad=crit, implosiones=imp, gigantes=gig, antes=antes, halo=halo, tVuelta=Tn, tAntes=Tprev, horas=horas, quieta=quieta, D=e.D,
        canales={**canales(e), 'vid': sum(e.fuentes(pozo=False)[k].get('vid', 0.0) for k in ('gravedad', 'estelar'))}, vel=[e.vel(p) for p in e.xp])
    neb = e.neb; S4.crecer_nebulosa(3600, enf); out['vivos'].append({**caso, 'crece': e.neb - neb})
out['rebobinar'] = []
for nivel, nodos, eco, anti in ((0, [], 1e6, 6), (3, [], 1e40, 20), (7, ['memoria'], 1e40, 6), (0, ['memoria'], 0, 6), (2, ['memoria'], 1e12, 5)):
    e = estrella(1e5); e.z = 21; e.niv['rebobinar'] = nivel; e.estelar = set(nodos); e.eco = eco; e.anti = anti; si = S4.rebobinar()
    out['rebobinar'].append(dict(nivel=nivel, estelar=nodos, brasasAntes=eco, antigranos=anti, si=si, quedan=e.anti, brasas=S4.brasas_eco(e) if S4.eco(e) else 0))
# la Materia oscura: lo que junta el Telescopio apuntado a un radio, las nubes que vacia y lo que refuerza; y la Expansion: lo que rinde y cuanto agranda
out['oscura'] = []
for z, det, solo, miras in ((22, 0, 0, (4.5,)), (23, 0, 0, (4.5, 2.0, 6.6)), (23, 3, 0, (5.0, 1.0, 7.2)), (25, 10, 1, (4.5, 4.5, 4.5))):
    e = estrella(1e5); e.z = z; e.niv['oscura'] = det; e.niv['seguimiento'] = solo; orbitas(e, (1.0, 2 ** (2 / 3), 2 ** (4 / 3)), (20, 14, 6)); pasos = []
    for mira in miras:
        for dt in (60, 900, 7200):
            e.osc['mira'] = mira
            if e.tiene('V'): S4.juntar_oscura(dt)
            pasos.append(dict(mira=mira, dt=dt, n=e.osc['n'], queda=e.osc['queda'], junta=e.osc['junta'], materia=S4.materia(e), prendido=canales(e, pozo=True), vel=e.vel('cauce')))
    out['oscura'].append(dict(z=z, detectores=det, seguimiento=solo, pasos=pasos))
out['expansion'] = []
for z, hub, dig, seg in ((24, 0, 4, 600), (25, 0, 0, 0), (25, 0, 3, 60), (25, 0, 4, 60), (25, 2, 4, 1200), (26, 7, 4, 36000)):
    e = estrella(1e5); e.z = z; e.niv['hubble'] = hub; e.dig = dig; e.exp = seg; e.neb = 30; orbitas(e, (1.0, 2.0, 5.0), (20, 14, 6))
    out['expansion'].append(dict(z=z, hubble=hub, cifras=dig, segundos=seg, nuevo=S4.espacio_nuevo(e), estira=S4.estira(e), polvo=e.polvo(), canales=canales(e), fuerza=S4.fuerza_vacio()))
ruta = os.path.join(os.path.dirname(__file__), '..', 'tests', 'fixtures', 'capa4_sim.json')
with open(ruta, 'w', encoding='utf8') as f: json.dump(out, f, ensure_ascii=False, indent=1)
for g in out['gravedad']: print(' '.join(f'{k} {v:.4g}' for k, v in g.items()))
for c in out['estados']: print(f"{c['nombre']:32s} T {c['T']:.4g} Tn {c['Tn']:.4g} prod {c['produccion']:.6g} cris {c['cristales']} bras {c['brasas']} vid {c['vidrio']} partes", {k: round(v, 2) for k, v in c['partes'].items()})
