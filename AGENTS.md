# Nexis Wiki

Documentation for the Nexis ecosystem at wiki.nexisdev.org. Astro Starlight, modeled on the CachyOS wiki stack, with Lunaria for translation tracking.

Workspace rules live in `Dev/AGENTS.md`.

## Design family

Nexis (Frosted Glass).

## Commands

| Task | Command |
|---|---|
| Dev | `npm run dev` |
| Build | `npm run build` |
| Translation status | `npm run lunaria:build` |

Node version is pinned in `.nvmrc`.

## Layout

| Path | What lives there |
|---|---|
| `src/` | Content and components |
| `docs/` | Contributor notes |
| `astro.config.mjs` | Sidebar and site config |
| `lunaria.config.json` | i18n tracking |
| `dist/`, `.astro/` | Build output; do not edit |

## Do not touch

- Docs describe shipped behavior on Nexis `main`. Verify against `nexis-suite/Nexis/` before documenting a feature.
- Keep English as the source of truth; Lunaria flags translations as stale from it.
