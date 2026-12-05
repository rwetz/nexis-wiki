---
title: AI pipeline
description: What happens during one agent turn, message pruning, compaction, tool registry, approval gates, and subagents.
sidebar:
  order: 3
---

The Nexis AI panel is an agent, not a chat box: it reads files, edits them, runs
commands, searches the codebase, and delegates to subagents. Nearly all of that logic
lives in the **frontend**, built on the [Vercel AI SDK](https://sdk.vercel.ai). Rust
participates in only two roles: HTTP proxy and tool executor.

That split is intentional. Prompt assembly, tool orchestration, and compaction are
product logic that changes weekly; PTY handling and keychain access are not.

For the user-facing feature list, see [AI panel](/features/ai-panel/).

## One turn, end to end

The order of this pipeline is not arbitrary:

```mermaid
flowchart TD
  A["1. Pick the provider and model<br/><small>buildConfiguredLanguageModel</small>"] --> B
  B["2. Convert the chat to model messages<br/><small>convertToModelMessages</small>"] --> C
  C["3. Drop old reasoning and empty turns<br/><small>pruneMessages</small>"] --> D
  D["4. Shrink history to fit the context window<br/><small>compactModelMessagesDetailed</small>"] --> E
  E["5. Add the system prompt<br/><small>buildStableSystem, plan mode</small>"] --> F
  F["6. Mark what the provider may cache<br/><small>applyCacheBreakpoints</small>"] --> G
  G["7. Stream the reply, tools available<br/><small>streamText, capped at MAX_AGENT_STEPS</small>"]:::accent --> H{"Did the model<br/>call a tool?"}
  H -->|yes| I["Approval gate<br/>(asks you, per tool policy)"] --> J["Run it, feed the<br/>result back"] --> G
  H -->|no| K["Show the answer"]
  classDef accent stroke-width:2px
```

**Pruning must precede compaction.** Reasoning blocks from prior turns are stripped
before the history is measured or trimmed. Some providers reject messages containing
them outright, and every other provider silently counts them against the context
budget, so leaving them in makes compaction discard real conversation to make room
for text the model won't use.

**Cache breakpoints go on last**, after the system prompt is assembled, so the stable
prefix is actually stable across turns and providers can serve it from cache.

## Providers

Nexis resolves both cloud providers (OpenAI, Anthropic, Google, Groq, xAI, Cerebras,
DeepSeek, Mistral, OpenRouter, Hugging Face, any OpenAI-compatible endpoint) and
local runtimes (LM Studio, Ollama, vLLM, MLX, SGLang, xLLM). Local endpoints need no
key. See [AI providers](/configuration/ai-providers/) for setup.

All provider HTTP is proxied through Rust, never browser `fetch`. This dodges CORS
entirely, keeps API keys out of webview network state, and puts every outbound
request behind the SSRF and DNS-rebinding checks described in the
[security model](/architecture/security/#outbound-http).

## Tools

The tool registry composes seven families: **fs, edit, search, shell, subagent,
terminal, todo**: all sharing a context object that owns path resolution.
Centralizing path resolution is what lets a single place enforce that the agent can't
wander outside the workspace.

### Custom tools

Workspace-specific tools are scaffolded with `pnpm tool:new <name>` (add
`--auto` only for read-only tools). Each contribution passes through admission
in `buildPluginTools`; a bad one is **logged and skipped**, never thrown, so it
can't disarm the other tools or break a turn.

```mermaid
flowchart TD
  C["ToolContribution<br/>name · description · inputSchema · execute"] --> S{"shadows a built-in?<br/>(read_file, bash_run …)"}
  S -->|yes| X["logged + skipped"]
  S -->|no| N{"lowercase snake_case,<br/>3–48 chars?"}
  N -->|no| X
  N -->|yes| D{"description present?"}
  D -->|no| X
  D -->|yes| U{"name already registered?"}
  U -->|yes| X
  U -->|no| A["admitted"]
  A --> P{"approval: auto?"}
  P -->|no, default| CARD["confirmation card per call"]
  P -->|yes| RUN["runs without asking"]
  CARD --> RUN
  RUN --> R["result, or a thrown error<br/>returned as an error result"]
```

## Tool approval

Every tool call passes an approval gate before it executes. Policies are per-tool,
edited in **Settings → Agents**:

| Policy | Behavior |
|---|---|
| `prompt` | Ask the user every time. **Default.** |
| `auto` | Execute without asking. |
| `deny` | Refuse. |
| `auto-safe` | Shell only: auto-approve if the command passes a strict read-only check. |

`auto-safe` is deliberately paranoid. A command is admitted only if it clears *all*
of: a curated binary allowlist (plus read-only git subcommands), no shell
metacharacters anywhere, and every path argument verified readable, including values
inside `--flag=value` forms and the path half of git's `rev:path` syntax. Anything the
parser can't fully understand is rejected rather than assumed benign.

The design rule throughout is **fail closed**: `auto-safe` configured on any other
tool, or against a non-string command, degrades to `prompt` rather than to `auto`.

## Subagents

Subagents are typed, get read-only filesystem and search tools only, run
non-streaming, and are capped at 12 steps. They receive **a single prompt string with
no message history**, which is why the pruning step above doesn't apply to them.

## Supporting pieces

- **Keyring**: API keys live in the OS keychain; changes broadcast to other windows.
- **Redaction**: secrets are stripped from content that could be surfaced or persisted.
- **Natural-language command bar**: the terminal's AI command bar is **insert-only**.
  Suggestions containing newlines or control characters are rejected, because the
  result is written into the PTY input line where a stray carriage return would
  execute it without the user pressing Enter.

## Further reading

Full detail lives in
[`docs/architecture/ai-subsystem.md`](https://github.com/rwetz/Nexis/blob/main/docs/architecture/ai-subsystem.md).
