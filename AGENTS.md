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

- Next.js 16 (App Router, `output: 'export'`), React 19, TypeScript. npm, Node 22 (as in `deploy.yml`).
- No Tailwind: the styles are the taste kit (`public/assets/`, tasteskill 2.5.1) plus `public/site.css`.
- `basePath` is `/landing-booklibre` only under GitHub Actions; every asset URL goes through `asset()` in
  `lib/site.ts`, since static export does not prefix plain `<link>`, `<script>` or `<img>` URLs.

## Commands

- `npm run dev`: local dev server.
- `npm run build`: the static export in `out/` (what CI builds and deploys).

## Design (taste skill)

The page was redesigned with the `design-taste-frontend` skill (tasteskill 2.5.1). Kind: software.

- **Map:** `app/layout.tsx` (head: kit CSS, the brand `:root` block, the entrance and moment guards),
  `app/page.tsx` (the screens in order), one component per section in `components/`, page CSS in
  `public/site.css`, kit files in `public/assets/` (unchanged copies: never edit them, the gate fails
  `kit-edited`).
- **Deal:** hero `centred`, nav `nav-centre`, close `close-word`, footer `footer-statement`, rhythm `space`
  (`#datos` takes `ground-surface` for its moment), buttons `tonal`, lit ground `sky`, effect `silk-folds` in
  the hero window, card ground `fluted-glass`, moment `iris-opens` in `#datos`, type `mona` (Mona Sans +
  Geist Mono).
- **Brand:** the app's logo (Material Symbols `auto_stories`, inline SVG in `components/Logo.tsx`), its name
  and its colours (`#181210` ground, `#251e1c` surface, `#ede0dc` ink, `#ba880f` gold) through
  `start.mjs brand`.
- **Screens:** hero (the catalogue screenshot), `#libro` (the book page screenshot), `#funciones` (2x2, two
  screens: filters, Mis préstamos and profile screenshots, plus the REST/GraphQL hub diagram), `#datos` (lanes
  diagram, the `iris-opens` moment), `#faq` (questions), `#stack` (12 real tool icons, the last section),
  `footer.closing` (close and footer in one slab). Phone: `#funciones`, `#faq` and `#stack` take two screens
  each.
- **Only the real app:** every picture of the app is a real screenshot; no HTML mocks of its UI (kit
  fragments) and no claim the app's code does not back. The screenshots in `public/` are crops of
  `docs/images/` in [LorenGrz/BookLibre](https://github.com/LorenGrz/BookLibre) (the app has no live
  deploy): `screenshot-catalogo.png` (`1_catalogo.png`), `screenshot-filtros.png` (`1_catalogo.png`, the
  filters), `screenshot-detalle.png` (`4_detalle_libro.png`), `screenshot-perfil.png` (`2_perfil.png`),
  `screenshot-prestamos.png` (`3_prestamos.png`). Diagram labels name only the app's real stack.
- **Kit scripts** load after hydration (`components/KitScripts.tsx`), so React never meets DOM it did not
  render.
- **Icons** in `public/assets/icons/` come from `icons.mjs fetch ... --colour --out public/assets/icons`.

### Rerun the gate

From the repo root, with Node 22 and Chrome (the skill at `<skill>`):

```bash
npm run build
node <skill>/scripts/gate.mjs --start out/index.html --root out --kind software --category "plataforma de préstamo de libros" --primary "Ver el código"   # once per build; add --new for a new one
node <skill>/scripts/gate.mjs out/index.html
```

Rebuild before every run. Waivers live in `.taste-skill/waivers.json`; `.taste-skill/` and `shots/` are
not committed.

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
