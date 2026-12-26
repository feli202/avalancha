"""Simulador de la Capa 3 (Fuego) de Avalancha, encima de sim_capa2.py (lo importa: la Arena, la Red, los Estratos,
los Defectos, el Relicario y la Escarcha son los de la Capa 2; aca solo se agrega el fuego). Modela el pulido
(docs/capa3/pulido/): calor de la pila, Temperatura actual / maxima / de equilibrio, Temple (Calentar / Enfriar),
Refrigerante, Brasas con Temple y vuelta rapida, Optica, bifurcaciones fuego o hielo, Defectos con giro e hitos de Fundicion.

    python sim_capa3.py             -> hitos contra docs/capa3/pulido/ritmo.md, desglose por fuente, huecos y los bots de control
                                       (nunca enfria, siempre fuego); ~40 s
    python sim_capa3.py --rapido    -> solo el bot principal (~10 s)
    python sim_capa3.py --vueltas   -> ademas, una linea por vuelta (--detalle: cada compra de fuego)

Arranca en la partida real de fin de Capa 2 migrada a 1e308 (docs/capa3/partidas/mi_partida_fin_capa2.txt) y funde a
las 0:00. El tiempo cuenta desde ahi. Constantes: config_capa3.json; lo del pulido en su seccion "pulido" ("sobre" pisa
claves viejas del config solo en el simulador, hasta que cada fase del pulido las pase al juego). Todo numero grande en log10. ref_capa3.py llama a estas funciones: no volver a correrlo
(regeneraria los fixtures del juego actual con las formulas del pulido) hasta la fase 4 del pulido.
"""
import base64, json, math, os, sys
import sim_capa2 as S
from recompensas import CAPA, bonos
from sim_capa2 import L1, L2, INF, NEG, l10, addlog, sublog, precio, DEFS

HERE = os.path.dirname(os.path.abspath(__file__))
L3 = json.load(open(os.path.join(HERE, 'config_capa3.json'), encoding='utf-8'))
PARTIDA = os.path.join(HERE, '..', 'docs', 'capa3', 'partidas', 'mi_partida_fin_capa2.txt')
DFX = L2['defectos']; COLS = L1['colores']; CAS = L1['cascada']; MUT = L1['mutaciones']; CAU = L1['caudal']
RF, MOT, HOR, LIB, EE, ESQ, DF2 = (L3[k] for k in ('red_fuego', 'motor', 'horno', 'liberaciones', 'escarcha_eterna', 'esquirlas_fuego', 'defectos'))
COMP0 = list(S.COMP)
TIPOS = L2['relicario']['tipos']
MUTS = ['caudal', 'colores', 'expansion', 'cascada']
ABANDONO = ('abandono_min', 'abandono_revisar_min', 'abandono_ventana_min', 'abandono_meta_max_min')
BIF = ['compactacion', 'presion', 'eco', 'cristalografia', 'abismo']  # orden de los umbrales de Temple
OPT = ['lupa', 'prisma', 'espejo', 'lente']
LIBRES = ['sedimentacion', 'cascada_plus', 'mutacion_plus', 'inercia']  # LIBERACIONES de logros.ts
PU = {}  # L3['pulido'], se lee en simular (tune_capa3 lo puede cambiar en memoria)

def setp(d, path, v):
    ks = path.split('.')
    for k in ks[:-1]: d = d[k]
    d[ks[-1]] = v
def cargar_pulido():
    global PU
    PU = L3['pulido']
    for k, v in PU['sobre'].items(): setp(L3, k, v)

def extra(n, cap):
    """liberaciones: pasado el tope, el nivel n cuesta paso_extra * j(j+1)/2 ordenes mas (j = niveles pasados)"""
    j = n - cap + 1
    return LIB['paso_extra'] * j * (j + 1) / 2 if j > 0 else 0.0
def efectivo(n, cap): return n if n <= cap else cap + (n - cap) * LIB['rinde']  # y cada nivel pasado rinde la mitad (en log)

