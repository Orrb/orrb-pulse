# 005 — Surface

Surface is the solid/glass container for ride information. It adds a semantic fill, optional border and subtle ambient top-edge highlight, never a harsh shadow. Its direct content uses the Box layout API. The existing Card alias and GlassSurface wrapper inherit this implementation; their independent review remains in the queue.

## API and precedence

- `glass`: true/false overrides the theme material; unset inherits it. OS/user reduced transparency always takes precedence and renders a solid fill.
- `material`: clear/frost/smoked; defaults to frost, and applies only to permitted glass.
- `surfaceTone`: surface/elevated/muted; overrides the backwards-compatible `elevated` flag when resolving solid fill.
- `border`: default/none/subtle/strong. Default uses legacy border outside Obsidian, semantic hairline in Obsidian, glass border for glass. Strong uses the contrast-aware control border. Border none disables the default ambient highlight.
- `highlight`: explicitly opt into or out of the ambient top edge (default on in Obsidian unless border is none). Decorative elements are excluded from accessibility and never intercept pointers.
- `radius`: 20 logical points by default; `padding`: 16. Box validates numeric inputs, handles native sizing, spacing, wrap, direction, alignment, responsive overrides and refs. Native style is last. The surface fill is controlled by surfaceTone/glass, not responsive background.
- `overflow`: hidden by default for glass clipping; caller may override intentionally. Avoid clipping focus rings and important content.

```tsx
import { Surface } from "@orrb/pulse";

<Surface
  surfaceTone="elevated"
  border="subtle"
  gap={12}
  responsive={{ compact: { padding: 8, radius: 12 } }}
>
  {/* Compose existing route and fare sections */}
</Surface>;
```

## Compatibility note

Previously Surface wrapped its children in an inner padding Box, so outer gap/direction/justify frequently had no effect on child arrangement. Surface now uses one layout Box and absolute decoration. This fixes the layout contract and avoids an unnecessary wrapper. Native style padding now overrides the padding prop rather than adding to a separate inner padding; custom callers relying on nested padding or exact view ancestry should verify their layouts. Existing usage of the original props is preserved, and styles remain caller-owned.

Surfaces are structural, not interactive widgets. Animation belongs to the interactive children or root theme transition, so a list of surfaces does not create separate animation work. The optional material can change with theme and system accessibility preference.

## Storybook

Foundations / foundations / Surface includes the independent material, direction, solid fill, legacy raised state, border, highlight, spacing and responsive examples. Use the theme toolbar for light/dark and standard/glass, and reduced transparency to compare the opaque fallback. The story fixture contains EN/HI ride information, not real driver or fare records. The Source section includes implementation and the separate example content.

## Verification

- All 25 Surface variants rendered in Chromium at 320px without horizontal document overflow. Solid, elevated and muted fills, optional border, direct child spacing and glass-to-solid reduced-transparency fallback matched expected computed styles. Light/dark and standard/glass combinations rendered; Hindi with motion off also rendered. No page errors were observed across the 52 new-component story renders.
- All three incremental TypeScript checks passed. Lint, package exports, 19 existing unit checks, 3,688 existing component checks, web build and iOS/Android exports passed. The existing native component suite emits React act/animation warnings. See the combined release review for e2e verification.
- All 11 existing test files and dependency manifests were verified byte-for-byte identical to the 002 checkpoint. No dependencies were added or updated; previously reported audit findings are not re-assessed in this increment.
- Browser viewport simulation and native bundle export are not physical device tests. Screen-reader certification, real layout-direction tests, long-string consuming screen checks and upstream native glass performance remain pending.
