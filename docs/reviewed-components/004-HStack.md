# 004 — HStack

Row-first Stack with its previous center alignment and 12-point gap retained. Consumes the complete typed Stack/Box API; Row remains a shared alias.

- `collapseOnCompact` (default false): below 360 logical points, sets direction to column. Default compact alignment becomes stretch; if the caller supplies align, that alignment is retained. An explicit responsive.compact entry overrides the automatic compact layout.
- Caller-specified direction, density, gap, wrapping, alignment, dimensions and native styles retain precedence. Independent row/column gaps support wrapped rows. Use child flex values for equal-width slots.
- No extra child views, event listeners when static, or automatic layout animation. Children retain focus, source reading order and interaction motion.

```tsx
import { HStack } from "@orrb/pulse";

<HStack density="compact" collapseOnCompact justify="space-between">
  {/* Route and fare child content */}
</HStack>;
```

Foundations / foundations / HStack contains the independent directional, density, wrapping, justification, stretch, zero-gap and compact-collapse examples, with EN/HI story content and dedicated usage and source. Inspect at 280, 320, 390 and tablet widths. The collapse breakpoint uses window/iframe width rather than parent width.

## Verification

- Separate TypeScript and story-generation checks passed at increment 004.
- All 14 HStack variants rendered at 320px without horizontal document overflow. Compact collapse produced column/stretch at 280/320px and row/center at 390/430/768/1280px.
- Hindi preview with motion off rendered. Physical device, RTL and long-string behavior still need review with real consuming content.
