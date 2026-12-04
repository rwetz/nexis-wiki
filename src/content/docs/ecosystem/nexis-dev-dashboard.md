---
title: Atlas
description: The Nexis companion window for machine-wide repository status and an isometric code map.
---

**Atlas is built into Nexis.** It combines the former Dev Dashboard's repository
status view with Imagine's isometric code map, backed by one native libgit2 scan
and one shared selection. The title-bar launcher opens or focuses a dedicated
companion window.

The historical `nexis-atlas`, `nexis-imagine`, and `nexis-dev-dashboard`
repositories are archived; their histories were retained in Nexis.

## Two views, one scan

- **List:** branch, ahead/behind, staged/unstaged/untracked/conflicted counts,
  stashes, last commit, recency, and a changed-file inspector.
- **Map:** repositories become plots and source files become buildings. Height
  represents lines of code; color distinguishes languages and responds to the
  active Nexis theme.
- **Project intelligence:** one number (lines), files and size, then branch,
  average file, last commit and working tree.

## Repo health

Since 1.33 every repo in the scan also reports what a status pass cannot see:

| Signal | What counts |
| --- | --- |
| Stale branches | *Merged* into the default branch, *upstream gone*, or *inactive* for `stale_branch_days` |
| Worktrees | Linked worktrees per repo |
| Pull requests | Open PRs on github.com through your own `gh` login, split into Dependabot and everyone else |

The list gains a **Health** column and a **Needs attention** filter; the map
plants a warning flag on each plot with something to tidy. Nothing is fetched,
and Atlas never reads or stores a token.

| `atlas.toml` key | Default |
| --- | --- |
| `stale_branch_days` | `30` |
| `github_prs` | `true` |

Selecting a repository in either view selects it in the other. Atlas can open
the repository as the main workspace, open a terminal tab there, or open its
config in the Nexis editor.

## Scope and configuration

Atlas scans the **host machine**, even when the active Nexis workspace is in
WSL. The window states this explicitly so host results cannot be mistaken for a
distro inventory.

Configuration lives at `~/.config/nexis/atlas.toml` (under `%APPDATA%\nexis` on
Windows). On first open, Nexis adopts compatible configuration from the former
standalone Atlas/Imagine/Dev Dashboard locations.

## Keyboard use

Navigation and view shortcuts are scoped to the Atlas surface. In particular,
`v` moves the selected repository between List and Map context, while refresh
and selection keys no longer bind to the entire application window.
