"""Mueve archivos con git mv y reescribe los imports relativos de todo el código (src, tests, config, html).
Uso: python refactor/mover.py moves.json   (moves.json: {"src/core/red.ts": "src/capas/capa2/red.ts", ...})
Un destino que termina en / es una carpeta (se mueve con el mismo nombre)."""
import json, os, re, subprocess, sys
RAIZ = os.getcwd().replace('\\', '/')
ESCANEAR = ['src', 'tests', 'vite.config.ts', 'index.html', 'scripts']
EXT = ('.ts', '.svelte', '.css', '.mjs', '.html')
SPEC = re.compile(r"""(\bfrom\s*|\bimport\s*\(?\s*|\bimport\s+|\burl\(\s*|new URL\(\s*|src=|@import\s+)(['"])(\.{1,2}/[^'"\n]*?)\2""")
CANDS = ['', '.ts', '.svelte', '.svelte.ts', '.js', '/index.ts', '/index.js']

def listar():
    out = []
    for r in ESCANEAR:
        if os.path.isfile(r): out.append(r); continue
        for d, _, fs in os.walk(r):
            if 'node_modules' in d or '__pycache__' in d or 'baseline' in d: continue
            for f in fs:
                if f.endswith(EXT): out.append(os.path.join(d, f).replace('\\', '/'))
    return out

def resolver(origen, spec):
    base, _, q = spec.partition('?')
    p = os.path.normpath(os.path.join(os.path.dirname(origen), base)).replace('\\', '/')
    for c in CANDS:
        if os.path.isfile(p + c): return p + c, c, q
    return None, None, q

def main():
    mv = json.load(open(sys.argv[1], encoding='utf8'))
    todos = subprocess.run(['git', 'ls-files'], capture_output=True, text=True, encoding='utf8').stdout.split('\n')
    mapa = {}
    for o, n in mv.items():
        if n.endswith('/'):
            if os.path.isdir(o):
                for f in todos:
                    if f.startswith(o.rstrip('/') + '/'): mapa[f] = n + f[len(o.rstrip('/')) + 1:]
            else: mapa[o] = n + os.path.basename(o)
        else: mapa[o] = n
    cambios = {}; sin = []
    for f in listar():
        txt = open(f, encoding='utf8').read(); nf = mapa.get(f, f)
        def rep(m):
            pre, q, spec = m.group(1), m.group(2), m.group(3)
            t, c, qs = resolver(f, spec)
            if t is None: sin.append((f, spec)); return m.group(0)
            nt = mapa.get(t, t)
            if nt == t and nf == f: return m.group(0)
            if c.startswith('/index'): nt_ref = os.path.dirname(nt)
            else: nt_ref = nt[:-len(c)] if c and nt.endswith(c) else nt
            rel = os.path.relpath(nt_ref, os.path.dirname(nf)).replace('\\', '/')
            if not rel.startswith('.'): rel = './' + rel
            return f"{pre}{q}{rel}{('?' + qs) if qs else ''}{q}"
        nuevo = SPEC.sub(rep, txt)
        if nuevo != txt: cambios[f] = nuevo
    for f, t in cambios.items(): open(f, 'w', encoding='utf8', newline='').write(t)
    for o, n in mapa.items():
        os.makedirs(os.path.dirname(n), exist_ok=True)
        subprocess.run(['git', 'mv', o, n], check=True)
    print(f'{len(mapa)} archivos movidos, {len(cambios)} reescritos, {len(sin)} imports sin resolver')
    for f, s in sin[:30]: print('  sin resolver:', f, s)
main()