class Fuego:
    """Lo permanente de la Capa 3: no se pierde al fundir. bot: 'normal', 'nunca_enfria' o 'siempre_fuego'."""
    def __init__(F, bot='normal'):
        F.bot = bot
        F.brasas = 0; F.Btot = 0; F.nF = 0; F.fuego = set(); F.ult_lc = NEG
        F.vidrio = F.vid_tot = NEG; F.horno = {k: 0 for k in HOR['mejoras']}
        F.esqf = {'geoda': 0}  # Esquirla de fuego sale (limpieza.md)
        F.cargas = {d: 1 for d in DEFS}; F.reintento = {}; F.carga_actual = 1
        F.c1 = set()  # Fallas: Defectos con la carga 1 hecha para siempre
        F.Tcomp = 0.0; F.compresiones = 0
        F.logX = 0.0; F.esq = NEG; F.escup = None; F.esq_tot = NEG  # Escarcha eterna
        F.reparto = {}; F.tv = 0.0
        F.def_ctot = {}
        F.w_pila = MOT['reparto_bot']['pila']; F.sin_estratos = F.sin_escarcha = False
        # pulido: temperaturas y Temple
        F.Ta = F.Tmax = F.pico = L3['temperatura']['inicial']; F.modo = 'cal'; F.alto = False
        F.temple = 0.0; F.ciclos = 0; F.Q = F.Qm = 0.0; F.frac_enf = 0.0; F.t_temple = []  # (t, Temple) para el ritmo de Temple
        F.refrig = 0; F.optica = {p: 0 for p in OPT}; F.opt_extra = {p: 0 for p in OPT}; F.lupa = 'pila'
        F.pesos = {}; F.lado = {}; F.usados = {k: set() for k in BIF}
        F.pareja = F.regla5 = None
        F.bon = dict(temple_x=1.0, teq_K=0.0, refrig=0, calor_x=1.0)
        F.log = set(CAPA[1]) - {'sinAmbar'} | set(CAPA[2]); F.b = bonos(F.log)  # logros: los de las capas de abajo ya estan
        F.eventos = []; F.t0 = 0.0  # eventos de dentro de una corrida (Temple), con su hora
    def tiene(F, k): return k in F.fuego
    def precio(F, k): return math.ceil(RF[k]['precio'] / F.b[f'entre.{k}'])  # Brasas de un nodo, con lo que baja su logro
    def logros(F, P, tv=None):
        """los logros de Fuego que se cumplen ahora (logros.ts)"""
        N = L3['logros']['normales']; n0 = len(F.log); cg = F.cargas.values()
        for k, ok in (('chispa', F.nF >= N['chispa']), ('puntoFusion', F.nF >= N['puntoFusion']), ('fragua', F.nF >= N['fragua']), ('rojoVivo', F.Tmax >= N['rojoVivo']),
                      ('rojoBlanco', F.Tmax >= N['rojoBlanco']), ('brasero', F.Btot >= N['brasero']), ('primerVidrio', F.vid_tot > NEG), ('soplador', F.vidrio >= l10(N['soplador'])),
                      ('lava', len(F.fuego) >= N['lava']), ('redArdiente', len(F.fuego) >= N['redArdiente']), ('sinLimites', sum(F.tiene(k) for k in LIBRES) >= N['sinLimites']),
                      ('inviernoEterno', F.tiene('frio')), ('manosLibres', F.tiene('engarces')), ('aFondo', max(cg) >= N['aFondo']), ('todoFalla', sum(cg) >= N['todoFalla']),
                      ('masAlla', P.Ctot > INF + 1e-9), ('e1000', P.Ctot >= N['e1000']), ('relampagoFuego', tv is not None and tv <= 60 * N['relampagoFuego']), ('ignicion', F.Tmax >= N['ignicion'])):
            if ok: F.log.add(k)
        if len(F.log) > n0: F.b = bonos(F.log)
        P.b = F.b
    def hito(F, nombre): return F.nF >= PU['hitos'][nombre]
    def Teq(F):
        """Temperatura de equilibrio (el techo): la formula de antes sin Esquirla de fuego"""
        TP = L3['temperatura']
        return (TP['inicial'] + TP['por_brasa'] * F.Btot ** TP['exp_brasas'] + F.Tcomp
                + HOR['mejoras']['calor_latente']['K'] * F.horno['calor_latente'] + F.bon['teq_K'] + F.b['teq_K'])
    T = Teq  # ref_capa3.py
    def Tef(F):
        """la que rinde (reparto, Horno, Magma, produccion): la actual; enfriando, la Lente de hielo guarda parte del pico"""
        n = F.nopt('lente')
        if F.modo == 'enf' and n: return F.Ta + (1 - PU['optica']['lente']['q'] ** n) * (F.pico - F.Ta)
        return F.Ta
    def dk(F): return (F.Tef() - L3['temperatura']['inicial']) / 1000  # calor actual en miles de K
    def nopt(F, p): return F.optica[p] + F.opt_extra[p]
    def hielo_abierto(F, k): return F.temple >= PU['temple']['umbrales'][BIF.index(k)]
    def lado_ef(F, k):
        if not F.tiene(k): return None
        if F.bot == 'siempre_fuego' or not F.hielo_abierto(k): return 'f'
        if F.hito('bifurcaciones_auto'): return 'f' if F.modo == 'cal' else 'h'  # cambian solas segun el modo
        return F.lado.get(k, 'f')
    def dens(F):
        """la Temperatura maxima suma a la Densidad (x1,5 con Densidad ignea; el Espejo copia ese fuego); Densidad helada: el espesor de la Escarcha"""
        base = (F.Tmax - L3['temperatura']['inicial']) * L3['temperatura']['densidad_por_K']
        lado = F.lado_ef('compactacion'); dx = RF['compactacion']['densidad_x'] - 1
        x = 1 + dx * ((lado == 'f') + F.espejo('compactacion'))
        hielo = PU['bifurcaciones']['compactacion']['densidad_por_logX'] * F.logX if lado == 'h' else 0.0
        return base * x + hielo
    def espejo(F, k):
        """fuerza con que el Espejo copia el fuego del nodo k (el bot lo apunta a Densidad ignea)"""
        n = F.nopt('espejo'); E = PU['optica']['espejo']
        return E['base'] + E['fuerza_paso'] * (n - 1) if n and k == 'compactacion' and F.tiene(k) else 0.0
    def abierto(F, sec):
        return {'pila': F.nF >= 1, 'red': F.nF >= 1, 'estratos': F.tiene('estratos'), 'escarcha': F.tiene('frio'), 'relicario': F.tiene('engarces')}[sec]
    def calor(F, sec):
        if not F.abierto(sec): return 0.0
        x = F.reparto.get(sec, 0.0) * F.dk(); n = F.nopt('lupa'); L = PU['optica']['lupa']
        if n: x *= 1 + L['x'] * math.sqrt(n) if sec == F.lupa else 1 - L['otros']  # cada nivel rinde menos
        return x
    def cargas_hechas(F): return sum(n - 1 for n in F.cargas.values())
    def rec_exp(F, d): return 1 + (DF2['recompensa_exp_carga5'] - 1) * (F.cargas[d] - 1) / 4
    def MB(F):
        c = F.cargas_hechas()
        m = (L3['fundicion']['M_B'] + HOR['mejoras']['crisol']['suma'] * F.horno['crisol']) * DF2['MB_x_por_carga'] ** c
        return m * (1 + RF['cristalografia2']['MB_por_carga'] * c) if F.tiene('cristalografia2') else m
    def flujo_x(F):
        x = (1 + HOR['mejoras']['tiro']['suma'] * F.horno['tiro']) * (1 + MOT['efecto']['estratos'] * F.calor('estratos'))
        if F.horno['tiro']: x *= 1 + PU['tiro']['flujo_por_kK'] * F.dk()  # Conveccion se suma a Tiro
        if F.tiene('capilaridad'): x *= 1 + PU['nodos']['capilaridad']['flujo_por_logQ'] * l10(1 + F.Qm)  # Corriente termica
        if F.lado_ef('presion') == 'h': x *= 1 + PU['bifurcaciones']['presion']['glaciar_x'] * F.frac_enf  # Glaciar
        return x
    def relic_x(F):
        rec = HOR['mejoras']['templado']['suma'] * F.horno['templado'] * (1 + PU['temple']['recocido'] * l10(1 + F.temple))  # Recocido
        x = (1 + rec + PU['temple']['reliquias'] * l10(1 + F.temple)) * (1 + MOT['efecto']['relicario'] * F.calor('relicario'))  # el Temple refuerza las reliquias engarzadas
        return x * F.b['reliquias_x'] * (RF['engarces']['reliquias_x'] if F.tiene('engarces') else 1)  # Relicario de fuego: reliquias x2
    def refrig_x(F):
        n = F.refrig + F.bon['refrig'] + F.b['refrigerante'] + (PU['nodos']['deshielo']['refrigerante_gratis'] if F.tiene('deshielo') else 0)
        return 1 + PU['refrigerante']['suma'] * n
    def tiro_x(F): return 1 + PU['tiro']['calor'] * F.horno['tiro']
    def sumar_temple(F, d, t):
        viejo = F.temple; F.temple += d
        for u in PU['temple']['umbrales']:
            if viejo < u <= F.temple: F.eventos.append((t, f'Temple {u}'))
    def ritmo_temple(F):
        """Temple por segundo de los ciclos de los ultimos 20 min (para Cristal templado contra Cristal fundido)"""
        if len(F.t_temple) < 2: return 0.0
        (t0, a), (t1, b) = F.t_temple[0], F.t_temple[-1]
        return (b - a) / max(1.0, t1 - t0)

def calor_pila(F, A):
    """Calor/s = k * L^2 * M: L = log10 del tamano medio de avalancha (derrumbes por grano, agrandado por la c de la Cascada)"""
    if A.lG == NEG: return 0.0
    L = max(0.0, l10(L1['K_derrumbes_por_grano']) + A.lG) * (1 + max(0.0, A.casc_c()))
    return PU['calor']['k'] * L * L * F.bon['calor_x'] * F.b['calor_x']

def pico_objetivo(F, Teq):
    """el bot calienta hasta ~bot_tmax del equilibrio si eso sube la T maxima; si no, hasta el pico que da mas Temple por segundo"""
    T = PU['temperatura']; T0 = L3['temperatura']['inicial']
    if F.Tmax < T['bot_tmax'] * Teq - 1: return T['bot_tmax']
    rh = max(1e-9, F.Qm * F.tiro_x() / (Teq - T0)); kc = T['enfriar_k'] * F.refrig_x(); v = T['bajo'] * Teq
    mejor = (0.0, T['alto'])
    for i in range(15):
        p = (T['alto'] + i * 0.02) * Teq
        if p >= Teq or v <= T0: break
        tt = math.log((Teq - v) / (Teq - p)) / rh + math.log((p - T0) / (v - T0)) / kc
        mejor = max(mejor, ((p - v) ** PU['temple']['exp'] / tt, p / Teq))
    return mejor[1]

