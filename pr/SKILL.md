---
name: pr
description: Review changes and publish one or more draft PRs. Use when asked to publish changes, create or update PRs, or merge finished work.
---

## Preflight

- Run bundled `bash scripts/pr-preflight` from the target worktree before review; publication runs its own preflight.
- For a default or spent branch, carry only intended commits onto a fresh branch from the reported base.
- Publish only to the current branch's writable remote. Do not switch to a parent/upstream repository or create/sync a fork unless explicitly asked.

## Scope

- Before committing or publishing, list the distinct outcomes the user requested, including follow-ups. Apply the independent rollback test to each feature, fix, refactor, and configuration change. If you can revert one outcome while keeping the others working, give it a separate PR. Keep tests, documentation, and wiring with the outcome they support.
- Combine outcomes only when the user explicitly asks for one PR or separating them would leave a broken or unusable intermediate state even with ordered PRs. “Merge our work” authorizes merging the resulting PRs. It does not specify a single PR.
- Shared files, a common theme, the same conversation, an existing commit, and a shared deployment target do not justify combining outcomes. For example, model lookup, a change to the default model, and message mirroring each get their own PR.
- State the grouping and reasons before publication. Proceed without asking the user to pick routine boundaries. Recheck scope if new work arrives before merge.
- Preserve all intended work. Branch independent PRs from the preflight base. Stack dependent PRs only when needed and state their order and dependencies. Run preflight, review, checks, and publication for each PR.

## Review

- Using the preflight base and head, review the prospective commits and complete `base...head` diff for scope and actionable issues.
- Fix and report findings within the authorized scope and commit the fixes. Ask when resolution requires a material scope decision; report unresolved blockers without publishing.
- Run repository checks with CI-equivalent options when available; reuse passing results for the same revision when applicable. Expected visual changes need scoped assertions, not blanket bypasses.
- For UI changes, follow [UI evidence](references/ui-evidence.md).
- If the reviewed revisions change, repeat the affected review, checks, and UI captures before publication.

## Package

- Use the repo PR template exactly when present.
- When repo conventions are unclear, consult recently merged PRs or history for vocabulary, scope, and level of detail.
- Title: `<type>(<scope>): <plain-language outcome>`. Explain the complete change's value to an unfamiliar reviewer without relying on the description. Use familiar repository terms and the narrowest Conventional Commits type; omit unhelpful scope and reserve `style` for formatting only.
- Add issue-closing syntax when the change resolves an issue.
- Omit generic command output.
- Without a template, use `## Purpose`, `## Solution`, and `## Verification` for substantive changes: explain the need, approach, relevant trade-offs, and evidence. A short paragraph is enough for trivial changes.

## Publish / Update

- Read the current draft description and preserve relevant content when updating. Publish with `bash scripts/pr-publish REVIEWED_BASE REVIEWED_HEAD TITLE < /tmp/pr-body.md`.
- Wait for required checks on the published head. Fix failures caused by the change, commit, and return to Review.
- Publish drafts by default. Mark ready or merge only when explicitly requested; reviewer requests, auto-merge, and review submissions require separate authorization.
- Return every PR URL, its verification status, any dependencies, and unresolved blockers.
