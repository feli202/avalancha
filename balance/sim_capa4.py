"""Simulador de la Capa 4 (Vacio) de Avalancha, encima de sim_capa3.py (lo importa, y con el la Capa 2 y la Arena): cada vuelta
rehace de verdad las Capas 1-3 desde cero, con el empuje de la Capa 4, hasta la temperatura del Colapso.

    python sim_capa4.py            -> tabla contra docs/capa4/ritmo.md, huecos, desglose por fuente y todos los bots en paralelo
    python sim_capa4.py --rapido   -> solo el bot normal
    python sim_capa4.py --vueltas  -> ademas, una linea por vuelta (--detalle: cada evento)
    python sim_capa4.py --over '{"gravedad.prod.1": 0.3}' [--cfg otro.json]  -> probar numeros sin tocar config_capa4.json (--over tambien acepta un archivo)

El tiempo cuenta desde la entrada a la Capa 4 (despues de la Ignicion): se conservan los logros de las Capas 1-3 con sus
recompensas y nada mas. Constantes: config_capa4.json. Todo numero grande en log10. Sale con error si algo queda FUERA.

Simplificado: sin progreso offline; el bot lee la curva de rotacion con un error y una demora fijos (bot.oscura_*), cambia el papel del Sismografo antes de que se llene, juega sin parar y mira cada 15 s.

Bots: normal; sin_vacio y sin_orbitas (control: tienen que tardar al menos x1,4); bucle (entra y sale del Vacio sin parar) y
acumula (solo entra a soltar el tiempo guardado) e implota (gasta todos los antigranos en implosiones adentro del Vacio, donde las
gigantes cuentan doble, y no rebobina): no pueden ganarle al normal por mas de x1,1.
"""
import heapq, json, math, os, sys
import sim_capa3 as C3
import sim_capa2 as S
from recompensas import CAPA, bonos
from sim_capa2 import L2, INF, NEG, l10, addlog

