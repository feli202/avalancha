#!/bin/bash
# Turno para lo pesado (navegador, vitest, build, svelte-check): uno a la vez en toda la máquina. Uso: bash turno.sh <comando...>
L=/d/cache/claude-tmp/claude/s/777146592836/scratchpad/turno.lock
for i in $(seq 1 540); do mkdir "$L" 2>/dev/null && break
  # un turno de más de 6 min quedó colgado
  [ -n "$(find "$L" -maxdepth 0 -mmin +6 2>/dev/null)" ] && rmdir "$L" 2>/dev/null
  sleep 1; [ $i = 540 ] && { echo "SIN TURNO: volvé a intentar"; exit 75; }; done
trap 'rmdir "$L" 2>/dev/null' EXIT
timeout 330 "$@"
