---
title: The Nexis ecosystem
description: Nexis is the hub for Atlas, Pulse, Epoch, Vellum, Axon and the public web properties.
---

**Nexis is the hub.** What began as a family of separate desktop apps has been
consolidated around one Tauri application, one theme system, and shared state.
The pieces that need independent runtimes or independent publishing remain
separate.

## Current shape

| Project or surface | Current role |
| --- | --- |
| [Nexis](/basics/what-is-nexis/) | The AI-native terminal and developer environment. |
| [Atlas](/ecosystem/nexis-dev-dashboard/) | Built-in repository intelligence, opened in a dedicated Nexis companion window. |
| [Pulse](/ecosystem/nexis-benchmark/) | Built-in local-model comparison, opened in a dedicated Nexis companion window. |
| [Epoch](/ecosystem/epoch/) | Datasets, SQL and run history, opened as a Nexis window since 1.33. |
| [Synapse](/ml-suite/) | A Nexis workbench, opened in its own window and driven by a local engine. |
| [nexis-ml](/ml-suite/nexis-ml/) | Legacy Python/PyTorch training engine. |
| [Axon](/ml-suite/axon/) | The training engine behind Synapse and Pulse. |
| [Nexis Design](/design-system/) | The design system every family app is built on: tokens, themes, components, chrome and templates. |
| [nexisdev.org](https://nexisdev.org) | The marketing site. |
| [This wiki](https://github.com/rwetz/nexis-wiki) | User documentation at `wiki.nexisdev.org`. |
| [nexis-showcase-video](https://github.com/rwetz/nexis-showcase-video) | HyperFrames source for the looping product tour on nexisdev.org, built from real app screenshots. |

The former `nexis-atlas`, `nexis-benchmark`, `nexis-imagine`, and
`nexis-dev-dashboard` repositories are archived historical sources. Their Git
histories were grafted into Nexis so blame and file history still reach the
original work.

## How the pieces fit

- **Atlas** runs one native libgit2 scan and feeds both a dense repository list
  and an isometric code map. Opening a repo routes back into the main Nexis
  workspace or a terminal tab instead of launching another application.
- **Pulse** compares model/backend cells with live streaming results. It
  uses CPU-only ONNX Runtime in-process, a located `llama-bench` for GGUF, the
  same managed Axon engine as Synapse, or an explicitly labelled simulator.
- **Synapse** and **Pulse** share engine discovery so they cannot silently
  measure different Axon binaries.
- **Vellum** (SVG), **Portal** (web), **Quill** (documents), System Monitor, Command History, and the other
  workbenches ship in the main binary and are exposed through feature packs.

## Shared principles

- **Local-first.** Code, models, and project data remain on the machine unless
  you deliberately use a cloud provider or sharing feature.
- **Zero telemetry.** Nexis does not collect usage analytics.
- **Open source.** The repositories are Apache-2.0 licensed.
- **Useful over tiny.** Tauri and Rust remain the foundation, but a fixed binary
  size is no longer allowed to exclude a worthwhile native capability.

## Where to go next

- [The Nexis family](/ecosystem/family/)
- [Nexis Design](/design-system/)
- [Workbench & feature packs](/features/workbench-packs/)
- [Atlas](/ecosystem/nexis-dev-dashboard/)
- [Pulse](/ecosystem/nexis-benchmark/)
- [Epoch](/ecosystem/epoch/)
- [ML Suite](/ml-suite/)
