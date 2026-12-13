---
name: pr
description: Publish, update, or merge pull requests.
---

- Publish drafts by default. Mark ready or merge only when requested.
- Split independently reversible outcomes into separate PRs. Keep supporting tests, documentation and wiring together. Stack dependent changes when necessary.
- Before pushing, verify write access to the current branch's remote. Stop if access is missing. Never create a fork or change publication targets without permission.
- Use Conventional Commit titles. Reserve style for formatting.
- Follow repository templates. Otherwise use Purpose, Solution, and Verification for substantive changes.
- For UI changes, follow [UI evidence](references/ui-evidence.md).
- Check the current branch's PR history, including closed and merged PRs. If already used for a completed PR or on the default branch, move only the intended changes to a fresh branch from the latest base.
- Review the complete base-to-head diff for regressions before publishing. Fix and test in-scope issues, run relevant checks, then verify the published base, head, draft status and description.
