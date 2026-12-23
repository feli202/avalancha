#!/bin/bash
# Contra la línea de base (refactor/baseline/). Uso: bash refactor/comprobar.sh [rapido|completo]
# rapido: typecheck + tests + partidas + build + sim capa 1.  completo: suma sims de las capas 1 y 2 y los tests de balance lentos.
cd "$(dirname "$0")/.." || exit 1
M=${1:-rapido}; fallo=0
paso() { echo "== $1"; shift; "$@" > /tmp/cmp.log 2>&1 && echo ok || { echo FALLA; tail -15 /tmp/cmp.log; fallo=1; }; }
dif() { python "$2" ${3:+$3} > /tmp/sim.out 2>&1; diff -q --strip-trailing-cr /tmp/sim.out "refactor/baseline/$1" > /dev/null && echo "== $1 igual" || { echo "== $1 DISTINTO"; diff --strip-trailing-cr /tmp/sim.out "refactor/baseline/$1" | head -10; fallo=1; }; }
paso typecheck npm run typecheck
paso svelte-check npx svelte-check --threshold error
paso tests npm test
paso partidas npx vitest run tests/linea_base.test.ts
paso build npm run build
dif sim_capa1.txt balance/sim_capa1.py
if [ "$M" = completo ]; then dif sim_capa2.txt balance/sim_capa2.py; dif sim_capa3.txt balance/sim_capa3.py; paso balance-capa2 npm run test:capa2; echo "== balance-capa3 (baseline: 2 fallos conocidos de ritmo, ver refactor/baseline/test_capa3.txt)"; npm run test:capa3 2>&1 | grep -E "^ FAIL|Tests " | sort -u > /tmp/c2.out; grep -E "^ FAIL|Tests " refactor/baseline/test_capa3.txt | sort -u | diff - /tmp/c2.out && echo igual || fallo=1; fi
[ $fallo = 0 ] && echo "TODO IGUAL A LA LÍNEA DE BASE" || echo "HAY DIFERENCIAS"
exit $fallo
