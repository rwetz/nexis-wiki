---
title: Epoch
description: Nexis Epoch, the data and experiments window, built into Nexis since 1.33.
---

**Epoch is a Nexis window.** Since 1.33 the title-bar Epoch launcher opens
Epoch's own interface inside Nexis, so there is nothing separate to install.
It is the same code as the standalone app, pinned to one commit of
[rwetz/nexis-epoch](https://github.com/rwetz/nexis-epoch), so the two can only
differ by a pin bump.

## What it holds

| Area | What it does |
| --- | --- |
| Studio | Five workspaces with layouts you can reset |
| Datasets | A DuckDB explorer and SQL editor |
| TOML studio | Edit `train.toml` and friends with validation |
| Runs | Metrics, logs and confusion matrices for every Synapse run |
| Weights | Safetensors and ONNX files read from their headers |

The window shares recent projects, the run index, layouts and settings with the
standalone app.

## Getting there

- The **Epoch** button in the title bar, with the Machine Learning pack on.
- **Open this workspace in Epoch** from the command palette.
- **Open in Epoch** or **Inspect run in Epoch** in [Synapse](/ml-suite/).

## Links between windows

Epoch and Nexis reach each other through `nexis://` links over a loopback
channel, not an OS URL-scheme registration. A running Nexis listens on
`127.0.0.1` and writes its port and a random token to
`<local data>/nexis/links/nexis.json`. Nothing outside your machine can send a
link, and a refused link carries the [error code](/troubleshooting/error-codes/)
`NX-LINK001`.
