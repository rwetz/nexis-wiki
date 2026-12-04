---
title: Axon
description: Axon, the single-binary Rust engine behind Synapse and Pulse.
---

**Axon** is the ML engine Nexis uses. It was called `nexis-ml-rs` until 1.33.
It is one binary (`axon`, repository [rwetz/axon](https://github.com/rwetz/axon))
with no Python or PyTorch toolchain, fetched and managed by Nexis like a
language server. Nexis 1.34 pins **Axon 0.9.0**.

## Detection

Nexis looks for the managed Axon first, then `axon` on `PATH`, then the legacy
`nexis-ml` names. A binary only counts when `--version` prints exactly
`axon <version>` (or the legacy `nexis-ml <version>`), so an unrelated `axon`
on `PATH` is ignored. When the engine in use is older than the pinned version,
Synapse shows an **Update Axon** notice.

## Backends

Training runs on [`burn`](https://github.com/tracel-ai/burn). Pick the backend
with `[train] device` in `train.toml`:

| Value | Backend |
| --- | --- |
| `auto` | Chosen for you |
| `cpu` | burn's `ndarray` backend |
| `gpu` | burn's **wgpu** backend (Vulkan, DX12, Metal), no vendor toolchain |

## Models

The model is declared in **`train.toml`**:

- A CSV `[data] path` trains a variable-depth **MLP**. Since 0.9 it can predict
  a **number** as well as a category (`[data] task`), treats **text columns** as
  categories, accepts **blank cells**, and weights imbalanced classes
  (`[train] class_weights`).
- A folder of class sub-folders trains a **CNN** over its images.

Number models report *Average error*, *Prediction error* and *Fit (R²)*, with a
predicted-vs-actual plot in place of the confusion matrix.

**ONNX export** writes the weights of the run you are viewing, plus `model.json`
describing the inputs, without retraining.

## Commands

```sh
axon --version               # axon 0.9.0
axon env                     # one-line JSON capability report
axon new tabular my-run      # scaffold a project (tabular | image)
axon train my-run            # train; writes .nexis-ml/runs/<id>/
axon export --onnx my-run    # write my-run/model.onnx from the current run
axon serve --run <id> my-run # one JSON request per stdin line
```

## The Python engine

[`nexis-ml`](/ml-suite/nexis-ml/) is legacy. It still reads and writes the same
run store, and it is the only engine with the tiny GPT text template, `blank`
projects and the HTML report.