def tick(A, dt, human, t):
    """cada paso de la corrida: Calentar / Enfriar, Temperatura actual y maxima, ciclos de Temple"""
    F = A.P.F; T = PU['temperatura']; T0 = L3['temperatura']['inicial']; Teq = F.Teq(); r5 = F.regla5
    if r5 == 'siempre_frio' and F.tiene('frio'): F.modo = 'enf'
    elif r5 == 'sin_enfriar' or not F.tiene('frio') or F.bot == 'nunca_enfria': F.modo = 'cal'
    elif human or F.hito('termostato'):  # sin Termostato, el bot cambia solo cuando mira
        if F.modo == 'enf': F.modo = 'cal' if F.Ta < T['bajo'] * Teq else 'enf'
        else: F.modo = 'enf' if F.Ta >= pico_objetivo(F, Teq) * Teq - 1 else 'cal'
    if F.modo == 'cal':
        F.Q = 0.0 if r5 == 'sin_calor_pila' else calor_pila(F, A)
        F.Qm += (F.Q - F.Qm) * min(1.0, dt / 60)
        if Teq > F.Ta: F.Ta = Teq - (Teq - F.Ta) * math.exp(-F.Q * F.tiro_x() / (Teq - T0) * dt)
    else: F.Ta = T0 + (F.Ta - T0) * math.exp(-T['enfriar_k'] * F.refrig_x() * dt)
    F.frac_enf += ((F.modo == 'enf') - F.frac_enf) * min(1.0, dt / T['frac_enf_s'])
    F.Tmax = max(F.Tmax, F.Ta); F.pico = max(F.pico, F.Ta)
    if F.Ta >= T['alto'] * Teq: F.alto = True
    elif F.alto and F.Ta < T['bajo'] * Teq:  # ciclo cerrado: Temple += (salto / 1000)^exp * M
        TE = PU['temple']; d = TE['M'] * F.bon['temple_x'] * ((F.pico - F.Ta) / 1000) ** TE['exp']
        if F.tiene('eco2'): d *= 1 + PU['nodos']['eco2']['temple_eco']  # Eco del temple
        F.sumar_temple(d, F.t0 + t); F.alto = False; F.pico = F.Ta; F.ciclos += 1
        F.t_temple.append((F.t0 + t, F.temple))
        while F.t_temple[0][0] < F.t0 + t - 1200: F.t_temple.pop(0)
    if F.tiene('engarces'):  # Relicario de fuego: una reliquia de cada tipo cada cada_s segundos, fusion y engarce solos
        F.rel_acc = getattr(F, 'rel_acc', 0.0) + dt / RF['engarces']['cada_s']; n = int(F.rel_acc)
        if n:
            F.rel_acc -= n
            for k in TIPOS: A.P.relic[k] += n
            A.P.equipped = engarzar(A.P)
    A.m['pilaX'] = 1 + MOT['efecto']['pila'] * F.calor('pila')

class Jugador(S.Player):
    """Las Capas 0 y 1 de una vuelta, con los efectos de fuego."""
    def __init__(s, F):
        super().__init__(); s.F = F; s.tiene = F.log; s.b = F.b; s.last_mut_raw = [0] * 4
        for k in F.fuego:  # un nodo con fuego arranca cada vuelta en nv4 (Memoria eterna incluida), como redConFuego del juego
            if k in s.red: s.red[k] = 4
        s.done = {d for d in DEFS if F.cargas[d] >= 2 or d in F.c1}  # las cargas 2-5 son permanentes; con Fallas, tambien la 1
        if F.tiene('frio'): s.esc_on = True; s.logX = F.logX; s.esq = F.esq; s.escup = F.escup
        s.retry_at = {d: min(c - DFX['reintento_cristales_totales_log10'], L3['fundicion']['requisito_log10']) for d, c in F.def_ctot.items()}
    def v(s, node, key, default=0):
        x = super().v(node, key, default); F = s.F
        if key == 'flujo_x' and x: x *= F.flujo_x()
        elif key == 'w_x' and F.lado_ef('presion') == 'f': x *= 1 + RF['presion']['w_por_kK'] * F.dk()  # Magma: la T actual
        elif key == 'escarcha_g_x' and F.tiene('germen'): x *= 1 + RF['germen']['g_por_kK'] * F.dk()  # Hielo y fuego
        elif key == 'impulso_x' and F.tiene('inercia'): x *= 1 + RF['inercia']['impulso_por_raiz_h'] * math.sqrt(F.tv / 3600)
        return x
    def mods(s, defect):
        m = super().mods(defect); F = s.F; e = F.rec_exp
        if 'vacancia' in s.done: m['hito'] = DFX['vacancia']['recompensa_hito_mult'] ** e('vacancia')
        if 'dislocacion' in s.done: m['ringBase'] = DFX['dislocacion']['recompensa_anillo_mult'] ** e('dislocacion')
        if 'macla' in s.done: m['colorS'] = DFX['macla']['recompensa_color_s_x'] ** e('macla')
        if 'impureza' in s.done: m['cBonus'] += DFX['impureza']['recompensa_cascada_c'] * (e('impureza') - 1)
        if 'frontera' in s.done: m['dAdd'] += DFX['frontera']['recompensa_densidad'] * (e('frontera') - 1)
        m['dAdd'] += F.dens()  # la Temperatura maxima se suma a la Densidad
        if defect != 'vidrio':
            lado = F.lado_ef('eco')
            if lado == 'f': m['eco'] += s.v('eco', 'p') * RF['eco']['res_x'] * F.Btot ** RF['eco']['res_exp']  # Resonancia
            elif lado == 'h':  # Eco frio: las Esquirlas totales
                B = PU['bifurcaciones']['eco']; m['eco'] += s.v('eco', 'p') * B['fr_x'] * max(0.0, F.esq_tot) ** B['fr_exp']
            R = L2['relicario']; rx = F.relic_x(); eng = RF['engarces2']['niveles'] if F.tiene('engarces2') else 0
            for t, n in s.equipped:
                d = rx * (n + 1 + eng) - (n + 1)
                if t == 'cauce': m['cauceX'] += R['cauce_colores_pct_por_nivel'] * d
                if t == 'cascada': m['cBonus'] += R['cascada_c_por_nivel'] * d
                if t == 'mutaciones': m['mutEff'] += R['mutaciones_efecto_por_nivel'] * d
        m['pilaX'] = 1 + MOT['efecto']['pila'] * F.calor('pila')
        return m
    def esc_params(s):
        g, H, m = super().esc_params(); F = s.F
        if 'fatiga' in s.done: g *= DFX['fatiga']['recompensa_escarcha_g_x'] ** (F.rec_exp('fatiga') - 1)
        if 'inclusion' in s.done: H *= DFX['inclusion']['recompensa_escarcha_P_x'] ** (F.rec_exp('inclusion') - 1)
        if F.tiene('frio'):  # Escarcha eterna: no se rompe; pasado el Punto de ruptura (Templanza) crece cada vez mas lento
            if s.logX > H: g *= (H / s.logX) ** EE['softcap_exp']
            H = math.inf
            if F.modo == 'enf': g *= 1 + PU['temperatura']['escarcha_enfriar_x'] * max(0.0, F.Ta - L3['temperatura']['inicial']) / 1000  # recibe el calor
        return g, H, m
    def crys_mult(s, defect):
        x = super().crys_mult(defect)
        if defect == 'vidrio': return x
        if 'vidrio' in s.done: x += DFX['vidrio']['cristales_log10'] * (s.F.rec_exp('vidrio') - 1)
        return x + MOT['efecto']['red'] * s.F.calor('red')
    def slots(s): return super().slots() + (RF['engarces2']['espacios'] if s.F.tiene('engarces2') else 0)

_N308 = {}
def costo(c0, g, s_, L, div=0):
    """S.costo_arena para una cuadratica c0 + g L + s L^2 / 2, con el primer nivel pasado 1e308 guardado (costo_arena lo busca en cada llamada)"""
    e = S.quad(c0, g, s_, L); tope = L1['softcap_desde_log10']
    if e <= tope: return max(0, precio(e) - div)
    k = (c0, g, s_)
    if k not in _N308:
        lo, hi = 0, 1
        while S.quad(c0, g, s_, hi) <= tope: hi *= 2
        while lo < hi:
            mid = (lo + hi) // 2
            if S.quad(c0, g, s_, mid) > tope: hi = mid
            else: lo = mid + 1
        _N308[k] = lo
    return max(0, precio(e + L - _N308[k]) - div)

