# Colaborar en Avalancha

```bash
git clone <url-del-repo> && cd Avalancha
git checkout master && npm install
npm run dev        # juego + debug en http://localhost:5173
npm test           # tests unitarios + balance Capa 0
npm run typecheck && npx svelte-check
```

Más tests y simuladores: ver `CLAUDE.md` (sección Comandos). Usá `python`, no `python3`.

## Reglas
- `git pull` antes de empezar.
- Cada uno trabaja en su propia rama (`nombre/tarea`).
- `main` solo recibe cambios por Pull Request que revisa Felipe. (`main` es la build publicada: el código vive en `master`, abrí los PR contra la rama que Felipe indique.)
- Las claves van en variables de entorno, nunca en archivos.
- Claude Code lee `CLAUDE.md`, `.claude/` y `docs/` al clonar: no hace falta configurar nada más.
