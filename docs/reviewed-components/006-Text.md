# 006 — Text

The common text renderer remains a single native Text. Existing variants, semantic tone, muted, weight, color and all native text props remain available.

- Obsidian typography adds token line heights: caption 12/16, small 14/20, body 16/24, title 20/28, heading 26/32, display 36/44. Legacy default native metrics remain unchanged. If native style overrides fontSize, the default token line height is omitted unless a line height is explicitly supplied.
- Weight allows 300–800 as string values. align, lineHeight, letterSpacing and tabular are optional. Native style remains last; explicit color wins over tone, then muted, then foreground. Obsidian text can shrink in flex layouts; preserve wrapping for essential content.
- Positive finite lineHeight and finite letterSpacing are accepted. Invalid variant values fall back to body. Font scaling stays native; the workbench documents the available native scaling and truncation controls.
- Static text adds no animation or focus target. Prefer the appropriate action component rather than assigning action semantics to a text label.

```tsx
import { Text } from "@orrb/pulse";

<Text variant="body" weight="500" align="auto">
  Your morning commute
</Text>;
```

Use native align values (auto, left, center, right, justify) rather than CSS logical start/end.

Storybook: Foundations / foundations / Text. Text scale, tones, weights, wrapping, Hindi, metrics, selectable copy and tabular figures have isolated usage snippets.
