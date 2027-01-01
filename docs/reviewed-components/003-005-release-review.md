# Combined 003–005 release review

The user approved 002 and requested 003, 004 and 005 together. Stack, HStack and Surface were implemented in queue order, each followed by its own story generation and TypeScript gate. The combined checkpoint contains the approved first five components; no other production component implementation was rewritten. Shared aliases and existing consumers inherit their shared implementation changes.

| Increment   | Storybook variants including Playground | Review                |
| ----------- | --------------------------------------: | --------------------- |
| 002 Box     |                                      15 | Retained, approved    |
| 003 Stack   |                                      13 | Implemented, verified |
| 004 HStack  |                                      14 | Implemented, verified |
| 005 Surface |                                      25 | Implemented, verified |

The full catalogue contains 525 named components and 1,740 stories including token pages and dedicated motion/media examples. The 134 fixed device presets and custom/fluid layout controls remain intact.

## Release checks

- Separate incremental TypeScript/story generation checks and final lint: passed.
- Existing unit checks: 19/19.
- Existing component checks: 3,688/3,688 (six suites; existing act/animation warnings).
- Existing Chromium end-to-end checks: 7/7, including ride disclosure, price/privacy, documentation/source, Hold to Delete, anchored menu, Search Unroll, Skeleton Handoff and button progress.
- Web production build, Android and iOS exports, four package export checks: passed.
- All 52 stories across 003–005 rendered at 320px with no horizontal document overflow or browser page errors. Responsive direction/spacing, glass fallback and all four theme modes verified as described in each component review. Hindi + motion off rendered in all three components.
- Workbench density control changed Stack TSX dynamically; Reset Props restored the default usage.
- All 11 original test source files and both dependency manifests byte-identical to the 002 checkpoint. No new test files, dependency changes, or audit remediation.

## Remaining limitations

No certification on physical native devices, screen readers or every RTL/long-string scenario. Surface now directly lays out its children; callers that relied on the prior nested padding container must inspect that usage. Native style continues to take precedence. Static layout primitives are deliberately not animated; meaningful actions and theme transitions retain the existing shared motion policy (including reduced motion). Legacy theme defaults remain backward compatible with unreviewed consumers. The Obsidian palette and workbench stay neutral without red branding.

Next approval gate: 006 Text.
