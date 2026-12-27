---
name: font-cut
description: Audit UI typography variants and propose evidence-backed reductions across font size, typeface, weight, opacity, color, and style. Use when asked to inventory fonts, simplify type tokens, reduce typography drift, consolidate duplicate text styles, review a design system's font matrix, or plan a typography migration in SwiftUI, CSS, Tailwind, React Native, Flutter, Compose, or similar UI code.
---

Audit only unless asked to implement. Lead with `aliases → base constructions → rendered variants (+ state-only variants)`. State scope and exclusions. Separate icon fonts and unstyled platform UI from authored text.

Inventory each variant by ID, size, typeface, weight, effective opacity, semantic color and style (including case, tracking, line height and digit features). Cite roles and source locations. Resolve aliases, inheritance and parent opacity. Count each responsive rule and adaptive color once. Flag unknowns and conditional states.

Map current → proposed with rationale and visual impact. Separate pixel-identical merges from visible tradeoffs. Preserve meaningful hierarchy, semantic aliases, status colors and tabular digits. A one-off alone doesn’t justify removal.

Report unused tokens and before/after counts for aliases, size/face/weight combinations, six-field variants, state variants and individual dimensions. Distinguish fewer names from fewer appearances.

When implementing, map usages before removal, migrate tokens first, run project checks and recount. Compare narrow and wide screens, themes, disabled states, long translations and changing numbers.
