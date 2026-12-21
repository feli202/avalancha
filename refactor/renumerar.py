"""Pasa la numeración del código de Capa 0/1/2 a Capa 1/2/3 (y 3 -> 4, la que viene): textos, identificadores y nombres de archivo.
Todo en una sola pasada simultánea (nunca se aplica dos veces). Excluye lo publicado/histórico. Uso: python refactor/renumerar.py [--probar]"""
import os, re, subprocess, sys
PROBAR = '--probar' in sys.argv
# contenido: dónde se aplica
INCLUIR = ('src/', 'tests/', 'balance/', 'docs/', 'scripts/', '.claude/skills/', 'public/', 'index.html', 'package.json', 'vite.config.ts', 'CLAUDE.md', 'README.md', 'COLABORAR.md', 'refactor/baseline/', 'refactor/comprobar.sh')
EXCLUIR = ('docs/historial/', 'docs/ARQUITECTURA.md', 'archivo/', 'release/', 'marketing/', 'capturas/', 'graphify-out/', 'node_modules/', 'dist/', 'privado/')
EXT = ('.ts', '.svelte', '.css', '.mjs', '.html', '.json', '.md', '.py', '.sh', '.txt', '.webmanifest', '.svg')
NUM = re.compile(r'(?<!SPEC_)(Capa|capa|CAPA)([ _]?)([0-3])(?![0-9])')
def inc(t): return NUM.sub(lambda m: f'{m.group(1)}{m.group(2)}{int(m.group(3)) + 1}', t)
def bare(t, ruta):
    # nombres sin número que eran de la Arena
    t = re.sub(r'(?<![\w.-])config\.json', 'config_capa1.json', t)
    t = re.sub(r'(?<![\w])sim\.py', 'sim_capa1.py', t); t = re.sub(r'(?<![\w])tune\.py', 'tune_capa1.py', t)
    if ruta.startswith('balance/') and ruta.endswith('.py'):
        t = re.sub(r'\bL([0-2])\b', lambda m: f'L{int(m.group(1)) + 1}', t)  # niveles de config en los simuladores
        t = re.sub(r'\bS([12])\b', lambda m: f'S{int(m.group(1)) + 1}', t)
        t = re.sub(r'(?<![\w])import sim as', 'import sim_capa1 as', t)
    return t
def cfg(t):  # CFG, CFG1, CFG2 -> CFG1, CFG2, CFG3 ; config1.ts ya no existe
    t = re.sub(r'\bConfig([12]?)\b', lambda m: f'Config{int(m.group(1) or 0) + 1}', t)
    return re.sub(r'\bCFG([12]?)\b', lambda m: f'CFG{int(m.group(1) or 0) + 1}', t)
ESPECIAL = {'balance/config.json': 'balance/config_capa1.json', 'balance/sim.py': 'balance/sim_capa1.py', 'balance/tune.py': 'balance/tune_capa1.py'}
files = subprocess.run(['git', 'ls-files'], capture_output=True, text=True, encoding='utf8').stdout.split('\n')
files = [f for f in files if f and os.path.isfile(f)]
dentro = lambda f: f.startswith(INCLUIR) and not f.startswith(EXCLUIR) and f.endswith(EXT)
cambios = {}
for f in files:
    if not dentro(f): continue
    try: t = open(f, encoding='utf8').read()
    except Exception: continue
    n = bare(inc(t), f)
    if f.endswith(('.ts', '.svelte', '.md', '.mjs')) or f.startswith('tests/'): n = cfg(n)
    if n != t: cambios[f] = n
# PROGRESO.md y .claude/settings: solo rutas, no la prosa histórica
RUTA = re.compile(r'((?:docs|tests/fixtures|balance|scripts|tests)/[\w/.-]*capa[0-3][\w/.-]*|\b(?:sim|config|balance|tune|ref)_capa[0-3]\b[\w.-]*)')
for f in ('PROGRESO.md',):
    t = open(f, encoding='utf8').read()
    n = RUTA.sub(lambda m: inc(m.group(0)), t)
    if n != t: cambios[f] = n
renombres = {}
for f in files:
    if f.startswith(EXCLUIR) or not f.startswith(INCLUIR + ('docs/',)): continue
    n = ESPECIAL.get(f, inc(f))
    if n != f: renombres[f] = n
print(len(cambios), 'archivos con texto cambiado;', len(renombres), 'renombres')
if PROBAR: sys.exit()
for f, t in cambios.items(): open(f, 'w', encoding='utf8', newline='').write(t)
tmp = {}
for i, (o, n) in enumerate(renombres.items()):  # dos fases: sin choques (sim_capa1 -> sim_capa2 y sim -> sim_capa1)
    t = f'refactor/_tmp{i}'; subprocess.run(['git', 'mv', o, t], check=True); tmp[t] = n
for t, n in tmp.items():
    os.makedirs(os.path.dirname(n) or '.', exist_ok=True); subprocess.run(['git', 'mv', t, n], check=True)