class Arena(S.Arena):
    """La Arena de la Capa 2 con Lecho infinito, Desborde, Metamorfosis, sector Pila, Prisma, produccion por T actual,
    las cargas de Vacancia y la regla de la pareja en las cargas 4 combinadas."""
    Lkr = 0  # niveles comprados de Cascada (Lk es el efectivo, con softcap)
    def __init__(s, P, defect):
        super().__init__(P, defect); F = P.F
        s.mutRaw = list(P.last_mut_raw) if P.v('sedimentacion', 'conserva_mutaciones') else [0] * 4
        if F.hito('compresiones'):  # hito: Cascada y Mutaciones arrancan en su maximo de la Capa 2, compresiones conservadas
            s.mutRaw = [max(r, s.mut_cap()) for r in s.mutRaw]; s.tier = max(s.tier, len(COMP0))
            s.Lkr = max(s.Lkr, CAS['nivel_max'] + s.m['cascMax']); s.Lk = efectivo(s.Lkr, CAS['nivel_max'] + s.m['cascMax'])
        s.mut = [efectivo(r, s.mut_cap()) for r in s.mutRaw]
    def mut_cap(s): return MUT['nivel_max'] + s.m['mutMax']
    def reset_run(s):
        super().reset_run()
        if not s.Lk: s.Lkr = 0
        if hasattr(s, 'mutRaw'):  # una compresion (no la Arena nueva)
            F = s.P.F; F.compresiones += 1; s.dt_comp = L3['dt_compresion_s']
            if F.tiene('compactacion2'): F.Tcomp += RF['compactacion2']['K_por_compresion']
    def D(s):
        d = super().D(); j = s.tier - len(COMP0); pj = s.P.F.pareja
        if pj == 'frontera': return 1.0
        if pj == 'macla': d *= DFX['macla']['densidad_x']
        if j <= 0 or s.defect == 'frontera': return d
        x = (LIB['lecho_densidad'] - L1['compresion']['densidad_por_nivel']) * j
        return d + (DFX['macla']['densidad_x'] * x if s.defect == 'macla' or pj == 'macla' else x)
    def logV_parts(s):
        p = super().logV_parts(); F = s.P.F; n = F.carga_actual; pj = F.pareja; h = L1['hito_colores']
        def sin_color(i): p['colores'] -= s.Lc[i] * l10(COLS[i]['mult_por_nivel']) + (s.Lc[i] // h['cada']) * l10(s.m['hito'])
        if s.defect == 'vacancia' and n >= 2:  # carga n: los n colores mas caros no multiplican
            for i in range(max(0, 4 - n), 3): sin_color(i)
        if pj == 'vacancia': sin_color(DFX['vacancia']['color_sin_efecto'])  # carga 4: la regla de carga 1 de la pareja
        if pj == 'dislocacion': p['cascada'] *= DFX['dislocacion']['cascada_x']; p['presion'] *= DFX['dislocacion']['presion_x']
        if pj == 'macla': p['mutaciones'] = 0.0
        if pj == 'impureza': p['colores'] *= DFX['impureza']['colores_x']
        if pj == 'inclusion': p['presion'] = 0.0
        if pj == 'vidrio': p['escarcha'] = 0.0
        p['cauce'] = p['colores'] * s.m['cauceX']
        x = s.m['pilaX'] * (1 + PU['optica']['prisma']['x'] * F.nopt('prisma') * (1 + max(0.0, F.dk())))  # Prisma: mas con T actual alta
        p['colores'] *= x; p['cauce'] *= x
        return p
    def lograte(s):
        r = super().lograte(); F = s.P.F
        if r == NEG: return r
        if F.pareja == 'fatiga': r -= s.rt / DFX['fatiga']['decada_s']
        if F.regla5 != 'horno_apagado': r += PU['temperatura']['prod_exp'] * max(0.0, F.dk())  # produccion x 10^(0,5 (T - 300) / 1000)
        return r
    def buy_basic(s, which):
        """Caudal y colores: comprar maximo (como el autocomprador del juego, cantidad 0), no de a 200 como sim_capa2"""
        B = s.P.b; its = [('f', CAU['c0'], CAU['g'], CAU['s'], B['div.caudal'])] if 'f' in which else []
        for i in range(4):
            if i < s.unl_colors and str(i) in which and not (s.defect == 'vacancia' and i == DFX['vacancia']['color_sin_efecto']):
                c = COLS[i]; its.append((i, c['c0'], c['g'], c['s'] * s.m['colorS'], B[f'div.color{i}']))
        if not its or s.E == NEG: return
        nivel = lambda k: s.Lf if k == 'f' else s.Lc[k]
        tope = s.E - l10(len(its)); gasto = NEG
        for k, c0, g, s_, dv in its:
            L = nivel(k); lo, hi = L, L + 1
            if costo(c0, g, s_, L, dv) > tope: continue
            while costo(c0, g, s_, hi, dv) <= tope: hi = 2 * hi
            while lo < hi:
                mid = (lo + hi) // 2
                if costo(c0, g, s_, mid, dv) > tope: hi = mid
                else: lo = mid + 1
            for l in range(max(L, lo - 4), lo): gasto = addlog(gasto, costo(c0, g, s_, l, dv))
            if k == 'f': s.Lf = lo
            else: s.Lc[k] = lo
        if gasto > NEG: s.E = sublog(s.E, gasto)
        for _ in range(50):
            opts = [(k, costo(c0, g, s_, nivel(k), dv)) for k, c0, g, s_, dv in its]
            k, c = min(opts, key=lambda o: o[1])
            if c > s.E: return
            s.E = sublog(s.E, c)
            if k == 'f': s.Lf += 1
            else: s.Lc[k] += 1
    def buy_casc(s):
        if s.tier < CAS['compresiones_para_desbloquear']: return
        cap = CAS['nivel_max'] + s.m['cascMax']; libre = s.P.F.tiene('cascada_plus')  # Desborde
        for _ in range(5000):
            if s.Lkr >= cap and not libre: break
            c = costo(CAS['c0'], CAS['g'], 0, s.Lkr, s.P.b['div.cascada']) + extra(s.Lkr, cap)
            if c > s.E - L2['autocompradores_umbral_log10']: break
            s.E = sublog(s.E, c); s.Lkr += 1
        s.Lk = efectivo(s.Lkr, cap)
    def buy_mut(s):
        if s.defect == 'macla' or s.P.F.pareja == 'macla' or s.tier < MUT['compresiones_para_desbloquear'] or s.maxE_ever < MUT['energia_para_desbloquear_log10']: return
        cap = s.mut_cap(); libre = s.P.F.tiene('mutacion_plus')  # Metamorfosis
        for _ in range(5000):
            best = None
            for j, name in enumerate(MUTS):
                if s.mutRaw[j] >= cap and not libre: continue
                c = costo(MUT[name]['c0'], MUT[name]['g'], 0, s.mutRaw[j], s.P.b['div.mutaciones']) + extra(s.mutRaw[j], cap)
                if c <= s.E - L2['autocompradores_umbral_log10'] and (best is None or c < best[1]): best = (j, c)
            if not best: break
            s.E = sublog(s.E, best[1]); s.mutRaw[best[0]] += 1
        s.mut = [efectivo(r, cap) for r in s.mutRaw]
S.Arena = Arena  # play_arena arma esta Arena
S.TICK = tick
_esq_items = S.esq_items
S.esq_items = lambda P: [x for x in _esq_items(P) if x[0] == 'esc' and not (x[1] == 'brillo' and getattr(P, 'F', None) and P.F.pesos.get('escarcha', 0) > MOT['bot_objetivo_fuente'])]  # sin Pulido de reliquias (limpieza.md); el bot no sube Fulgor si la escarcha ya pesa de mas

# ------------------------------------------------------------------ Horno, Escarcha eterna, Brasas
def llenos(P):
    sep = P.sep()
    return sum(1 for k in range(P.est_open) if k == 0 or P.s[k] >= P.s[k - 1] - sep - 1e-9)
def vidrio_log(F, P):
    if not F.tiene('estratos') or P.est_open < 8: return NEG
    x = l10(HOR['v0']) + l10(F.b['vidrio_x']) + HOR['exp_s8'] * max(0.0, P.s[7]) * (RF['sedimento2']['exp_s8_x'] if F.tiene('sedimento2') else 1)
    x += F.horno['temperatura'] * l10(HOR['mejoras']['temperatura']['x']) + l10(1 + MOT['efecto']['estratos_vidrio'] * F.calor('estratos'))
    if F.lado_ef('abismo') == 'f': x += llenos(P) * l10(RF['abismo']['lleno_x'])  # Abismo ardiente
    if F.tiene('sedimento2'): x += PU['nodos']['sedimento2']['vidrio_log_por_eco'] * P.v('eco', 'p') * max(0.0, P.Ctot)  # Colada (ex Eco del Horno)
    return x + PU['horno']['vidrio_por_kK'] * max(0.0, F.dk())  # con calor alto, el Horno funde mas (calor_temple.md)
def esq_log(F, P):
    """Escarcha eterna: Esquirlas/s = M * (logX / d)^q * Geoda * sector Escarcha * Abismo helado"""
    if P.logX <= 0: return NEG
    x = (l10(EE['M']) + EE['esq_exp'] * l10(P.logX / EE['esq_d']) + F.esqf['geoda'] * l10(ESQ['geoda']['x'])
         + l10(1 + MOT['efecto']['escarcha'] * F.calor('escarcha')))
    if F.lado_ef('abismo') == 'h': x += llenos(P) * l10(PU['bifurcaciones']['abismo']['lleno_x'])
    return x
def V(F, tv):
    """vuelta rapida: 60 / minutos de la vuelta, entre x1 y V_max (antes de la Fusion del Infinito, V_max_sin_fusion)"""
    B = PU['brasas']; tope = B['V_max'] + F.b['v_max'] if F.tiene('ruptura') else B['V_max_sin_fusion']
    return min(tope, max(1.0, 3600 / tv)) if tv else 1.0
def brasas_al_fundir(F, P, tv=None, continuo=False):
    """Brasas = max(3 la 1.a, M_B * (log10 C / 308)^q * raiz(1 + Temple) * V)"""
    FU = L3['fundicion']; q = FU['brasas_exp'] * (RF['ruptura2']['brasas_exp_x'] if F.tiene('ruptura2') else 1)
    x = min(300.0, l10(F.MB()) + q * l10(max(1.0, P.Ctot / FU['brasas_desde_log10'])) + 0.5 * l10(1 + F.temple) + l10(V(F, tv)) + l10(F.b['brasas_x']))
    b = (10 ** x if continuo else math.floor(10 ** x + 1e-9)) + F.b['brasas']
    return max(PU['brasas']['primera_min'], b) if F.nF == 0 else b
def soft_cristales(lc):
    """con Fusion del Infinito, los Cristales de un Infinito pasado el tope cuentan (lc - tope)^p"""
    return INF + (lc - INF) ** L3['fundicion']['cristales_soft_exp'] if lc > INF + 1 else lc

# ------------------------------------------------------------------ bot
def costo_cub(q, L): return precio(q['c0'] + q['paso'] * L + q['cub'] * L ** 3 / 6)  # log10 de Vidrio
def costo_horno(F, k, L): return max(0, costo_cub(HOR['mejoras'][k], L) - F.b['div.horno'])
def costo_esqf(k, L): q = ESQ[k]; return round(q['costo0'] * q['costo_x'] ** L)  # en Brasas
def costo_refrig(L): R = PU['refrigerante']; return precio(R['c0'] + R['paso'] * L)  # log10 de Esquirlas
def costo_optica(p, L):
    """(log10 Vidrio, Brasas, log10 Esquirlas) del nivel L de una pieza"""
    q = PU['optica'][p]
    return costo_cub(q, L), round(q.get('brasas0', 0) * q.get('brasas_x', 1) ** L), precio(q['esq0'] + q['esq_paso'] * L) if 'esq0' in q else NEG
def optica_abierta(F, p):
    return F.tiene('estratos') and (p != 'lupa' or F.temple >= PU['temple']['umbrales'][0]) and (p != 'espejo' or F.tiene('ruptura')) and (p != 'lente' or F.tiene('frio'))  # la Lupa se abre con Temple 5; el Espejo, con la Fusion del Infinito
def siguiente_fuego(F):
    """el bot compra los nodos de fuego en orden de precio (empate: orden de la tabla de la doc)"""
    pend = [k for k in RF if k not in F.fuego]
    return min(pend, key=lambda k: (F.precio(k), list(RF).index(k))) if pend else None
def guarda(F): n = siguiente_fuego(F); return F.precio(n) if n else 0
LECHO_HASTA = 1e7  # log10 de Energia hasta donde se arman umbrales; sim_capa4.py lo sube
def lecho_infinito():
    """compresiones sin tope, con escalado propio"""
    while S.COMP[-1] < LECHO_HASTA: S.COMP.append(COMP0[-1] * LIB['lecho_umbral_x'] ** (len(S.COMP) - len(COMP0) + 1))
def comprar(F, P, marca):
    while True:  # nodos de fuego con Brasas: el nodo tiene que estar en nv4 en esta vuelta
        k = siguiente_fuego(F)
        if k is None or F.precio(k) > F.brasas or P.red[k] < 4: break
        F.brasas -= F.precio(k); F.fuego.add(k); F.logros(P); marca(f'fuego {k}')
        if k == 'sedimentacion': lecho_infinito()
        if k == 'frio': F.logX = P.logX; F.esq = P.esq; F.escup = P.escup  # la Escarcha de esta vuelta queda eterna
    while F.tiene('estratos'):  # Horno y Optica con Vidrio, lo mas barato primero (Espejo y Lente, si alcanza lo otro)
        ops = [(costo_horno(F, k, F.horno[k]), 'h', k, 0, NEG) for k in HOR['mejoras']]
        for p in OPT:
            if optica_abierta(F, p):
                v, b, e = costo_optica(p, F.optica[p])
                if b <= PU['optica']['espejo']['brasas_max_frac'] * F.brasas and e <= P.esq: ops.append((v, 'o', p, b, e))  # el Espejo, con una parte de las Brasas que hay
        c, tipo, k, b, e = min(ops)
        if c > F.vidrio: break
        F.vidrio = sublog(F.vidrio, c)
        if tipo == 'h': F.horno[k] += 1; marca(f'Horno {k} nv{F.horno[k]}')
        else:
            F.optica[k] += 1; F.brasas -= b; P.esq = sublog(P.esq, e) if e > NEG else P.esq
            marca(f'optica {k}', True); marca(f'optica {k} nv{F.optica[k]}')
    comprar_esquirlas(F, P, marca)
def comprar_esquirlas(F, P, marca):
    """Geoda con Brasas (las que sobran guardando el proximo nodo); Refrigerante con Esquirlas (hasta la mitad de lo que hay)"""
    while F.brasas - costo_esqf('geoda', F.esqf['geoda']) >= guarda(F) and P.esc_on:
        F.brasas -= costo_esqf('geoda', F.esqf['geoda']); F.esqf['geoda'] += 1; marca(f"Esquirlas geoda nv{F.esqf['geoda']}")
    while F.tiene('frio') and F.bot != 'nunca_enfria' and costo_refrig(F.refrig) <= P.esq - l10(2):
        P.esq = sublog(P.esq, costo_refrig(F.refrig)); F.refrig += 1; marca(f'Refrigerante nv{F.refrig}')
    if F.tiene('frio'): F.esq = P.esq
def pendiente(F, P):
    k = siguiente_fuego(F)
    return k is not None and F.precio(k) <= F.brasas and P.red[k] < 4
def elegir_defecto(P, F, listo, intentos=0):
    for d in DEFS:  # carga 1 (la de la Capa 2, se rehace en cada vuelta)
        rq = DFX['requisitos'][d]; node, lvl = rq['red']
        if d in P.done: continue
        abierto = P.red[node] >= lvl and P.est_open >= rq.get('estratos_abiertos', 0) and P.Ctot >= rq.get('cristales_totales_log10', NEG)
        if F.tiene('defectos') and (DEFS.index(d) < 4 or abierto):  # Fallas: la carga 1 queda hecha (los 5-8, apenas se abren)
            P.done.add(d); F.c1.add(d); continue
        if not abierto: continue
        prev = DEFS[DEFS.index(d) - 1] if DEFS.index(d) % 4 else None
        if prev and prev not in P.done: continue
        if P.retry_at.get(d, NEG) > P.Ctot: continue
        return d, 1
    if listo and intentos < DF2['bot_cargas_por_vuelta']:  # cargas 2-5: en el tope, antes de fundir; si falla, reintenta con mas Temperatura
        ok = [(F.cargas[d] + 1, i, d) for i, d in enumerate(DEFS) if F.cargas[d] < 5 and F.tiene('defectos' if i < 4 else 'defectos2')
              and d in P.done and F.Tmax >= F.reintento.get((d, F.cargas[d] + 1), 0)]
        if ok: n, _, d = min(ok); return d, n
    return None, 1
def poner_carga(F, d, n):
    """carga n: regla de fuerza n y meta + k (n - 1) (x k_x en las 4 y 5); 4: mas la regla de carga 1 de la pareja; 5: mas una regla de calor"""
    q = DFX[d]; viejo = (dict(q), {k: DFX[k] for k in ABANDONO}); DP = PU['defectos']
    kx = DP['k_x'].get(str(n), 1)
    q['meta_log10'] += DF2['k'][d] * (n - 1) * (kx[d] if isinstance(kx, dict) else kx)  # k_x de las cargas 4 y 5: uno por Defecto
    for k in ('presion_x', 'densidad_x', 'colores_x'):
        if k in q and d != 'vacancia': q[k] = q[k] ** n
    if d == 'fatiga': q['decada_s'] /= n
    for k in ABANDONO: DFX[k] = DF2[k]
    if n == 4: F.pareja = DEFS[(DEFS.index(d) + 4) % 8]
    if n == 5: F.regla5 = DP['calor5'][d]
    return viejo
def sacar_carga(F, d, viejo):
    DFX[d].clear(); DFX[d].update(viejo[0]); DFX.update(viejo[1]); F.pareja = F.regla5 = None
def premio_carga(F, d, n):
    if n == 4: F.opt_extra[PU['defectos']['optica4'][d]] += 1  # cada carga 4 mejora una pieza de la Optica
    if n == 5:  # cada carga 5, una mejora del ciclo termico
        for k, v in PU['defectos']['ciclo5'][d].items():
            F.bon[k] = F.bon[k] * v if k.endswith('_x') else F.bon[k] + v
def reparto_bot(F):
    w = {k: v for k, v in MOT['reparto_bot'].items() if F.abierto(k) and k != 'pila' and not (k == 'estratos' and F.sin_estratos) and not (k == 'escarcha' and F.sin_escarcha)}
    return {'pila': F.w_pila, **{k: (1 - F.w_pila) * v / sum(w.values()) for k, v in w.items()}}
def ajustar_reparto(F, parts):
    w = pesos(parts); obj = MOT['bot_objetivo_fuente']; col = max(w['colores'], w['cauce'])
    otra = max((v, k) for k, v in w.items() if k not in ('colores', 'cauce'))
    if col > obj: F.w_pila *= min(0.85, obj / col)  # cuanto mas se pasa, mas corrige
    elif otra[0] > obj: F.w_pila = min(1.0, F.w_pila / 0.85 + 0.05)
    F.sin_estratos = w['presion'] > obj - PU['bot_margen_fuente']  # cerca del objetivo, sin calor a su sector
    F.sin_escarcha = w['escarcha'] > obj - PU['bot_margen_fuente']
def elegir_lados(F, P, parts):
    """al fundir (gratis), el bot elige el lado de cada bifurcacion abierta comparando lo que da cada uno ahora"""
    B = PU['bifurcaciones']; w = pesos(parts)
    vl = vidrio_log(F, P); el = esq_log(F, P)
    def espera(costo, tengo, ritmo): return costo - max(tengo, ritmo) if ritmo > NEG else math.inf  # log10 de segundos, mas o menos
    cv = min([costo_horno(F, k, F.horno[k]) for k in HOR['mejoras']] + [costo_optica(p, F.optica[p])[0] for p in OPT if optica_abierta(F, p)])
    ce = min(costo_refrig(F.refrig), min((x[2] for x in S.esq_items(P)), default=math.inf))
    valor = {
        'compactacion': ((RF['compactacion']['densidad_x'] - 1) * (F.Tmax - 300) * L3['temperatura']['densidad_por_K'], B['compactacion']['densidad_por_logX'] * F.logX),
        'presion': (RF['presion']['w_por_kK'] * F.dk() * (w.get('presion', 0) <= MOT['bot_objetivo_fuente']), B['presion']['glaciar_x'] * F.frac_enf),  # Magma (x T actual; nada si la Presion ya pasa el objetivo) contra Glaciar (x tiempo enfriando)
        'eco': (RF['eco']['res_x'] * F.Btot ** RF['eco']['res_exp'], B['eco']['fr_x'] * max(0.0, F.esq_tot) ** B['eco']['fr_exp']),
        'cristalografia': (RF['cristalografia']['vidrio_s_por_infinito'], B['cristalografia']['temple_por_infinito'] / max(1e-9, F.ritmo_temple())),
        'abismo': (espera(cv, F.vidrio, vl - l10(1)), espera(ce, F.esq, el)),
    }
    F.valores = valor
    for k in BIF:
        if not F.tiene(k) or not F.hielo_abierto(k) or F.bot == 'siempre_fuego': continue
        f, h = valor[k]; F.lado[k] = 'h' if h > f else 'f'
        if not F.hito('bifurcaciones_auto'): F.usados[k].add(F.lado[k])
def poner_lupa(F, primero):
    """antes del primer Infinito de la vuelta todo el calor va a Pila; despues, la Lupa sobre el sector con mas reparto
    cuya fuente no pasa el objetivo (Pila: colores y cauce; Estratos: Presion; Escarcha: escarcha)"""
    obj = MOT['bot_objetivo_fuente']; w = F.pesos
    pasa = {'pila': max(w.get('colores', 0), w.get('cauce', 0)) > obj, 'estratos': w.get('presion', 0) > obj, 'escarcha': w.get('escarcha', 0) > obj}
    ok = [k for k in F.reparto if not pasa.get(k)] or list(F.reparto)
    F.lupa = 'pila' if primero else max(ok, key=F.reparto.get)
def reliquias(F, P, A):
    if not F.tiene('engarces'):
        for _ in range(P.v('engarces', 'reliquias_por_infinito', 1)): S.pick_relic(P, A)
        return
    for t in TIPOS: P.relic[t] += 1
    P.equipped = engarzar(P)
def engarzar(P):
    """una de cada tipo (la mejor), y con espacios de sobra las mejores que queden (como equiparMejores del juego)"""
    pz = sorted([(t, n) for t in TIPOS for n in P.pieces(t)], key=lambda p: (-p[1], TIPOS.index(p[0])))
    una = [next(p for p in pz if p[0] == t) for t in TIPOS if any(p[0] == t for p in pz)]
    resto = list(pz)
    for p in una: resto.remove(p)
    return (una + resto)[:P.slots()]
def estratos_llenos(P):
    if P.red['estratos'] < 1 or P.est_open >= 8: return
    sep = P.sep(); s8 = L3['escalado']['estratos_llenos_s8']
    for k in range(8): P.s[k] = max(P.s[k], s8 + (7 - k) * sep)
    P.est_open = 8
def escalado(F, base):
    E = L3['escalado']; c = E['softcap_fundiciones']
    x = 1 + E['estratos_por_fundicion'] * (F.nF if F.nF <= c else c + math.sqrt(F.nF - c))
    L2['estratos']['permeabilidad']['suma_gamma'] = base[0] * x

def partida_real(F):
    """la partida real de fin de Capa 2, migrada (Cristales en el tope, Permeabilidad y Presion devueltas a 26)"""
    s = open(PARTIDA).read().strip()
    e = json.loads(base64.b64decode(s + '=' * (-len(s) % 4)))['estado']
    P = Jugador(F); P.C = P.Ctot = INF
    P.red.update(e['red']); P.done = set(e['defectos']['completos'])
    es = e['estratos']; P.est_open = es['abiertos']; P.s = list(es['s'])
    P.perm = [min(x, 26) for x in es['perm']]; P.pres = [min(x, 26) for x in es['pres']]
    sc = e['escarcha']; P.esc_on = sc['abierta']; P.logX = sc['logX']; P.esq = l10(sc['esquirlas']); P.escup = dict(sc['mejoras'])
    pz = {p['id']: (p['tipo'], p['nivel']) for p in e['relicario']['piezas']}
    for t, n in pz.values(): P.relic[t] += 3 ** n
    P.equipped = [pz[i] for i in e['relicario']['equipadas'] if i in pz]
    A = Arena(P, None); A.tier = e['compresiones']; A.Lf = e['caudal']; A.Lc = list(e['colores']); A.Lkr = A.Lk = e['cascada']
    A.mutRaw = [e['mutaciones'][k] for k in MUTS]; A.mut = list(A.mutRaw); A.lG = l10(e['granos'])
    return P, A

# ------------------------------------------------------------------ partida
def simular(check=15.0, tmax=14 * 3600, verbose=False, bot='normal'):
    cargar_pulido()
    M = L2['escarcha']['mejoras']
    base = (L2['estratos']['permeabilidad']['suma_gamma'], L2['estratos']['presion']['suma_w'], {k: M[k]['paso'] for k in M})
    S.COMP[:] = COMP0
    try: return _simular(check, tmax, verbose, base, bot)
    finally:
        L2['estratos']['permeabilidad']['suma_gamma'], L2['estratos']['presion']['suma_w'] = base[:2]
        for k, p in base[2].items(): M[k]['paso'] = p
        S.COMP[:] = COMP0; S.FIN_INF = S.LC_F = None

def _simular(check, tmax, verbose, base, bot):
    F = Fuego(bot); P, A0 = partida_real(F)
    st = dict(eventos={}, sentidas=[], vueltas=[], fuentes=[], btot=[], inicio=(A0.logV_parts(), A0.D()), F=F, bot=bot)
    reloj = [0.0]; stats = dict(rupturas_escarcha=0)
    def marca(nombre, sentida=True, t=None):
        t = reloj[0] if t is None else t
        if nombre not in st['eventos']:
            st['eventos'][nombre] = t
            if verbose: print(f'{hm(t)}  {nombre}  (T {F.Ta:.0f}/{F.Tmax:.0f}/{F.Teq():.0f} K, Temple {F.temple:.1f}, Brasas {F.brasas})')
        if sentida: st['sentidas'].append(t)
    def log(_, msg, __):
        if F.tiene('frio') and msg.startswith('Escarcha'): st['sentidas'].append(reloj[0])
    def volcar():  # eventos de dentro de las corridas (umbrales de Temple)
        for t, nombre in F.eventos: marca(nombre, True, t)
        F.eventos.clear()
    IGN = L3['temperatura']['ignicion']; REQ = L3['fundicion']['requisito_log10']; tv = None
    while reloj[0] < tmax:
        # ---- fundir
        F.logros(P, tv); b = brasas_al_fundir(F, P, tv); F.brasas += b; F.Btot += b; F.nF += 1; F.ult_lc = NEG; F.logros(P)
        marca(f'Fundicion {F.nF}'); st['btot'].append((reloj[0], F.Btot)); st.setdefault('traza', []).append((reloj[0], F.nF, F.Btot, F.vid_tot, F.temple, F.Teq(), F.Tmax))
        for h, n in PU['hitos'].items():
            if n == F.nF: marca(f'hito {h}')
        if F.Tmax >= IGN: marca('Ignicion', False); break
        # ---- vuelta nueva: Capa 1 desde cero hasta el primer Infinito, despues la Capa 2 hasta 1e308 Cristales
        P = Jugador(F); escalado(F, base); F.reparto = {'pila': 1.0}; poner_lupa(F, True)
        if F.hito('cristales_1e50'): P.C = P.Ctot = PU['hitos_cristales_log10'] + F.b['cristales_arranque']
        t0 = reloj[0]; tv = 0.0; listo_t = None; primero = True; intentos = 0; quiere_fundir = False; ultima = None
        while True:
            defect, n = elegir_defecto(P, F, quiere_fundir, intentos)
            intentos += n > 1
            viejo = poner_carga(F, defect, n) if defect else None
            F.carga_actual = n; F.tv = tv; F.t0 = reloj[0]
            x10 = P.Ctot + l10(L2['infinito_auto']['multiplicar_x']); tope = math.inf if F.tiene('ruptura') else REQ
            S.FIN_INF = lambda t, lc, x10=x10, tope=tope: lc >= tope or (t >= L3['bot_infinito_s'] and lc >= x10)
            S.LC_F = soft_cristales if F.tiene('ruptura') else None
            r5 = F.regla5
            try: dur, A, ok = S.play_arena(P, defect, check, tv, stats)
            finally:
                if viejo: sacar_carga(F, defect, viejo)
                F.carga_actual = 1
            tv += dur; reloj[0] += dur; volcar()
            abandono = defect and not ok
            if not abandono: P.ninf += 1
            if not abandono and n == 1 and (ultima is None or not defect or ultima.defect): ultima = A
            P.last_mut = list(A.mut); P.last_mut_raw = list(A.mutRaw); P.last_D = A.D()
            if defect and ok and n > 1:
                F.cargas[defect] = n; bc = DF2['brasas_por_carga'][n]; F.brasas += bc; F.Btot += bc; premio_carga(F, defect, n)
                marca(f'carga {n} {defect}'); marca(f'carga {n}', False); st['btot'].append((reloj[0], F.Btot))
                if all(c == 5 for c in F.cargas.values()): marca('cargas 5 completas', False)
            elif defect and ok: P.done.add(defect); F.def_ctot[defect] = P.Ctot
            elif defect and n > 1: F.reintento[(defect, n)] = F.Tmax * DF2['reintento_T_x']
            elif defect: P.retry_at[defect] = P.Ctot + DFX['reintento_cristales_totales_log10']
            lc = NEG if abandono else S.infinity_reward(P, A, defect, ok)
            if F.tiene('ruptura'): lc = soft_cristales(lc)
            CPS = L3['cristales_por_segundo']
            if lc > NEG:
                ult, F.ult_lc = F.ult_lc, lc
                if F.Tmax >= CPS['temperatura'] and ult > NEG and not defect: lc = addlog(lc, ult + l10(CPS['x'] * dur))
            if lc > NEG:
                P.C = addlog(P.C, lc); P.Ctot = addlog(P.Ctot, lc)
                if not F.tiene('ruptura'): P.C = min(P.C, INF); P.Ctot = min(P.Ctot, INF)
            if not abandono: reliquias(F, P, A)
            P.last_logG = max(10.0, A.lG)
            vl = vidrio_log(F, P)
            if vl > NEG and r5 != 'horno_apagado':
                F.vidrio = addlog(F.vidrio, vl + l10(dur)); F.vid_tot = addlog(F.vid_tot, vl + l10(dur))
                if F.lado_ef('cristalografia') == 'f' and not abandono: F.vidrio = addlog(F.vidrio, vl + l10(RF['cristalografia']['vidrio_s_por_infinito']))
            if F.lado_ef('cristalografia') == 'h' and not abandono: F.sumar_temple(PU['bifurcaciones']['cristalografia']['temple_por_infinito'], reloj[0]); volcar()
            if F.tiene('frio'):
                F.logX = P.logX; g = esq_log(F, P) + l10(dur); P.esq = addlog(P.esq, g); F.esq_tot = addlog(F.esq_tot, g)
            for k, p in base[2].items():
                L2['escarcha']['mejoras'][k]['paso'] = p * (EE['paso_x'] if F.tiene('frio') else 1)
            estratos_llenos(P)
            S.do_shop(P, tv, log, stats)
            if P.s[7] >= L2['estratos']['meta_1_1_estrato8_log10'] and 'impureza' in P.done and not P.esc_on: P.esc_on = True
            if primero: F.reparto = reparto_bot(F); poner_lupa(F, False); primero = False
            F.logros(P); comprar(F, P, marca)
            if F.Tmax >= 3000: marca('3000 K', False)
            if F.Tmax >= IGN: marca('Ignicion', False); break
            # ---- fundir? en el tope, sin nodo de fuego pagable esperando su nv4; antes, las cargas que toquen
            if P.Ctot < REQ: continue
            if listo_t is None: listo_t = tv
            if pendiente(F, P) and tv - listo_t < L3['fundicion']['espera_fuego_max_min'] * 60: continue
            # con Fusion del Infinito, "multiplicar mis Brasas" (con la vuelta rapida): funde cuando la Fundicion suma x a las Brasas totales (o pasado el tope de tiempo)
            if F.tiene('ruptura') and brasas_al_fundir(F, P, tv) < L3['fundicion']['bot_multiplicar_x'] * F.Btot and tv - listo_t < L3['fundicion']['bot_espera_fusion_min'] * 60: continue
            quiere_fundir = True
            if elegir_defecto(P, F, True, intentos)[1] > 1: continue
            break
        dur = reloj[0] - t0
        st['vueltas'].append((F.nF, t0, dur, brasas_al_fundir(F, P, tv), F.Tmax, P.ninf, round(P.Ctot), F.temple, F.Teq()))
        if 'Ignicion' in st['eventos']: break
        A = ultima; A.defect = None; A.m = P.mods(None)
        st['fuentes'].append((reloj[0], F.nF, A.logV_parts(), A.D(), F.dens()))
        ajustar_reparto(F, st['fuentes'][-1][2]); elegir_lados(F, P, st['fuentes'][-1][2]); F.pesos = pesos(st['fuentes'][-1][2])
    st['T'] = reloj[0]
    return st

def completo(check=15.0):
    """el bot principal y los dos de control (con mas tiempo: el que nunca enfria tiene que tardar al menos x mas)"""
    st = simular(check)
    t = st['eventos'].get('Ignicion', st['T']); tm = PU['control']['nunca_enfria_x'] * t + 1800
    st['control'] = {b: simular(check, tmax=tm, bot=b) for b in ('nunca_enfria', 'siempre_fuego')}
    return st

# ------------------------------------------------------------------ salida
def hm(t): m = int(round(t / 60)); return f'{m // 60}:{m % 60:02d}'
def pesos(parts):
    tot = sum(max(0.0, v) for v in parts.values())
    return {k: max(0.0, v) / tot for k, v in parts.items()} if tot > 0 else {}
def chequear(st):
    """(filas de la tabla, peor fuente, hueco maximo, reglas de los bots de control): lo que mira tune_capa3"""
    ev = dict(st['eventos']); tol = L3['tolerancia_h']; filas = []
    vs = st['vueltas'][:-1] if 'Ignicion' in ev else st['vueltas']; i = len(vs)
    while i > 5 and vs[i - 1][2] <= 300: i -= 1
    if i < len(vs): ev['vuelta <= 5 min'] = vs[i][1]
    for nombre, a, b, clave in PU['objetivos']:
        t = ev.get(clave)
        ok = t is not None and (a - tol) * 3600 - 1 <= t <= (b + tol) * 3600 + 1
        filas.append((nombre, a, b, t, ok))
    peor = (0.0, '', 0)
    for _, nf, parts, _, _ in st['fuentes'][1:]:
        for k, w in pesos(parts).items():
            if w > peor[0]: peor = (w, k, nf)
    ts = sorted(st['sentidas']); hueco = max(((b - a, a) for a, b in zip(ts, ts[1:])), default=(0, 0))
    reglas = []
    if 'control' in st:
        t = ev.get('Ignicion'); c = st['control']; x = PU['control']['nunca_enfria_x']
        tn = c['nunca_enfria']['eventos'].get('Ignicion'); tf = c['siempre_fuego']['eventos'].get('Ignicion')
        reglas.append((f'nunca enfria: Ignicion >= x{x} del principal', f"{hm(tn) if tn else '> ' + hm(c['nunca_enfria']['T'])} ({(tn or c['nunca_enfria']['T']) / t:.2f}x)" if t else '--',
                       bool(t) and (tn is None or tn >= x * t)))
        reglas.append(('siempre fuego: Ignicion mas tarde que el principal', f"{hm(tf) if tf else '> ' + hm(c['siempre_fuego']['T'])}" + (f' ({(tf or c["siempre_fuego"]["T"]) / t:.2f}x)' if t else ''),
                       bool(t) and (tf is None or tf > t)))
        F = st['F']
        for k in BIF:
            u = F.usados[k]
            reglas.append((f'bifurcacion {k}: ganan los dos lados', '+'.join(sorted(u)) or 'nunca abierta', u == {'f', 'h'}))
    return filas, peor, hueco, reglas

def reporte(st, vueltas=False):
    filas, peor, hueco, reglas = chequear(st)
    F = st['F']; nf = F.nF
    print(f"Capa 3 (pulido): {hm(st['T'])} h, {nf} Fundiciones, T max {F.Tmax:.0f} K (equilibrio {F.Teq():.0f}), Temple {F.temple:.0f} ({F.ciclos} ciclos), Brasas totales {F.Btot}")
    print(f"  {'Hito':44s} {'Objetivo':>11s} {'Sim':>6s} {'Dif':>6s}")
    for nombre, a, b, t, ok in filas:
        obj = hm(a * 3600) if a == b else f'{hm(a * 3600)}-{hm(b * 3600)}'
        if t is None: print(f'  {nombre:44s} {obj:>11s} {"--":>6s} {"":>6s}  FUERA'); continue
        d = 0 if a * 3600 <= t <= b * 3600 else (t - a * 3600 if t < a * 3600 else t - b * 3600)
        print(f"  {nombre:44s} {obj:>11s} {hm(t):>6s} {('+' if d >= 0 else '-') + hm(abs(d)):>6s}  {'ok' if ok else 'FUERA'}")
    print(f"  en rango: {sum(f[4] for f in filas)}/{len(filas)}")
    print(f"  fuente mas pesada al fundir (desde la 2.a vuelta): {peor[1]} {100 * peor[0]:.1f}% (vuelta {peor[2]})  [max {100 * L3['fuente_max']:.0f}%]  {'ok' if peor[0] <= L3['fuente_max'] else 'FUERA'}")
    for t, nfv, parts, D, dT in st['fuentes'][::max(1, len(st['fuentes']) // 8)]:
        print(f'    {hm(t):>6s} F{nfv:<3d} D={D:.2f} (T +{dT:.2f}) ' + ' '.join(f'{k} {100 * w:.0f}%' for k, w in pesos(parts).items()))
    print(f"  hueco maximo entre compras que se sienten: {hueco[0] / 60:.1f} min (desde {hm(hueco[1])})  [max {L3['hueco_max_min']}]  {'ok' if hueco[0] <= L3['hueco_max_min'] * 60 else 'FUERA'}")
    hs = ', '.join(f"{h} F{n}" + (f" {hm(st['eventos']['hito ' + h])}" if 'hito ' + h in st['eventos'] else '') for h, n in PU['hitos'].items())
    print(f'  hitos de Fundicion: {hs}')
    print(f"  lados al final: {', '.join(f'{k} {F.lado.get(k, chr(45))}' for k in BIF)}; Optica {F.optica} (+{F.opt_extra}); Refrigerante nv{F.refrig}")
    for nombre, val, ok in reglas: print(f"  {nombre:52s} {val:>16s}  {'ok' if ok else 'FUERA'}")
    if vueltas:
        for nfv, t0, dur, b, T, ninf, ct, tp, teq in st['vueltas']:
            print(f'    vuelta {nfv:3d}  {hm(t0):>6s}  {dur / 60:6.1f} min  {ninf:5d} Inf  C 1e{ct}  -> {b} Brasas  Tmax {T:.0f} / eq {teq:.0f} K  Temple {tp:.1f}')

cargar_pulido()  # ref_capa3.py usa Fuego sin simular

if __name__ == '__main__':
    st = completo() if '--rapido' not in sys.argv else simular(verbose='--detalle' in sys.argv)
    reporte(st, vueltas='--vueltas' in sys.argv or '--detalle' in sys.argv)