HERE = os.path.dirname(os.path.abspath(__file__))
L3, DFX = C3.L3, L2['defectos']
K = {}  # config_capa4.json (cargar)
ELEM = ['H', 'He', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne', 'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar', 'K', 'Ca', 'Sc', 'Ti', 'V', 'Cr', 'Mn', 'Fe']
Z = {k: i + 1 for i, k in enumerate(ELEM)}
GEO = ['cruz', 'espiral', 'hexagonal', 'diagonal', 'radial']
CANALES = ('prod', 'cris', 'bras', 'T', 'calor', 'vid', 'fus', 'masa')  # prod y cris: se suman al exponente; el resto, log10 de un multiplicador
BOTS = ('normal', 'sin_vacio', 'sin_orbitas', 'bucle', 'acumula', 'implota')

def cargar(path=None, over=None):
    K.clear(); K.update(json.load(open(path or os.path.join(HERE, 'config_capa4.json'), encoding='utf-8')))
    for k, v in (over or {}).items():
        ks = k.split('.'); d = K
        for x in ks[:-1]: d = d[int(x)] if isinstance(d, list) else d[x]
        d[int(ks[-1]) if isinstance(d, list) else ks[-1]] = v

def T_req(n):
    """temperatura que pide el Colapso n"""
    C = K['colapso']; return C['T1'] * C['x'] ** (min(n, C['n_tope']) - 1) * C['x_tras_tope'] ** max(0, n - C['n_tope'])

# ------------------------------------------------------------------ lo permanente
class Estrella:
    """Lo que un Colapso no reinicia."""
    def __init__(s, bot='normal'):
        s.bot = bot; s.t = 0.0; s.n = 1  # n: el proximo Colapso
        s.masa = s.mtot = 0.0; s.z = 0; s.fus = s.Trec = s.Tn = 0.0
        s.rad = s.rad_tot = 0.0; s.rec = 0.0; s.dig = 0; s.vac = {k: 0 for k in K['vacio']['mejoras']}; s.t_vacio = NEG; s.en_vacio = 0.0
        s.xp = {}; s.radio = {}; s.hereda = {}; s.guardado = 0.0; s.niv = {k: 0 for k in K['mejoras'] if k[0] != '_'}
        s.neb = 0.0; s.nebm = {k: 0 for k in K['nebulosa']['mejoras']}; s.tel = {k: 0 for k in K['nebulosa']['telescopio']}; s.tipo = 'supergigante'; s.vidrio = NEG; s.optica = None; s.estelar = set(); s.eco = 0.0; s.tv = 0.0
        s.ng = 0; s.falta = espera(0); s.gv = s.gx = 0.0; s.anti = 0; s.centro = 0.0; s.fase = 0.0; s.rebobinada = False; s.exp = 0.0; s.osc = dict(junta=0.0, n=0, queda=1.0, mira=K['oscura']['mira'], ve=0.0); s.cuenta = dict(gigantes=0, adentro=0, implosiones=0, rebobinadas=0)
        s.halo = NEG; s.quieto = {}; s.D = 1.0; s.imp0 = 0; s.gprev = s.Tprev = 0.0  # lo que miran los niveles estelares
        s.logros = set(); s.eventos = []; s.vueltas = []; s.partes = []; s.pesos = []
    def tiene(s, e): return s.z >= Z[e]
    def est(s, k, d=0): return K['estelar']['nodos'][k].get('x', d) if k in s.estelar else d  # lo propio de un nivel estelar; d: sin el
    def efectos(s): return [K['elementos'][e] for e in ELEM[:s.z]]  # lo que dan los elementos que ya estan en la tabla
    def ev(s, nombre, nuevo=True): s.eventos.append((s.t, nombre, nuevo))
    # ---- planetas
    def periodo(s, p): return s.radio[p] ** 1.5  # Kepler
    def resonancias(s, p):
        """con cuantos planetas esta en 2:1 o 3:2"""
        if not s.tiene('Mg'): return 0
        n = 0
        for q in s.radio:
            if q == p or q == 'cometa': continue
            a, b = sorted((s.periodo(p), s.periodo(q)))
            n += any(abs(b / a / x - 1) < K['planetas']['tolerancia'] for x in (2, 1.5))
        return n
    def res_x(s):
        R = K['planetas']; return R['resonancia_x'] * (R['titanio_x'] if s.tiene('Ti') else 1) * (1 + K['oscura']['resonancia'] * materia(s))
    def polvo(s):
        """Nebulosa: Polvo que acelera a los planetas; mas espacio con orbitas lejanas. Telescopio (Silicio): el espejo ve mas Polvo, la placa la hace crecer mas rapido"""
        if not s.tiene('B') or not s.radio: return 0.0
        N = K['nebulosa']; esp = estira(s) * sum(s.radio.values()) / len(s.radio)  # la Expansion agranda las orbitas; el anio no cambia
        return N['polvo'] * math.sqrt(s.neb) * (1 + N['mejoras']['condensacion']['x'] * s.nebm['condensacion']) * (1 + N['telescopio']['espejo']['x'] * s.tel['espejo']) * esp ** N['espacio_exp']
    def vel(s, p):
        v = (1 + s.polvo()) * (1 + s.res_x() * s.resonancias(p)) / s.periodo(p)
        if s.est('inercia'):  # Orbita estable: cuanto hace que no se mueve (adentro del Vacio no corre)
            v *= 1 + s.est('inercia') * min(1, (s.t - s.en_vacio - s.quieto.get(p, 0.0)) / K['estelar']['nodos']['inercia']['llega_s'])
        return v * (s.est('germen', 1) if p == min(s.xp, key=s.xp.get) else 1)  # Protoplaneta: el mas atrasado
    def nivel(s, p):
        R = K['planetas']; return int(R['nivel_k'] * (s.xp[p] / 3600) ** R['nivel_exp'])
    def nivel_rel(s, p):
        """la reliquia que vale el planeta; hasta el proximo Colapso, nunca menos que lo mejor que hubo engarzado de su tipo en la vuelta"""
        return max(int(s.nivel(p) * K['planetas']['nivel_reliquia']), s.hereda.get(p, 0))
    def cumple(s, con):
        """lo que pide un logro de la Capa 4 (config: logros)"""
        (que, x), = con.items()
        if que == 'elemento': return s.tiene(x)
        if que == 'resonancias': return sum(s.resonancias(p) for p in s.xp) / 2 >= x
        return {'encendida': 1, 'colapsos': s.n - 1, 'cifras': s.dig, 'estelar': len(s.estelar), 'gigantes': s.ng, 'nubes': s.osc['n'], 'z': s.exp / K['expansion']['t0_s'] if s.tiene('Mn') else 0}[que] >= x
    # ---- fuentes: {fuente: {canal: valor}}
    def fuentes(s, pozo=True, cometa=0.0):
        lg = math.log10(1 + s.mtot); f = {}
        f['gravedad'] = {c: v[0] + v[1] * min(lg, v[2]) for c, v in K['gravedad'].items() if c[0] != '_'}  # lo de las capas de abajo satura
        m = l10(K['geometrias']['multiplicador'][min(s.dig, 4)]) + max(0, s.dig - 4) * l10(K['geometrias']['digito_extra_x'])
        f['geometria'] = {c: m * x for c, x in K['geometrias']['canales'].items()}
        r = math.log10(1 + s.rad_tot); f['radianes'] = {c: r * x for c, x in K['vacio']['afuera'].items()}
        lo = {}
        for k, con in K['logros'].items():
            if k[0] != '_' and k not in s.logros and s.cumple(con): s.logros.add(k); s.ev(f'logro {k}', False)
        for k in s.logros:
            for c, x in K['recompensas'][k].items():
                if c.startswith('canal.'): lo[c[6:]] = lo.get(c[6:], 0) + x
        f['logros'] = lo
        if s.xp:  # los planetas alimentan a la estrella: niveles x Acrecion; Brillo estelar: el calor de la Nebulosa
            niv = sum(s.nivel(p) for p in s.xp) + (s.est('engarces2', 1) - 1) * max(s.nivel(p) for p in s.xp); M = K['nebulosa']['mejoras']
            f['planetas'] = {c: l10(1 + v * niv * (1 + M['acrecion']['x'] * s.nebm['acrecion'])) for c, v in K['planetas']['canales'].items()}
            pares = sum(s.resonancias(p) for p in s.xp) / 2  # cada par en resonancia tambien empuja a la estrella
            if pares: f['resonancias'] = {c: v * pares * s.res_x() / K['planetas']['resonancia_x'] for c, v in K['planetas']['resonancia_canales'].items()}
            if s.tiene('B'): f['nebulosa'] = {c: l10(1 + v * math.sqrt(s.neb) * (1 + s.nebm['brillo'])) for c, v in M['brillo']['canales'].items()}
        if s.tiene('F') and pozo:
            q = K['pozo']; x = (1 + q['fuerza_paso'] * s.niv['pozo_fuerza']) * (1 + K['oscura']['pozo'] * materia(s))
            f['pozo'] = {c: v * x for c, v in q['canales'].items()}
        if s.tiene('P'): f['luz'] = {c: v * (1 + s.niv['luz']) for c, v in K['luz']['canales'].items()}
        if s.tiene('K'): f['criticalidad'] = {'masa': math.log10(1 + K['criticalidad']['masa'] * (s.gv + s.est('eco2') * s.gprev))}  # las gigantes de esta vuelta; Replicas: parte de las de la anterior
        if s.tiene('Mn'): f['expansion'] = {c: v * espacio_nuevo(s) for c, v in K['expansion']['canales'].items()}
        if cometa: f['cometa'] = {c: v * cometa for c, v in K['planetas']['cometa']['canales'].items()}
        if s.estelar:  # cada nivel estelar suma un poco; Estratos, Cascada+ y Mutacion+, ademas lo suyo
            f['estelar'] = {'T': K['estelar']['por_nodo'] * len(s.estelar)}
            for c, nodo in (('fus', 'estratos'), ('calor', 'cascada_plus')):
                if nodo in s.estelar: f['estelar'][c] = K['estelar']['nodos'][nodo]['x']
            if 'mutacion_plus' in s.estelar:  # Evolucion estelar: el tipo de estrella que eligio
                for c, v in K['estelar']['nodos']['mutacion_plus']['tipos'][s.tipo].items(): f['estelar'][c] = f['estelar'].get(c, 0.0) + v
            for c, v in s.estelares().items(): f['estelar'][c] = f['estelar'].get(c, 0.0) + v
        return f
    def estelares(s):
        """lo que suman a los canales los niveles estelares que dependen de como va la vuelta (docs/capa4/nebulosa_constelacion.md)"""
        N = K['estelar']['nodos']; x = s.est; r = ritmo_gigantes(s) if s.tiene('K') else 0.0; enf = s.F.modo == 'enf' if hasattr(s, 'F') else False
        out = {'T': x('compactacion') * l10(max(1.0, s.D)) + l10(x('compactacion2', 1)) * min(N['compactacion2'].get('max', 0), s.cuenta['implosiones'] - s.imp0) + (l10(x('abismo', 1)) if s.t < s.halo else 0),
               'fus': (x('eco') if s.Tn < s.Tprev else 0) + l10(1 + x('capilaridad') * r) + l10(x('ruptura2', 1)) * s.z, 'vid': x('cristalografia') * s.dig + l10(1 + x('sedimento2') * r)}
        if 'presion' in s.estelar: out['fus' if enf else 'T'] += N['presion'].get('fus' if enf else 'x', 0)
        return {c: v for c, v in out.items() if v}
    def canal(s, c, **kw): return sum(d.get(c, 0.0) for d in s.fuentes(**kw).values())

# ------------------------------------------------------------------ Capas 1-3 con el empuje de la estrella
ES = None  # la Estrella de la partida en curso
ACT = {}   # canales de este momento (se recalculan en cada tick)

# los nodos abiertos y sus precios dependen solo de los niveles (los logros ya estan todos): se recuerdan, que es lo que mas tardaba
_abiertos, _precio = {}, {}
_red_cost = S.red_cost
def red_cost(k, lvl, b=None):
    if (k, lvl) not in _precio: _precio[k, lvl] = _red_cost(k, lvl, b)
    return _precio[k, lvl]

_do_shop = S.do_shop
def do_shop(P, t, log, stats):
    """lo mismo que S.do_shop (lo mas barato primero, hasta 400), con una cola cuando ya solo quedan los estratos por mejorar"""
    if P.est_open < 8 or P.open_nodes(): return _do_shop(P, t, log, stats)
    E = L2['estratos']; dv = P.b['div.estratos']; tipos = ((E['permeabilidad'], P.perm), (E['presion'], P.pres))
    def costo(i, k): q, niv = tipos[i]; n = niv[k]; return max(0, S.precio(q['c0'] + q['por_profundidad'] * k + q['paso'] * n + q['cub'] * n ** 3 / 6) - dv)
    cola = [(costo(i, k), k, i) for k in range(8) for i in (0, 1)]; heapq.heapify(cola)
    for _ in range(400):
        c, k, i = cola[0]
        if c > P.C: break
        P.C = S.sublog(P.C, c); tipos[i][1][k] += 1; heapq.heapreplace(cola, (costo(i, k), k, i))
    C, P.C = P.C, NEG; _do_shop(P, t, log, stats); P.C = C  # lo demas: Escarcha y Pulido

class Jugador(C3.Jugador):
    def __init__(s, F):
        s._eq = []; super().__init__(F)
        ES.P = s
        for q in ES.efectos(): s.dar(q)
    def dar(s, q):
        """lo que un elemento hace en las Capas 1-2: al empezar cada vuelta y en el momento de fabricarlo"""
        s.red.update(q.get('red', {}))                                # Helio: la Capa 1 sola
        if 'red_todos' in q: s.red.update({k: q['red_todos'] for k in s.red})  # Nitrogeno: la Constelacion conserva sus niveles
        if q.get('defectos_hechos'): s.done = set(S.DEFS)             # Neon
    @property
    def equipped(s):
        """los planetas reemplazan a la reliquia de su tipo: siempre engarzados, con su nivel"""
        pl = [(t, ES.nivel_rel(t)) for t in TODOS if t in ES.xp]
        if 'engarces' in ES.estelar and pl: pl.append(max(pl, key=lambda p: p[1]))
        return [p for p in s._eq if p[0] not in ES.xp] + pl
    @equipped.setter
    def equipped(s, v):
        s._eq = v; mas = C3.RF['engarces2']['niveles'] if v and s.F.tiene('engarces2') else 0
        for t in TODOS:  # dos del mismo tipo se suman: (nivel + 1) de cada una, y el Engaste de lava cuenta en las dos
            if t not in ES.xp: ES.hereda[t] = max(ES.hereda.get(t, 0), sum(n + 1 + mas for u, n in v if u == t) - 1 - mas)
    def open_nodes(s):
        k = (*s.red.values(), s.esc_on)
        if k not in _abiertos: _abiertos[k] = super().open_nodes()
        return _abiertos[k]

C3.LECHO_HASTA = 1e12  # con la Gravedad la Energia pasa de 1e7 ordenes
TODOS = list(C3.TIPOS)
def tipos_reliquia():
    """solo hay reliquias de los tipos que todavia no son planeta (C3.TIPOS es la lista de la Capa 2: las dos capas la miran)"""
    C3.TIPOS[:] = [t for t in TODOS if t not in ES.xp]
def reliquias(F, P, A):
    if C3.TIPOS: C3.reliquias(F, P, A) if F.nF else S.pick_relic(P, A)

class Fuego(C3.Fuego):
    def __init__(F):
        super().__init__('normal')
        F.log = set().union(*(CAPA[n] for n in (1, 2, 3))) - {'sinAmbar'}; F.b = bonos(F.log)
        ES.F = F
        for q in ES.efectos():
            F.dar(q)
            if 'conserva' in q and ES.optica: F.vidrio = F.vid_tot = ES.vidrio; F.optica = dict(ES.optica)
    def dar(F, q):
        F.fuego |= set(q.get('fuego', [])); F.bon['temple_x'] *= q.get('temple_x', 1)
        if F.tiene('sedimentacion'): C3.lecho_infinito()  # Neon lo da sin comprarlo
    def hito(F, nombre):
        return any(q.get('hitos') == 'todos' or nombre in q.get('hitos', []) for q in ES.efectos()) or super().hito(nombre)  # desde que se fabrica, sin esperar a la proxima vuelta
def compresion(): return 10 ** ACT.get('T', 0.0)  # Temperatura del Nucleo = la del Fuego x lo que comprime la estrella

def ablandar(x):
    """tope blando de cada parte de la produccion: sin el, con la Gravedad encima, Energia -> Brasas -> calor -> Energia se dispara, y
    Colores y Cauce (que crecen con el cuadrado) tapan a todo lo demas"""
    B = K['parte_blanda']; return x if x <= B['desde'] else B['desde'] * (x / B['desde']) ** B['exp']
_parts, _lograte = C3.Arena.logV_parts, C3.Arena.lograte
def logV_parts(A): return {k: ablandar(v) for k, v in _parts(A).items()}
def lograte(A):
    """produccion con el exponente de la estrella"""
    r = _lograte(A); return r * (1 + ACT.get('prod', 0.0)) if r > 0 else r
C3.Arena.logV_parts, C3.Arena.lograte = logV_parts, lograte

def comprar_max(A, f, L, cap=math.inf):
    """todos los niveles desde L cuyo precio f(n) (creciente) entra en la Energia: lo mismo que comprar de a uno, con biseccion"""
    tope = A.E - L2['autocompradores_umbral_log10']
    if L >= cap or f(L) > tope: return L
    lo, paso = L, 1
    while lo + paso < cap and f(lo + paso) <= tope: lo += paso; paso *= 2
    while paso > 1:
        paso //= 2
        if lo + paso < cap and f(lo + paso) <= tope: lo += paso
    for n in range(max(L, lo - 3), lo + 1): A.E = S.sublog(A.E, f(n))
    return lo + 1
_casc, _mut = C3.Arena.buy_casc, C3.Arena.buy_mut
def buy_casc(A):
    if not A.P.F.tiene('cascada_plus'): return _casc(A)
    if A.tier < C3.CAS['compresiones_para_desbloquear']: return
    cap = C3.CAS['nivel_max'] + A.m['cascMax']; dv = A.P.b['div.cascada']
    A.Lkr = comprar_max(A, lambda n: C3.costo(C3.CAS['c0'], C3.CAS['g'], 0, n, dv) + C3.extra(n, cap), A.Lkr); A.Lk = C3.efectivo(A.Lkr, cap)
def buy_mut(A):
    if not A.P.F.tiene('mutacion_plus'): return _mut(A)
    M = C3.MUT
    if A.defect == 'macla' or A.P.F.pareja == 'macla' or A.tier < M['compresiones_para_desbloquear'] or A.maxE_ever < M['energia_para_desbloquear_log10']: return
    cap = A.mut_cap(); dv = A.P.b['div.mutaciones']
    for j, k in enumerate(C3.MUTS): A.mutRaw[j] = comprar_max(A, lambda n: C3.costo(M[k]['c0'], M[k]['g'], 0, n, dv) + C3.extra(n, cap), A.mutRaw[j])
    A.mut = [C3.efectivo(x, cap) for x in A.mutRaw]
C3.Arena.buy_casc, C3.Arena.buy_mut = buy_casc, buy_mut

def tick(A, dt, human, t):
    """un paso de la corrida: la Capa 3 y encima fusion, planetas, Nebulosa, Pozo y tiempo guardado"""
    F = A.P.F; s = ES; s.t += dt; s.tv += dt
    activo = False
    if s.tiene('F'):
        d, r = pozo_pulso(s); activo = (s.t - s.fase) % (d + r) < d
        if activo and s.tiene('Cl') and not s.centro: s.guardado = min(techo(s), s.guardado + dt * K['tiempo']['por_s'])  # con el centro vacio (implosion) no se guarda
    co = 0.0
    if s.tiene('Ca'):
        q = K['planetas']['cometa']; co = 1.0 if s.t % (q['cada_min'] * 60) < q['dura_min'] * s.est('deshielo', 1) * 60 else 0.0
    s.D = A.D(); ACT.clear(); f = s.fuentes(activo, co)
    for d in f.values():
        for c, v in d.items(): ACT[c] = ACT.get(c, 0.0) + v
    F.bon['calor_x'] = s.calor0 * 10 ** ACT.get('calor', 0.0)
    if s.tiene('B') and A.rt <= dt + 1e-9 and t > dt: s.neb += s.est('sedimentacion') / 3600  # Disco de acrecion: recien comprimio
    C3.tick(A, dt, human, t); A.m = A.P.mods(A.defect)  # como el juego, en cada paso: aca los Estratos y la Temperatura suben mucho dentro de un mismo Infinito
    s.Tn = max(s.Tn, F.Ta * compresion()); s.Trec = max(s.Trec, s.Tn); fundir_nucleo(F.Tef() * compresion(), dt)
    for p in s.xp: s.xp[p] += s.vel(p) * dt
    crecer_nebulosa(dt, F.modo == 'enf'); avanzar_gigantes(dt); avanzar_oscura(dt)
    if s.tiene('Mn'): s.exp += dt
def crecer_nebulosa(dt, enfria):
    s = ES; N = K['nebulosa']
    if s.tiene('B'): s.neb += N['crece'] * (1 + N['telescopio']['placa']['x'] * s.tel['placa']) * dt / 3600 * (1 + N['enfriar_x'] * enfria) + s.est('frio') * enfria * dt / 3600

def pozo_pulso(s):
    q = K['pozo']
    d = q['dura_s'] * q['dura_x'] ** s.niv['pozo_dura']; r = q['recarga_s'] * q['recarga_x'] ** s.niv['pozo_recarga']
    return (d, 0.0) if d >= r else (d, r)  # maxeado: activo siempre
def techo(s): return K['tiempo']['techo_s'] * (1 + s.niv['tiempo'])

# ------------------------------------------------------------------ Criticalidad y Antiarena
# Cuanto se espera la gigante n y que tamano tiene: sin azar, con la secuencia R2 (dos numeros entre 0 y 1 bien repartidos), asi el juego y
# el simulador ven las mismas y nadie tiene mala suerte. La espera es la de un suceso al azar (exponencial); el tamano, la ley de potencia.
def espera(n): return -math.log(1 - (0.5 + (n + 1) * 0.7548776662466927) % 1)
def tamano(n):
    q = K['criticalidad']; v = (0.5 + (n + 1) * 0.5698402909980532) % 1; return (1 - v * (1 - q['max'] ** -q['exp'])) ** (-1 / q['exp'])
def ritmo_gigantes(s): return (1 + s.niv['criticalidad']) / K['criticalidad']['cada_s']  # por segundo
def avanzar_gigantes(dt, adentro=False):
    s = ES; s.centro = max(0.0, s.centro - dt)
    if not s.tiene('K'): return
    s.falta -= dt * ritmo_gigantes(s)
    while s.falta <= 0:
        x = tamano(s.ng); s.ng += 1; s.falta += espera(s.ng); s.cuenta['gigantes'] += 1; s.cuenta['adentro'] += adentro
        if adentro: s.gx += x
        else: s.gv += x
        if s.tiene('Sc'): s.anti += K['antiarena']['gigante']
def implosionar(adentro=False):
    """vacia el centro: el Pozo (afuera) empieza un pulso y la proxima gigante cae enseguida"""
    s = ES; A = K['antiarena']
    if not s.tiene('Sc') or s.centro or s.anti < A['implosion']: return False
    s.anti += A['devuelve'] - A['implosion']; s.centro = A['centro_s']; s.falta = min(s.falta, A['llega_s'] * ritmo_gigantes(s)); s.cuenta['implosiones'] += 1
    if not adentro: s.fase = s.t
    return True
def rebobinar():
    """al empezar la vuelta: la primera Fundicion suma una parte de los ordenes de magnitud de las Brasas de la anterior"""
    s = ES; A = K['antiarena']
    if not s.tiene('Sc') or s.rebobinada or not s.eco or s.anti < A['rebobinar']: return False
    s.anti -= A['rebobinar']; s.rebobinada = True; s.cuenta['rebobinadas'] += 1; return True
def bot_anti():
    """la misma regla que la Antiarena automatica: guarda para rebobinar y con lo que sobra implosiona"""
    A = K['antiarena']
    if ES.bot == 'implota':
        if ES.tiene('Sc') and not ES.centro and ES.anti >= A['implosion']: entrar_vacio(30, implota=True)
    elif ES.anti >= A['implosion'] + A['rebobinar']: implosionar()

# ------------------------------------------------------------------ Materia oscura y Expansion
def lugar_oscuro(n):
    """a que radio (UA) esta la nube n: sin azar, con la razon aurea, asi cada una queda lejos de la anterior"""
    a, b = K['oscura']['donde']; return a + (b - a) * ((0.5 + (n + 1) * 0.6180339887498949) % 1)
def acierto(n, mira): return math.exp(-((mira - lugar_oscuro(n)) / K['oscura']['ancho']) ** 2)
def materia(s):
    """cuanta Materia oscura hay en el halo, en niveles: el juego nunca lo muestra"""
    return K['oscura']['k'] * s.osc['junta'] ** K['oscura']['exp'] if s.tiene('V') else 0.0
def juntar_oscura(dt):
    """dt s con el Telescopio apuntado a un radio: junta segun lo cerca que este de la nube; vaciada, la siguiente esta en otro lado"""
    s = ES; O = K['oscura']; o = s.osc
    while dt > 0:
        if s.niv['seguimiento']: o['mira'] = lugar_oscuro(o['n'])
        ritmo = s.est('cristalografia2', 1) * acierto(o['n'], o['mira']) / (60 * O['nube_min']); usa = min(dt, o['queda'] / ritmo) if ritmo * dt > 1e-12 else dt
        o['junta'] += (1 + O['detector_x'] * s.niv['oscura']) * ritmo * usa; o['queda'] -= ritmo * usa; o['ve'] += usa; dt -= usa
        if o['queda'] < 1e-9: o['n'] += 1; o['queda'] = 1.0; o['ve'] = 0.0
def avanzar_oscura(dt):
    s = ES; o = s.osc
    if not s.tiene('V'): return
    if o['ve'] >= K['bot']['oscura_demora_s']: o['mira'] = lugar_oscuro(o['n']) + K['bot']['oscura_error']  # leyo la curva
    juntar_oscura(dt)
def espacio_nuevo(s):
    """lo que rinden las celdas nuevas: aparecen siempre al mismo ritmo, pero la que aparecio cuando el borde estaba en z rinde 1 / (1 + z), con
    z = segundos de la vuelta / t0. La suma es un logaritmo"""
    q = K['expansion']; return (1 + s.niv['hubble']) * math.log10(1 + s.exp / q['t0_s']) * (q['radial_x'] if s.dig >= 4 else 1) if s.tiene('Mn') else 0.0
def estira(s):
    """por cuanto se agrando el radio de la grilla (y el de las orbitas)"""
    q = K['expansion']; return min(q['radio_max'], math.sqrt(1 + q['area'] * espacio_nuevo(s)))

def T_min(z): return K['nucleo']['T_min'][z - 1]
def costo(z): return K['nucleo']['costo'][z - 1]
def fundir_nucleo(T, dt):
    """el Nucleo fusiona el ultimo elemento en el siguiente; desde el Litio se compra con Masa solar"""
    s = ES
    if s.z == 0 or s.z >= 26: return  # el Hidrogeno enciende el Nucleo con el primer Infinito
    if s.fus < 1 and s.Trec >= T_min(s.z + 1):  # la minima se alcanza una vez; la velocidad sigue a la Temperatura actual
        N = K['nucleo']; v = min(N['T_x_max'], (T / T_min(s.z + 1)) ** N['T_exp'])
        s.fus += dt / 60 / N['min'][s.z] * v * 10 ** ACT.get('fus', 0.0)
        if s.fus >= 1: s.ev(f'fusionado {ELEM[s.z]}', False)
    if s.fus >= 1 and s.masa >= costo(s.z + 1): ganar(s.z + 1)
def ganar(z):
    s = ES; s.masa -= costo(z); s.z = z; s.fus = 0.0; e = ELEM[z - 1]; s.ev(f'elemento {e}')
    s.F.dar(K['elementos'][e]); s.P.dar(K['elementos'][e])  # vale desde ya, no desde la proxima vuelta
    if K['elementos'][e].get('estratos_llenos'): C3.estratos_llenos(s.P)
    pl = {'Li': 'cauce', 'Be': 'cascada', 'Mg': 'mutaciones', 'Ca': 'cometa'}.get(e)
    if pl and pl != 'cometa': s.xp[pl] = 0.0; s.quieto[pl] = s.t - s.en_vacio; s.radio[pl] = K['planetas']['radio_inicial']; tipos_reliquia()
    acomodar()

def acomodar():
    """el bot pone los planetas en cadena 1:2:4 (cada par vecino en 2:1), pagando la orbita con Masa solar"""
    s = ES; R = K['planetas']
    if s.bot == 'sin_orbitas': return
    for i, p in enumerate(s.xp):
        r = R['radio_min'] * 2 ** (i * 2 / 3)
        if abs(s.radio[p] - r) > 1e-9 and s.masa >= R['costo_orbita']:
            s.masa -= R['costo_orbita']; s.radio[p] = r; s.quieto[p] = s.t - s.en_vacio; s.ev(f'orbita {p}')
            if i and s.resonancias(p): s.ev(f'resonancia {p}')

def comprar4(F):
    """mejoras de la Capa 4 con Masa solar, sin comerse el proximo elemento; nivel estelar; Nebulosa con Vidrio"""
    s = ES; acomodar(); prox = costo(s.z + 1) if 2 <= s.z < 26 else 0
    while True:
        ops = []
        for k, q in K['mejoras'].items():
            if k in ('pozo_dura', 'pozo_recarga') and not pozo_pulso(s)[1]: continue  # activo siempre: no hay nada que mejorar
            if k[0] != '_' and s.tiene(q['con']) and s.niv[k] < q['max']: ops.append((q['c0'] * q['x'] ** s.niv[k], 'm', k))
        if s.tiene('C'):
            for k, q in K['estelar']['nodos'].items():
                if k not in s.estelar and F.tiene(k) and not (k == 'defectos' and not s.dig): ops.append((q['costo'], 'e', k))
        if not ops: break
        c, tipo, k = min(ops)
        if c > s.masa or (c > K['bot']['mejora_frac'] * prox and s.masa - c < prox): break
        s.masa -= c
        if tipo == 'm': s.niv[k] += 1; s.ev(f'{k} nv{s.niv[k]}', s.niv[k] == 1 or s.niv[k] == K['mejoras'][k]['max'])
        else: s.estelar.add(k); s.ev(f'estelar {k}')
    while s.tiene('B'):  # se paga con Vidrio: lo gasta de verdad (el Horno y la Optica compiten)
        c, k, niv = min(((q['c0'] + q['paso'] * n[k], k, n) for n, qs in [(s.nebm, K['nebulosa']['mejoras'])] + [(s.tel, K['nebulosa']['telescopio'])] * s.tiene('Si') for k, q in qs.items()), key=lambda o: o[:2])
        if F.vidrio <= c: break
        F.vidrio = S.sublog(F.vidrio, c); niv[k] += 1; s.ev(f'nebulosa {k} nv{niv[k]}', niv[k] == 1)

# ------------------------------------------------------------------ el Vacio
def fuerza_vacio():
    """log10 de la energia que junta la pila diminuta en 10 min sin las mejoras de adentro: produccion con exponente x0,5"""
    s = ES; V = K['vacio']; g = K['geometrias']['multiplicador'][min(s.dig, 4)]
    return V['base'] * V['exponente'] * (1 + ACT.get('prod', 0.0)) * (1 + V['mejoras']['fuerza']['suma'] * s.vac['fuerza']) * g ** V['geo_exp'] * (V['azufre_x'] if s.tiene('S') else 1) * (1 + V['expansion'] * (1 + s.niv['hubble']) if s.tiene('Mn') else 1)  # la Expansion agranda tambien la pila de adentro
ADENTRO = ('granos', 'seguido', 'lugar')
def costo_adentro(k, n): q = K['vacio']['adentro'][k]; return q['c0'] + q['paso'] * n  # log10 de la energia de adentro
def paso_vacio(F, reloj, total, niv, dt):
    """dt s adentro: la energia (log10 de toda la que se junto) crece como (1 + reloj / tau0)^a; da lo mismo de a pasos chicos que de uno"""
    V = K['vacio']; D = V['adentro']; L = lambda r: math.log10(1 + r / V['tau0_s'])
    a = F / L(600) * (1 + D['lugar']['suma'] * niv['lugar']); r2 = reloj + dt * (1 + D['seguido']['suma'] * niv['seguido'])
    return r2, addlog(total, l10(D['granos']['x']) * niv['granos'] + S.sublog(a * L(r2), a * L(reloj)))
def visita(F, taus, paso=5):
    """log10 de la energia a los `taus` s de entrar, comprando apenas alcanza la mejora de adentro mas barata (lo gastado no baja el record)"""
    niv = {k: 0 for k in ADENTRO}; reloj = t = 0.0; total = 0.0; gastado = NEG; out = []
    for tau in taus:
        while t < tau - 1e-9:
            dt = min(paso, tau - t); reloj, total = paso_vacio(F, reloj, total, niv, dt); t += dt
            while True:
                c, k = min(((costo_adentro(k, niv[k]), k) for k in ADENTRO if niv[k] < K['vacio']['adentro']['max']), default=(math.inf, ''))
                if c > S.sublog(total, gastado): break
                gastado = addlog(gastado, c); niv[k] += 1
        out.append(total)
    return out
def energia_vacio(tau): return visita(fuerza_vacio(), (tau,))[0]
def precision(e):
    """cifras de pi despues de la coma: redondez de la geometria + Redondeo + energia de adentro"""
    s = ES; V = K['vacio']; return V['redondez'][min(s.dig, 4)] + V['mejoras']['redondeo']['suma'] * s.vac['redondeo'] + e / V['ordenes_por_cifra']
def radianes(e):
    V = K['vacio']; return V['rad_M'] * 10 ** (e / V['rad_ordenes']) if e > 0 else 0.0
def suelta(g):
    """tiempo guardado: el pico es proporcional a lo que guardaste, con tope de una cifra por suelta"""
    return min(1.0, g / K['tiempo']['s_por_cifra']) * K['vacio']['ordenes_por_cifra']
def entrar_vacio(tau, soltar=True, implota=False):
    """la vuelta queda congelada; al salir paga solo el record. Las gigantes siguen cayendo: las de adentro cuentan doble para los Radianes"""
    s = ES; s.gx = 0.0
    if implota: implosionar(True)
    avanzar_gigantes(tau, True); s.t += tau; s.en_vacio += tau; e = energia_vacio(tau)
    if soltar and s.tiene('Cl') and s.guardado > 0: e += suelta(s.guardado); s.guardado = 0.0
    crit = 1 + s.est('defectos2', K['criticalidad']['rad_x']) * K['criticalidad']['masa'] * s.gx
    if e > s.rec:
        d = (radianes(e) - radianes(s.rec)) * crit * (K['vacio']['azufre_rad_x'] if s.tiene('S') else 1) * (1 + K['estelar']['nodos']['defectos']['x'] * ('defectos' in s.estelar))
        s.rad += d; s.rad_tot += d; s.rec = e
    p = precision(e)
    if p >= s.dig + 1: s.dig += 1; s.ev(f'cifra {s.dig}')  # de a una: la geometria nueva cambia la pila
    while True:  # mejoras del Vacio con Radianes
        c, k = min((q['c0'] * q['x'] ** s.vac[k], k) for k, q in K['vacio']['mejoras'].items())
        if c > s.rad: break
        s.rad -= c; s.vac[k] += 1; s.ev(f'vacio {k} nv{s.vac[k]}', s.vac[k] == 1)
    s.t_vacio = s.t
    if 'abismo' in s.estelar: s.halo = s.t + min(K['estelar']['nodos']['abismo'].get('max_s', 0), tau)
def bot_vacio():
    s = ES; B = K['bot']
    if not s.tiene('Na') or s.bot == 'sin_vacio': return
    if s.bot == 'bucle': return entrar_vacio(30)
    if s.bot == 'acumula':
        if s.tiene('Cl') and s.guardado >= techo(s) - 1: entrar_vacio(30)
        return
    if s.t - s.t_vacio < B['vacio_cada_min'] * 60: return
    pico = suelta(s.guardado) if s.tiene('Cl') else 0.0
    taus = (120, 300, 600, 900); es = visita(fuerza_vacio(), taus)
    for tau, e in zip(taus, es):  # lo mas corto que alcance para una cifra nueva
        if precision(e + pico) >= s.dig + 1: return entrar_vacio(tau)
    if radianes(es[1] + pico) > (1 + B['vacio_gana']) * radianes(s.rec): entrar_vacio(300)

# ------------------------------------------------------------------ una vuelta: Capas 1-3 desde cero hasta el Colapso
def masa_colapso(n, T):
    """Masa solar = M (T max / T_req)^masa_exp (T_req / T1)^masa_T_exp"""
    C = K['colapso']; r = T_req(n)
    return 0.0 if T < r else C['M'] * (T / r) ** C['masa_exp'] * (r / C['T1']) ** C['masa_T_exp'] * 10 ** ACT.get('masa', 0.0)

def brasas(F, P, tv):
    return math.floor(C3.brasas_al_fundir(F, P, tv) * 10 ** min(280.0, ACT.get('bras', 0.0)))

def eco(s):
    """parte del progreso (ordenes de magnitud de Brasas) de la vuelta anterior con la que arranca esta: el 40 % de las Brasas en si
    seria casi toda la Temperatura (que sube con Brasas ^0,12) y las vueltas durarian segundos"""
    A = K['antiarena']; return (min(A['eco_max'], A['eco'] * (1 + s.niv['rebobinar'])) if s.rebobinada else 0) + (K['estelar']['nodos']['memoria']['x'] if 'memoria' in s.estelar else 0)
def cristales(F, lc):
    """log10 de los Cristales de un Infinito con el exponente de la estrella: lo que paga y lo que mira el bot para decidir cuando hacerlo"""
    if lc > 0: lc *= 1 + ACT.get('cris', 0.0)
    return C3.soft_cristales(lc) if F.tiene('ruptura') else lc
def brasas_eco(s): return math.floor(10 ** (eco(s) * l10(max(1, s.eco)))) if s.eco else 0  # sin Rebobinar ni Memoria da 1 Brasa, que no pesa: el juego no la da

def vuelta(tmax, check):
    """devuelve True si colapso, False si se acabo el tiempo. Copia el orden de C3._simular, con la primera Fundicion desde la Capa 1"""
    s = ES; PU = C3.PU; REQ = L3['fundicion']['requisito_log10']; M = L2['escarcha']['mejoras']; req = T_req(s.n)
    base = (L2['estratos']['permeabilidad']['suma_gamma'], None, {k: M[k]['paso'] for k in M}); S.COMP[:] = C3.COMP0
    t0 = s.t; s.tv = 0.0; s.Tn = 0.0; s.hereda = {}; F = Fuego(); s.calor0 = F.bon['calor_x']; stats = dict(rupturas_escarcha=0); primera_vuelta = s.n == 1
    marca = lambda nombre, sentida=True, t=None: s.ev('fuego ' + nombre, False) if primera_vuelta else None
    s.gprev = s.gv; s.imp0 = s.cuenta['implosiones']; s.Tprev = s.vueltas[-1][3] if s.vueltas else 0.0; s.gv = s.exp = 0.0; s.rebobinada = False
    if s.bot != 'implota': rebobinar()
    ACT.clear(); ACT.update({c: s.canal(c, pozo=False) for c in CANALES})
    tv = None; mejor = (0.0, 0.0); ult = None; nf = 0; tf1 = None; vistos = None
    try:
        while True:
            if tv is not None:  # fundir
                F.logros(P, tv); b = brasas(F, P, tv)
                if F.nF == 0: b += brasas_eco(s)  # Rebobinar y Memoria cosmica
                F.brasas += b; F.Btot += b; F.nF += 1; F.ult_lc = NEG
                if F.nF == 1: tf1 = s.tv; s.ev('Fundicion 1', False)
            P = Jugador(F); P.b = F.b; C3.escalado(F, base); F.reparto = {'pila': 1.0}; C3.poner_lupa(F, True)
            if F.nF and F.hito('cristales_1e50'): P.C = P.Ctot = PU['hitos_cristales_log10'] + F.b['cristales_arranque']
            if s.tiene('N'): C3.estratos_llenos(P)
            t0f = s.t; en0 = s.en_vacio; listo = None; primero = True; intentos = 0; vistos = vistos or set(P.red); quiere = False; ult = None; tv = 0.0
            while True:
                d, n = C3.elegir_defecto(P, F, quiere, intentos); intentos += n > 1
                viejo = C3.poner_carga(F, d, n) if d else None; F.carga_actual = n; F.tv = tv; F.t0 = s.t
                x10 = P.Ctot + l10(L2['infinito_auto']['multiplicar_x']); tope = math.inf if F.tiene('ruptura') else REQ
                S.FIN_INF = (lambda t, lc, x10=x10, tope=tope: lc >= tope or (t >= L3['bot_infinito_s'] and lc >= x10)) if F.nF else (lambda t, lc: lc >= REQ)
                S.LC_F = lambda lc: cristales(F, lc); r5 = F.regla5
                try: dur, A, ok = S.play_arena(P, d, check, tv, stats)
                finally:
                    if viejo: C3.sacar_carga(F, d, viejo)
                    F.carga_actual = 1
                F.eventos.clear(); ab = d and not ok
                if not ab:
                    P.ninf += 1
                    if s.z == 0: ganar(1)
                    if n == 1 and (ult is None or not d or ult.defect): ult = A
                P.last_mut = list(A.mut); P.last_mut_raw = list(A.mutRaw); P.last_D = A.D()
                if d and ok and n > 1:
                    F.cargas[d] = n; bc = C3.DF2['brasas_por_carga'][n]; F.brasas += bc; F.Btot += bc; C3.premio_carga(F, d, n)
                elif d and ok:
                    P.done.add(d); F.def_ctot[d] = P.Ctot
                    if primera_vuelta: s.ev(f'defecto {d}', False)
                elif d and n > 1: F.reintento[(d, n)] = F.Tmax * C3.DF2['reintento_T_x']
                elif d: P.retry_at[d] = P.Ctot + DFX['reintento_cristales_totales_log10']
                lc = NEG if ab else cristales(F, S.infinity_reward(P, A, d, ok))
                if lc > NEG:
                    u, F.ult_lc = F.ult_lc, lc; H = 'ruptura' in s.estelar  # Horizonte de sucesos: Cristales por segundo
                    if (H or F.Tmax >= L3['cristales_por_segundo']['temperatura']) and u > NEG and not d: lc = addlog(lc, u + l10(dur * (K['estelar']['nodos']['ruptura']['x'] if H else 1)))
                    P.C = addlog(P.C, lc); P.Ctot = addlog(P.Ctot, lc)
                    if not F.tiene('ruptura'): P.C = min(P.C, INF); P.Ctot = min(P.Ctot, INF)
                if not ab: reliquias(F, P, A)
                P.last_logG = max(10.0, A.lG)
                vl = C3.vidrio_log(F, P) + ACT.get('vid', 0.0)
                if vl > NEG and r5 != 'horno_apagado':
                    g = vl + l10(dur + (C3.RF['cristalografia']['vidrio_s_por_infinito'] if F.lado_ef('cristalografia') == 'f' and not ab else 0)); F.vidrio = addlog(F.vidrio, g); F.vid_tot = addlog(F.vid_tot, g)
                if F.lado_ef('cristalografia') == 'h' and not ab: F.sumar_temple(PU['bifurcaciones']['cristalografia']['temple_por_infinito'], s.t)
                if F.tiene('frio'): F.logX = P.logX; g = C3.esq_log(F, P) + l10(dur); P.esq = addlog(P.esq, g); F.esq_tot = addlog(F.esq_tot, g)
                for k, p in base[2].items(): M[k]['paso'] = p * (C3.EE['paso_x'] if F.tiene('frio') else 1)
                if F.nF: C3.estratos_llenos(P)
                do_shop(P, tv, lambda *a: None, stats)
                if primera_vuelta:
                    for k in vistos - {k for k in P.red if not P.red[k]}: s.ev(f'vuelve {k}', False); vistos.discard(k)
                if P.s[7] >= L2['estratos']['meta_1_1_estrato8_log10'] and 'impureza' in P.done and not P.esc_on:
                    P.esc_on = True
                    if primera_vuelta: s.ev('Escarcha', False)
                if F.nF:
                    if primero: F.reparto = C3.reparto_bot(F); C3.poner_lupa(F, False); primero = False
                    F.logros(P); C3.comprar(F, P, marca)
                comprar4(F); bot_anti(); bot_vacio(); tv = s.t - t0f - (s.en_vacio - en0)
                if s.z >= 26: s.ev('Supernova'); return True
                # ---- colapsar: con el requisito cumplido, cuando alcanza para el proximo elemento o la Masa por minuto deja de subir
                m = masa_colapso(s.n, s.Tn); ritmo = m / (s.tv + K['bot']['colapso_extra_s'])
                if m > 0 and ritmo > mejor[0]: mejor = (ritmo, s.t)
                if m > 0 and (s.masa + math.floor(m) >= costo(max(3, s.z + 1)) or ritmo < mejor[0] * 0.98 or s.t - mejor[1] > K['bot']['colapso_espera_s'] or s.tiene('Cr')):
                    m = math.floor(m); s.masa += m; s.mtot += m
                    s.vueltas.append((s.n, t0, s.tv, s.Tn, req, m, s.mtot, F.nF, s.z, s.dig, tf1, F.temple, l10(max(1, F.Btot)), F.Tmax)); s.ev(f'Colapso {s.n}', s.n == 1); s.n += 1
                    f = s.fuentes(pozo=True); s.pesos.append((s.t, s.n - 1, f))
                    if ult: ult.defect = None; ult.m = P.mods(None); s.partes.append((s.t, s.n - 1, ult.logV_parts()))
                    s.eco = F.Btot
                    if s.tiene('Al'): s.vidrio = F.vidrio; s.optica = dict(F.optica)
                    acomodar(); comprar4(F); return True
                if s.t >= tmax: return False
                # ---- fundir? (igual que C3)
                if P.Ctot < REQ: continue
                if F.nF == 0: break
                if listo is None: listo = tv
                if C3.pendiente(F, P) and tv - listo < L3['fundicion']['espera_fuego_max_min'] * 60: continue
                if F.tiene('ruptura') and brasas(F, P, tv) < L3['fundicion']['bot_multiplicar_x'] * F.Btot and tv - listo < L3['fundicion']['bot_espera_fusion_min'] * 60: continue
                quiere = True
                if C3.elegir_defecto(P, F, True, intentos)[1] > 1: continue
                break
            if F.nF and ult:
                ult.defect = None; ult.m = P.mods(None); parts = ult.logV_parts(); C3.ajustar_reparto(F, parts); C3.elegir_lados(F, P, parts); F.pesos = C3.pesos(parts)
            nf += 1
    finally:
        L2['estratos']['permeabilidad']['suma_gamma'] = base[0]; S.COMP[:] = C3.COMP0; S.FIN_INF = S.LC_F = None
        for k, p in base[2].items(): M[k]['paso'] = p

def simular(bot='normal', tmax=22 * 3600, check=15.0, desde=None, hasta_n=None, verbose=False):
    """una partida entera; desde: una Estrella ya empezada (para calibrar por tramos)"""
    global ES
    C3.cargar_pulido(); S.TICK = tick; S.PASO = K['bot']['paso_s']; S.red_cost = red_cost; ES = desde or Estrella(bot); ES.bot = bot; tipos_reliquia()
    while ES.t < tmax and ES.z < 26 and (hasta_n is None or ES.n <= hasta_n):
        if not vuelta(tmax, check): break
        if verbose: linea(ES.vueltas[-1])
    return ES

# ------------------------------------------------------------------ salida
hm = C3.hm
def linea(v):
    n, t0, dur, T, req, m, mtot, nF, z, dig, tf1, te, lb, Tf = v
    print(f'  Colapso {n:3d}  {hm(t0):>6s}  {dur / 60:6.1f} min (Fund. 1 a los {(tf1 or 0) / 60:5.1f}, {nF:3d} Fund.)  T {T:.3g} / {req:.3g} K  +{m:.4g} Masa (total {mtot:.4g})  {ELEM[z - 1] if z else "-":2s}  cifras {dig}  Fuego {Tf:.0f} K  Temple {te:.0f}  Brasas 1e{lb:.1f}', flush=True)

def primera(s, nombre): return next((t for t, n, _ in s.eventos if n == nombre), None)
def chequear(s):
    """filas de la tabla (nombre, objetivo h, sim), hueco maximo sin nada nuevo despues de la primera vuelta"""
    filas = []
    for nombre, a, b, ev in K['objetivos']:
        t = primera(s, ev); ok = t is not None and (a - 0.5) * 3600 <= t <= (b + 0.5) * 3600; filas.append((nombre, a, b, t, ok))
    t1 = primera(s, 'Colapso 1') or 0
    ts = [0.0] + [t for t, _, nuevo in s.eventos if nuevo or t < t1]; ts = sorted(ts)
    huecos = sorted(((y - x, x) for x, y in zip(ts, ts[1:])), reverse=True)
    return filas, huecos
def pesos_fuentes(s, canal):
    """parte de cada fuente en lo que la Capa 4 le suma a un canal (T: Temperatura del Nucleo; fus: velocidad de fusion), por Colapso, en log10"""
    out = []
    for t, n, f in s.pesos:
        w = {k: d[canal] for k, d in f.items() if d.get(canal, 0) > 0}; tot = sum(w.values())
        if tot: out.append((t, n, {k: v / tot for k, v in w.items()}, tot))
    return out
def reporte(s, vueltas=False, detalle=False):
    """imprime todo y devuelve si entro"""
    filas, huecos = chequear(s); fin = primera(s, 'Supernova')
    print(f"Capa 4, bot {s.bot}: {'Supernova a las ' + hm(fin) if fin else 'NO llega; corte a las ' + hm(s.t)}, {s.n - 1} Colapsos, Masa total {s.mtot:.4g}, {s.dig} cifras, Radianes {s.rad_tot:.4g}, {hm(s.en_vacio)} h en el Vacio")
    print('  ' + ', '.join(f'{v} {k}' for k, v in s.cuenta.items()).replace('adentro', 'de ellas adentro del Vacio') + f", {s.osc['n']} nubes oscuras (nivel {materia(s):.2f})")
    print(f"  {'Hito':44s} {'Objetivo':>13s} {'Sim':>6s} {'Dif':>7s}")
    for nombre, a, b, t, ok in filas:
        obj = hm(a * 3600) if a == b else f'{hm(a * 3600)}-{hm(b * 3600)}'
        d = '' if t is None else 0 if a * 3600 <= t <= b * 3600 else (t - a * 3600 if t < a * 3600 else t - b * 3600)
        print(f"  {nombre:44s} {obj:>13s} {hm(t) if t is not None else '--':>6s} {'' if t is None else ('+' if d >= 0 else '-') + hm(abs(d)):>7s}  {'ok' if ok else 'FUERA'}")
    print(f"  en rango: {sum(f[4] for f in filas)}/{len(filas)}")
    print('  huecos mas largos sin nada nuevo: ' + ', '.join(f'{d / 60:.0f} min (desde {hm(t)})' for d, t in huecos[:5]))
    bien = all(f[4] for f in filas) and huecos[0][0] <= 40 * 60
    lin = lambda w: ' '.join(f'{k} {100 * v:.0f}%' for k, v in sorted(w.items(), key=lambda y: -y[1]))
    for canal, nombre in (('T', 'Nucleo'), ('fus', 'Fusion')):
        pf = pesos_fuentes(s, canal); abierto = primera(s, 'cifra 1') or 7 * 3600  # antes del Vacio casi todo es Gravedad: todavia no hay otras fuentes
        peor = max(((max(w.values()), max(w, key=w.get), t) for t, n, w, x in pf if t > abierto), default=(0, '-', 0))
        bien &= peor[0] <= 0.4
        print(f'  desglose {nombre}: la que mas pesa desde el Vacio, {peor[1]} {100 * peor[0]:.0f}% ({hm(peor[2])})  {"ok" if peor[0] <= 0.4 else "FUERA"}')
        for t, n, w, x in pf[::max(1, len(pf) // 7)]: print(f'    {hm(t):>6s} C{n:<3d} x{10 ** x:<8.3g} {lin(w)}')
    peor = max(((max(C3.pesos(p).values()), t) for t, n, p in s.partes), default=(0, 0)); print(f'  desglose Arena: peor {100 * peor[0]:.0f}% ({hm(peor[1])})  {"ok" if peor[0] <= 0.4 else "FUERA"}'); bien &= peor[0] <= 0.4
    for t, n, p in s.partes[::max(1, len(s.partes) // 8)]: print(f'    {hm(t):>6s} C{n:<3d} Arena: ' + ' '.join(f'{k} {100 * v:.0f}%' for k, v in sorted(C3.pesos(p).items(), key=lambda x: -x[1])))
    if vueltas:
        for v in s.vueltas: linea(v)
    if detalle:
        for t, n, nuevo in s.eventos: print(f"  {hm(t):>6s} {'*' if nuevo else ' '} {n}")
    return bien

def _correr(a):
    bot, cfg, over, tmax = a; cargar(cfg, over); return simular(bot, tmax)
def arg(n, d=None): return sys.argv[sys.argv.index(n) + 1] if n in sys.argv else d
if __name__ == '__main__':
    cfg = arg('--cfg'); over = arg('--over', '{}'); over = json.loads(over) if over[0] == '{' else json.load(open(over, encoding='utf-8')); tmax = 3600 * float(arg('--horas', 22)); cargar(cfg, over)
    if '--rapido' in sys.argv: bien = reporte(simular(arg('--bot', 'normal'), tmax, verbose='--vivo' in sys.argv), '--vueltas' in sys.argv, '--detalle' in sys.argv)
    else:
        from multiprocessing import Pool
        with Pool(len(BOTS)) as p: r = dict(zip(BOTS, p.map(_correr, [(b, cfg, over, 36 * 3600 if b.startswith('sin') else tmax) for b in BOTS])))
        bien = reporte(r['normal'], '--vueltas' in sys.argv, '--detalle' in sys.argv); t = primera(r['normal'], 'Supernova')
        for b in BOTS[1:]:
            tb = primera(r[b], 'Supernova'); x = (tb or r[b].t) / t if t else math.nan
            ok = x >= 1.4 if b.startswith('sin') else x >= 1 / 1.1; bien &= ok
            print(f"  bot {b:12s} Supernova {hm(tb) if tb else '> ' + hm(r[b].t):>8s}  x{x:.2f}  ({'>= x1,4' if b.startswith('sin') else 'no menos de x0,91'})  {'ok' if ok else 'FUERA'}")
    sys.exit(0 if bien else 1)
