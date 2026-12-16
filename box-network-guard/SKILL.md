---
name: box-network-guard
description: >-
  Use before any work involving the host box, NTHUSA, CCXP, or services on box
  (including Holodori), even when networking is implicit. Also use before SSH,
  SCP, SFTP, rsync, Git over SSH, Tailscale, VPN, or exit-node operations,
  including connection checks, scripts, aliases, and delegated tasks. Route
  campus work through linked T3 on box. Preserve the Mac’s tailnet, exit node,
  DNS, and routes unless the user explicitly requests a network change.
---

# Keep Box work on Box

Hsi deliberately runs campus-network workloads on Linux `box` so that its
NTHUSA exit node does not slow the Mac's ordinary internet. A request to work on
box is **not** permission to change the Mac's network.

## Check before acting

- Identify the current host. If already on box, execute the requested work
  locally; preserve box's NTHUSA profile and `nthusa-nas` exit node.
- On the Mac, leave its selected Tailscale profile, exit node, DNS, and routes
  unchanged for ordinary tasks. Normally it uses the personal tailnet with no
  exit node; a deliberately selected home VPN is also valid.
- Avoid the Mac's `ssh box` (including `scp`, `rsync`, scripted SSH, and direct
  IP alternatives). Its ProxyCommand now only verifies that NTHUSA is already
  active. A refused connection is intentional. Never bypass the check or
  switch networks to make SSH succeed.
- `ssh ccxp` and `ssh ccxp-legacy` require NTHUSA and its campus exit node
  to be active already. Do campus-only work from box instead. Other aliases
  or wrappers can change the Mac's profile; inspect their configuration before using them.
  Ordinary read-only local status checks (e.g. `tailscale status`,
  `tailscale switch --list`, route/config inspection) are fine.

## Use T3 for remote work

1. Discover box using `t3_environment_links`. Do not guess its environment ID.
2. For a bounded task on box, use `delegate_task` with the confirmed
   `target.environmentId`. Resolve the destination's provider instance using
   `orchestrator_capabilities` before the first delegation; preserve the current
   provider, model, and options. Use `t3_project_list` on box to select the
   matching project (or its scratch project when appropriate). Give the child
   the requested task and tell it to execute locally on box, not change the Mac
   or box's network. Follow the tool's returned wait instructions.
3. When the user intends to continue **this thread** on box, use
   `t3_thread_handoff` with its environment ID and the remaining work in
   `continuationPrompt`. Finish the turn as directed by T3. For a named existing
   box thread, inspect it with `t3_thread_read` on the linked environment and
   use the applicable T3 thread tools. Do not create unrelated top-level threads.
4. If the T3 link or required provider is unavailable, diagnose the link with
   T3's tools and report the specific blocker. Do not fall back to SSH, change
   the Mac's tailnet, or select a different exit node to reach box. Escalate only
   if the user explicitly authorizes a separate networking operation.

This is the default for anything that needs execution on box, including
Holodori services, campus access, file transfer, diagnostics, and deployment.
For an explicitly requested home VPN on/off/status operation, follow
`home-vpn` instead; do not treat a routine box task as such a request. If the
Mac is already using an unexpected exit node, report it without silently
changing network settings.
