# AGENTS.md

Single source of truth for humans and AI agents (Codex, Cursor, Claude, others) working on **landing-booklibre**. If this file and the code disagree, the code wins - fix this file.

## Documentation map (read this instead of the code)

1. `AGENTS.md` (this file) - map, how we work, workflow contract.
2. `.agents/CONTEXT.md` - current stack/architecture snapshot and repo facts.
3. `docs/plans/HANDOFF.md` - current state and how to resume, read first if work is mid-flight.
4. `docs/decisions/` - ADRs: why a non-trivial trade-off was decided the way it was.

## Purpose

Sitio estático de portfolio para [BookLibre](https://github.com/LorenGrz/BookLibre) — una plataforma colaborativa de préstamo de libros.

## Stack

- Next.js 16 (App Router, `output: 'export'`), React 19, TypeScript, Tailwind CSS 3. npm, Node 22 (as in
  `deploy.yml`). `basePath` is `/landing-booklibre` only under GitHub Actions; files under `public/` are prefixed
  by hand with `BASE` from `lib/base.ts`.

## Commands

- `npm run dev`: local dev server.
- `npm run build`: the static export in `out/` (what CI builds and deploys).

## Design (2026-12-22)

Rehecha a pedido de Loren con el molde de `landing-anotadortruco`, bien sencilla (reemplaza el rediseño taste
del 2026-12-15, que "no tenía sentido"):

- `app/page.tsx`: header, hero (captura del catálogo), "Un préstamo en 3 pasos" (la ficha), "Lo que trae
  BookLibre" (4 tarjetas + los filtros), "Capturas de BookLibre" (préstamos y perfil), cierre y footer. Cada
  sección mide una pantalla (`.section` con `--h`/`--hm` en `app/globals.css`).
- Paleta y tipo de la app: el tema oscuro de BookLibre en `tailwind.config.ts` y `globals.css` (fondo
  `#181210`, superficie `#251e1c`, dorado `#ba880f`/`#f7bd48`), Inter por `next/font`.
- `components/Shot.tsx`: una captura real de la app en un marco de ventana. Todas las imágenes de la app son
  capturas reales en `public/screenshot-*.png` (la app no tiene deploy en vivo).
- Solo la capa de movimiento del kit taste (`public/assets/motion/`, copia sin tocar), cargada por
  `components/KitMotion.tsx` después de la hidratación. Sin diagramas, stack ni efectos.
- Cada texto sale del código de [LorenGrz/BookLibre](https://github.com/LorenGrz/BookLibre).

## Workflow contract

These rules describe this repo's CURRENT reality, detected by `project-init`'s `adopt.sh` on 2026-10-10 - not an aspiration. If a row says "nothing (convention only)", that rule is not mechanically enforced today.

| Rule | Documented | Enforced by |
|---|---|---|
| Single branch flow - `master` is both base and release branch | this section | nothing (convention only) |
| Branch names observed: fix/ (1) | this section | nothing (convention only) |
| Direct commits to `master` observed (1 of last 4 commits, no PR/merge-commit flow for most of them) | this section | nothing (convention only) |
| ~66% of the last 3 commit subjects on `master` are Conventional Commits | this section | nothing (convention only) |
| CI: Deploy to GitHub Pages (deploy.yml): push,workflow_dispatch | this section | nothing requires it to pass before merge |
| Repo allows: squash=true, merge-commit=true, rebase=true; delete-branch-on-merge=false | this section | GitHub repo settings (`gh repo view`) |

Changing any rule above: update this table and every enforcement point in the same change, and record it in `docs/decisions/`.

### Recommended (not enforced yet)
- Branch protection on `master` (required status checks, no force-push).


## Documentation rules

- Any decision with a real trade-off (architecture, a hard-to-reverse library/service choice, data model, security trade-off) gets a new ADR under the ADR directory above.
- When work pauses mid-flight, update `docs/plans/HANDOFF.md` before stopping, not after.
- A change that alters architecture, env vars, commands, or deploy updates `AGENTS.md` and `.agents/CONTEXT.md` in the same change.
- Changing any "Workflow contract" rule updates every enforcement point in the same change, per that section above.
