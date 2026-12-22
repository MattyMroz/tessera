# Tessera

Tessera is a style system and React component library for the owner's apps (the MangaShift desktop first). Apps build
their interface from Tessera parts and write no styles of their own: an element has no look of its own, it takes it
from shared pillars, so the same button looks right on a page, in a card, in a popup and in a menu.

The system has three layers:

- **pillars** turn theme choices into tokens (`color`, `type`, `motion`, `space`, `size`, `shape`, `depth`, `state`,
  `focus`);
- **recipes** combine the values of the pillars into the look of an element;
- **components** are thin and only lay out their parts, one folder for each element.

A theme is a set of pillar choices; an app's unique style lives only in its theme.

Status: version 3, early work. Private, unpublished, no license yet.

## Requirements

- [Bun](https://bun.sh) 1.5.0 (`packageManager` in `package.json`)
- [prek](https://github.com/j178/prek) for git hooks

## Setup

```sh
bun install
git config --local core.autocrlf false
prek install
```

## Commands

```sh
bun run build        # build every workspace member; run once after cloning
bun run dev          # the package in watch mode and the docs site with the lab (Next.js) in apps/docs
bun run check        # typecheck, build, lint, tests, browser tests
bunx vitest run      # tests without a browser; run after a build, the package tests read packages/tessera/dist
```

Use `bunx vitest run`, never `bun run test`.

## Layout

| Path                | What it holds                                                                                      |
| ------------------- | -------------------------------------------------------------------------------------------------- |
| `packages/tessera/` | the package: source in `src/`, element documents in `docs/`, build in `dist/`, guards in `test/`   |
| `apps/docs/`        | docs site with a page for every element (`/components`) and the lab for the browser tests (`/lab`) |
| `docs/`             | project documents: specification, repo structure, plans, research, decisions, reviews              |

## Package entry points

| Import                                                  | Content                                                                                   |
| ------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| `@mattymroz/tessera/<element>`                          | one element with its parts, for example `@mattymroz/tessera/button`                       |
| `@mattymroz/tessera/tessera.css`                        | the CSS entry; declares the `@layer` order                                                |
| `@mattymroz/tessera/tailwind.css`                       | the spacing tokens as Tailwind utilities (`gap-group`, `p-card`)                          |
| `@mattymroz/tessera/theme/*`                            | theme choices, `ThemeScript` for the first frame, `useTheme`                              |
| `@mattymroz/tessera/eslint`                             | ESLint plugin that stops consumer apps from adding their own look (`configs.recommended`) |
| `@mattymroz/tessera/sliding/*`, `behavior/*`, `parts/*` | the sliding pill, keyboard and press behaviour, shared types                              |

There is no barrel `.` export; import each entry by its path. The package is not published yet: an app links the local
folder with `bun link`.

## Documents

- [docs/specification.md](docs/specification.md): the single source of decisions
- [docs/structure.md](docs/structure.md): repo tree and growth rules
- [docs/plans/masterplan.md](docs/plans/masterplan.md): stages and the current stage
- [docs/plans/library.md](docs/plans/library.md): the current plan, with the list of elements
- [docs/decisions/library.md](docs/decisions/library.md): decisions of the current plan
- [AGENTS.md](AGENTS.md): working rules for agents
