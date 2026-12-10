---
name: app-release
description: Prepare, verify, distribute, and publish an app or package release using its established release automation. Use when Hsi asks an agent to release, ship a new version, submit app updates, or review release notes. Not for ordinary PRs, initial distribution channel creation, or an unrequested live release.
---

# App release

The owner wants to review customer-facing change notes only when needed. Own version selection, preparation, checks, packaging, retries, and delivery; do not hand routine commands back to the owner.

1. Read the repository's current release instructions and latest upstream revision. Prefer `release/README.md`, `docs/releases.md`, and repository-specific release skills. They control destination-specific requirements, notes and version rules. Verify that automation has actually merged, any opt-in switch is enabled, and credentials are configured; an open PR is not active automation. If optional new automation is not enabled or configured, use the existing supported release path. Do not force the owner to adopt the new path or change repository permissions just to release.
2. Establish each destination's last delivered source/version, outstanding draft or internal candidate, and review state. Reuse an existing matching candidate; never silently bump past conflicts, move tags, overwrite public assets, or replace unrelated store submissions.
3. Prepare a release PR or existing review packet with a version and concise customer-facing notes from actual changes since the relevant baseline. Preserve existing locale/style conventions and omit internal maintenance. Draft text and resolve missing translations yourself. Ask for approval only for material new/changed public notes, an explicit project requirement, or a genuine owner-only decision. A patch whose project policy leaves notes unchanged does not require a separate copy review.
4. Run the repository's verified candidate workflow. Follow checks, build, signing, and notarization/store-processing logs. Resolve failures within scope. Test the exact downloadable/internal candidate with available tools; if physical-device testing needs the owner, identify that specific step. Keep the source SHA, version, build/code, run ID/attempt and artifact hashes. Resume failed distribution/processing using the original artifacts, not a new build.
5. When publication is authorized and project gates have passed, invoke the publication workflow for that exact successful candidate from the required branch. Approve environment gates only if already authorized and permitted; otherwise request the specific required approval. Confirm delivery to each configured destination, including Homebrew, npm or store submission as applicable. Store review can remain pending; do not claim the app is public until confirmed.

OnTrack-style mobile workflows prepare notes on main, create a signed internal TestFlight/Play candidate, then submit the same build from a successful run. Desktop and package workflows with `scripts/release-control.py` (or `Scripts/release-control.py`) use `prepare`, merge the version/notes PR, then `start`, followed by the repository's `release-publish.yml` with the candidate run and attempt. Use each repository's docs for exact commands.

Web apps with verified Git-triggered production deployment do not need a synthetic version/tag or manual release approval. Verify their CI/deployment and production smoke checks instead. Source-only prototypes without an existing distribution target require a target decision before setting up publication.

If account setup is incomplete, run the repository's doctor or check secret/variable names, not secret contents. Provision securely when access is already available; do not request credentials in chat or expose them in logs. Store/legal first-time setup, missing private signing material, or unsupported listing APIs may require an owner action. Do not invent a distribution target or bypass authentication, review, or store restrictions.

Report: version, notes decision, tested candidate link/identity, delivery status for every target, and only remaining owner actions. A task to improve release tooling does not authorize a real release.
