---
name: before-after-review
description: Build review boards for UI changes or user flows. Use for before/after decisions, userflow-review, screen inventories and interactive desktop/mobile previews.
---

Group distinct states by surface. Reuse evidence, fill gaps, disclose missing states and keep stable IDs. Cover relevant loading, empty, error, success, disabled, expanded, dialog, keyboard, viewport and language variants. Keep artifacts outside the skill. Use `python3 <skill-dir>/scripts/build_board.py manifest.json --output <file>` with the bundled viewer. Leave product edits and verification to the caller.

**Compare paired evidence (`changes`)** — Follow [board](references/board.md). Match states across revisions. Split independently reversible edits even within one screenshot. Preserve `original.html`. Rebuild against it with copied decisions. Match pasted JSON to board and fingerprints. Preserve the record and notes. Return choices by ID, flagging pending or stale votes. Revised items need fresh decisions.

Serve each comparison directory on 127.0.0.1 over HTTP. Verify, open and link the full URL. Keep it running while pending and reuse it across rounds.

**Review one preview per state (`groups`)** — Follow [catalog](references/manifest.md). Build and inspect an offline board. Settlement tracks inspection only, never approval. Open and link the file. Do not publish.
