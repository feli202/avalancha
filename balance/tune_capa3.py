"""Ajuste de la Capa 3: aplica cambios a las configs en memoria (no toca los archivos) y corre sim_capa3 (~10 s; con --control ~40 s).

    python tune_capa3.py '{"temperatura.por_brasa": 800, "red_fuego.estratos.precio": 2}'          (--vueltas: una linea por vuelta)
    python tune_capa3.py prueba.json '{"pulido.temple.M": 2}' --control                            (archivos .json primero, en orden)

Claves con puntos: config_capa3.json; con 'L2.' config_capa2.json; con 'L1.' config_capa1.json.
--control: ademas los bots de control (nunca enfria, siempre fuego) y las reglas de docs/capa3/pulido/ritmo.md.
"""
import json, sys, sim_capa3 as C
def setp(path, v):
    d = C.L3
    if path.startswith('L2.'): d, path = C.L2, path[3:]
    elif path.startswith('L1.'): d, path = C.L1, path[3:]
    ks = path.split('.')
    for k in ks[:-1]: d = d[int(k)] if isinstance(d, list) else d[k]
    if isinstance(d, list): d[int(ks[-1])] = v
    else: d[ks[-1]] = v
def run(over, show=True, vueltas=False, check=15.0, control=False):
    for k, v in over.items(): setp(k, v)
    st = C.completo(check) if control else C.simular(check=check)
    if show: C.reporte(st, vueltas)
    return st
if __name__ == '__main__':
    over = {}
    for a in sys.argv[1:]:
        if a.endswith('.json'): over.update(json.load(open(a, encoding='utf-8')))
        elif not a.startswith('--'): over.update(json.loads(a))
    run(over, vueltas='--vueltas' in sys.argv, control='--control' in sys.argv)
