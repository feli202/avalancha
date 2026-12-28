"""Simulador de referencia de la Capa 1 de Avalancha.

Implementa EXACTAMENTE las formulas de SPEC.md (seccion 4) con las constantes de config_capa1.json,
y un bot que juega como un jugador atento. Sirve para verificar el balance:

    python3 sim_capa1.py            -> tabla de tiempos por estilo de jugador
    python3 sim_capa1.py --timeline -> linea de tiempo detallada (jugador que revisa cada 15 s)
    python3 sim_capa1.py --arranque [min] -> cada compra y desbloqueo de los primeros min (20) y los huecos sin nada nuevo

Todo numero grande vive en log10 (un double no alcanza para 1e308 con margen).
"""
import json, math, os, sys
from recompensas import bonos

CFG = json.load(open(os.path.join(os.path.dirname(__file__), 'config_capa1.json'), encoding='utf-8'))
def setp(d, path, v):
    ks = path.split('.')
    for k in ks[:-1]: d = d[int(k)] if isinstance(d, list) else d[k]
    d[int(ks[-1]) if isinstance(d, list) else ks[-1]] = v
if '--over' in sys.argv:  # pruebas de calibracion sin tocar config_capa1.json: --over '{"caudal.mult_por_nivel": 3}'
    for k, v in json.loads(sys.argv[sys.argv.index('--over') + 1]).items(): setp(CFG, k, v)
INF = CFG['infinito_log10']
SOFT = CFG['softcap_desde_log10']  # mejoras de la Arena: cada nivel por encima de 1e308 x10 el precio del siguiente

def l10(x): return math.log10(x) if x > 0 else -math.inf
def addlog(a, b):
    if a < b: a, b = b, a
    return a if b == -math.inf or b < a - 30 else a + math.log10(1 + 10 ** (b - a))
def sublog(a, b): return a + math.log10(1 - 10 ** (b - a)) if b < a - 1e-12 else -math.inf
def precio(x): return math.floor(x + 0.5 + 1e-9)                   # todo precio es 1eN con N entero (al mas cercano)
def soft(f, L):
    """precio con softcap: exp_normal(L) + max(0, L - L308), L308 = primer nivel cuyo exp_normal pasa de 1e308"""
    e = f(L)
    if e <= SOFT: return precio(e)
    L1 = L
    lo = 0
    while lo < L1:  # biseccion: primer nivel cuyo exponente normal pasa de 1e308 (f es creciente)
        mid = (lo + L1) // 2
        if f(mid) > SOFT: L1 = mid
        else: lo = mid + 1
    return precio(e + L - L1)
def quad(c0, g, s, L): return soft(lambda n: c0 + g * n + s * n * n / 2, L)  # log10 del costo del nivel L -> L+1

class State:
    def __init__(s):
        # permanente en la Capa 1
        s.tier = 0; s.mut = {k: 0 for k in ('caudal', 'colores', 'expansion', 'cascada')}
        s.max_ever = -math.inf; s.unlocked_colors = 1
        s.tiene = set(); s.b = bonos(())  # logros conseguidos y lo que dan
        s.reset_run(); s.G = float(CFG['granos_iniciales'])  # solo la primera corrida
    def reset_run(s):
        s.E = -math.inf; s.G = 0.0; s.Lf = 0; s.Lc = [0, 0, 0, 0]; s.Lk = 0; s.run_t = 0.0

    # ---------- formulas (SPEC 4) ----------
    def D(s): return 1 + CFG['compresion']['densidad_por_nivel'] * s.tier + s.b['densidad']
    def flow(s):
        c = CFG['caudal']; return c['granos_base'] * c['mult_por_nivel'] ** s.Lf * CFG['mutaciones']['caudal']['por_nivel'] ** s.mut['caudal'] * s.b['caudal_x']
    def rings(s):
        g0 = CFG['anillos']['granos_primer_anillo']
        return int(math.floor(math.log2(s.G / g0))) + 1 if s.G >= g0 else 0
    def casc_c(s):
        k = CFG['cascada']; return s.Lk * k['c_por_nivel'] + (CFG['mutaciones']['cascada']['por_nivel'] * s.mut['cascada'] + s.b['cascada_c'] if s.Lk > 0 else 0)
    def logV(s):
        t = 0.0; h = CFG['hito_colores']
        for i, col in enumerate(CFG['colores']):
            t += s.Lc[i] * l10(col['mult_por_nivel']) + (s.Lc[i] // h['cada']) * l10(h['mult'])
        t += (s.rings() + s.b['anillos']) * l10(CFG['anillos']['mult_por_anillo'] + s.b['anillo_mult'] + CFG['mutaciones']['expansion']['por_nivel'] * s.mut['expansion'])
        if s.G > 1:
            k = CFG['cascada']; t += max(0.0, s.casc_c() * (k['exp_G'] * l10(s.G) - k['exp_penal']))
        return t + s.mut['colores'] * l10(CFG['mutaciones']['colores']['por_nivel'])
    def lograte(s):
        if s.G <= 0: return -math.inf
        return l10(s.flow()) + l10(CFG['K_derrumbes_por_grano'] * s.G) + s.D() * s.logV() + l10(s.b['produccion_x'])

    # ---------- tienda ----------
    def shop(s):
        o = [('caudal', quad(**{k: CFG['caudal'][k] for k in ('c0', 'g', 's')}, L=s.Lf) - s.b['div.caudal'])]
        for i, col in enumerate(CFG['colores'][:s.unlocked_colors]):
            o.append((f'color{i}', quad(col['c0'], col['g'], col['s'], s.Lc[i]) - s.b[f'div.color{i}']))
        k = CFG['cascada']
        if s.tier >= k['compresiones_para_desbloquear'] and s.Lk < k['nivel_max']:
            o.append(('cascada', soft(lambda n: k['c0'] + k['g'] * n, s.Lk) - s.b['div.cascada']))
        m = CFG['mutaciones']
        if s.tier >= m['compresiones_para_desbloquear'] and s.max_ever >= m['energia_para_desbloquear_log10']:
            for name in s.mut:
                if s.mut[name] < m['nivel_max'] + s.b['mutacion_max']: o.append((f'mut_{name}', soft(lambda n: m[name]['c0'] + m[name]['g'] * n, s.mut[name]) - s.b['div.mutaciones']))
        return [(it, max(0, c)) for it, c in o]  # un divisor nunca baja de 1
    def apply(s, it):
        if it == 'caudal': s.Lf += 1
        elif it == 'cascada': s.Lk += 1
        elif it.startswith('color'): s.Lc[int(it[5])] += 1
        else: s.mut[it[4:]] += 1
    def next_threshold(s):
        u = CFG['compresion']['umbrales_log10']
        return u[s.tier] - (s.b['div.umbrales'] if s.tier + 1 >= CFG['umbrales_desde'] else 0) if s.tier < len(u) else math.inf
    def logros(s, comps_t):
        """los logros que se cumplen ahora (logros.ts). Los de avalancha dependen de la pila visual: Avalancha de 1.000 se da por
        conseguida en la Compresion 1; Alud y el de 1e6 no cambian la economia activa. Sin Ambar es a proposito: el bot no lo hace."""
        L = CFG['logros']; h = CFG['hito_colores']['cada']; r = s.rings(); n0 = len(s.tiene)
        for k, ok in (('granos', s.G >= L['granos_pila']), ('colores', min(s.Lc) > 0), ('hito', max(s.Lc) >= h), ('anillo', r >= L['anillo']),
                      ('llena', s.G >= PILA_LLENA), ('compresion', s.tier > 0), ('avalancha', s.tier > 0), ('anilloMedio', r >= L['anillo_medio']),
                      ('mandala', min(s.Lc) >= h), ('cascada', s.Lk >= CFG['cascada']['nivel_max']), ('diez', s.tier >= L['compresiones']),
                      ('relampago', any(b - a < L['corrida_rapida_min'] * 60 for a, b in zip(comps_t, comps_t[1:]))),
                      ('mutacion', max(s.mut.values()) > 0), ('densidad', s.D() >= L['densidad']), ('anilloGrande', r >= L['anillo_grande']),
                      ('mutaciones', min(s.mut.values()) >= CFG['mutaciones']['nivel_max']), ('densidadAlta', s.D() >= L['densidad_alta'])):
            if ok and k not in s.tiene: s.tiene.add(k)
        nuevos = len(s.tiene) - n0
        if nuevos: s.b = bonos(s.tiene)
        return nuevos

PILA_LLENA = 463296  # capacidad de src/assets/pilas.json: la pila de pantalla toca el borde
AUTO = {'caudal': 'caudal', 'color0': 'ambar', 'color1': 'coral', 'color2': 'jade', 'color3': 'violeta'}

def play(check_every=15.0, use_auto=True, tmax=30 * 3600, timeline=False, cada_compra=False):
    """Bot: cada `check_every` segundos compra lo de mejor retorno (lo que haria un jugador atento);
    los autocompradores compran cada segundo lo suyo. Comprime apenas alcanza el umbral si esta mirando
    (o siempre, con compresion automatica)."""
    st = State(); t = 0.0; next_check = 0.0; ev = []; comps_t = []
    def log(msg):
        if timeline: ev.append((t, msg))
    seen = set()
    while t < tmax:
        dt = 0.2 if st.run_t < 300 else 1.0
        r = st.lograte()
        if r > -math.inf: st.E = addlog(st.E, r + l10(dt))
        st.G = max(st.G, st.b['granos_arranque']) + st.flow() * dt; t += dt; st.run_t += dt
        st.max_ever = max(st.max_ever, st.E)
        while st.unlocked_colors < 4 and st.max_ever >= CFG['colores'][st.unlocked_colors]['desbloqueo_log10']:
            st.unlocked_colors += 1; log(f'desbloquea color {CFG["colores"][st.unlocked_colors - 1]["id"]}')
        if st.E >= INF:
            log('INFINITO'); return t, comps_t, ev
        if cada_compra:  # --arranque: logros y avisos que se ven (solo registro, no cambian nada)
            lg = CFG['logros']
            for clave, ok in ((f'anillo {st.rings()}', st.rings() in (1, lg['anillo'], lg['anillo_medio'])),
                              ('logro: los cuatro colores', min(st.Lc) >= 1), ('logro: primer hito x4', max(st.Lc) >= CFG['hito_colores']['cada']),
                              ('logro: hasta el borde (pila llena)', st.G >= PILA_LLENA),
                              ('aparece la barra de Compresion', st.max_ever >= CFG['revelado']['compresion_log10']),
                              *((f'aparece: {k}', t >= m * 60) for k, m in CFG['revelado']['minutos'].items())):
                if ok and clave not in seen: seen.add(clave); log(clave)
        antes = set(st.tiene) if timeline else None
        if st.logros(comps_t) and timeline:
            for k in sorted(st.tiene - antes): log(f'logro {k}')
        human = t >= next_check
        if human: next_check = t + check_every
        auto = {it for it, key in AUTO.items() if use_auto and st.tier >= (1 if it == 'caudal' and st.b['auto_caudal'] else CFG['autocompradores'][key])}
        while True:
            best = None; r0 = st.lograte()
            for it, cost in st.shop():
                if cost > st.E or not (human or it in auto): continue
                trial = State.__new__(State); trial.__dict__ = {**st.__dict__, 'Lc': st.Lc[:], 'mut': dict(st.mut)}
                trial.apply(it); dl = trial.lograte() - r0
                if it == 'caudal': dl *= 2      # mas caudal tambien hace crecer la pila: vale ~doble
                if dl <= 1e-12: continue
                pay = 10 ** (cost - r0) / (10 ** dl - 1)
                if best is None or pay < best[0]: best = (pay, it, cost)
            if not best: break
            st.E = sublog(st.E, best[2]); st.apply(best[1])
            if best[1] not in seen: seen.add(best[1]); log(f'primera compra: {best[1]}')
            elif cada_compra: log(f'compra {best[1]}')
        auto_comp = use_auto and st.tier >= CFG['autocompradores']['compresion_auto']
        if st.E >= st.next_threshold() and (human or auto_comp):
            st.tier += 1; comps_t.append(t)
            log(f'Compresion #{st.tier} (1e{CFG["compresion"]["umbrales_log10"][st.tier - 1]}) -> Densidad {st.D():.2f}, corrida de {st.run_t / 60:.1f} min')
            st.reset_run()
    return math.inf, comps_t, ev

if __name__ == '__main__':
    if '--arranque' in sys.argv:
        i = sys.argv.index('--arranque'); hasta = float(sys.argv[i + 1]) * 60 if len(sys.argv) > i + 1 and sys.argv[i + 1][0].isdigit() else 1200
        T, ct, ev = play(15, timeline=True, cada_compra=True, tmax=hasta)
        nuevo = [0.0]
        for t, e in ev:
            print(f'{int(t // 60):3d}:{int(t % 60):02d}  {e}')
            if not e.startswith('compra '): nuevo.append(t)  # algo nuevo: desbloqueo, primera compra o Compresion
        huecos = [b - a for a, b in zip(nuevo, nuevo[1:] + [hasta])]
        print(f'hueco mas largo sin nada nuevo: {max(huecos) / 60:.1f} min · primera Compresion: {ct[0] / 60:.1f} min' if ct else f'hueco mas largo: {max(huecos) / 60:.1f} min · sin Compresion')
    elif '--timeline' in sys.argv:
        T, _, ev = play(15, timeline=True)
        for t, e in ev: print(f'{t / 60:7.1f} min  {e}')
    else:
        for ce in (5, 15, 60, 300):
            T, ct, _ = play(ce)
            runs = [round((b - a) / 60, 1) for a, b in zip([0] + ct, ct + [T])]
            print(f'revisa cada {ce:3d} s: Infinito a los {T / 60:5.0f} min | {len(ct)} compresiones | corridas {runs}')
