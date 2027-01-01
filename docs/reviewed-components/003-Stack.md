# 003 — Stack

Stack provides a content-agnostic, column-first layout built directly on Box. Its native default is unchanged: column and 12-point gap. Existing direction, align, justify, padding, native View props and style remain valid. VStack and Column share this implementation.

## API and behavior

- `density`: compact (8), comfortable (12, default), spacious (24).
- `gap`: explicit spacing, including zero, wins over density; viewport overrides and native style remain authoritative.
- All Box props, including responsive layouts, logical spacing, sizing, alignment, wrap, semantic fills and ref, are supported without additional view wrappers. Box performs numeric validation and subscribes to viewport changes only if requested.
- The component is structural, not an interactive control; no automatic entry/layout animation, focus target or touch handler is added. Children retain their own motion and accessibility semantics.

```tsx
import { Stack } from "@orrb/pulse";

<Stack density="compact" responsive={{ medium: { gap: 16 } }}>
  {/* Existing ride sections, in their logical reading order */}
</Stack>;
```

## Storybook

Foundations / foundations / Stack includes localized content, direction examples, density presets, explicit/zero spacing, center alignment, bounded width and responsive overrides. Use the editable properties, variant code, device presets and source section. Keep logical reading order when reversing visual direction and allow labels to wrap.

## Verification

- Separate TypeScript and story-generation checks passed at increment 003.
- All 13 Stack variants rendered in Chromium at 320px without horizontal document overflow. Compact, comfortable, spacious, explicit override and zero-gap examples produced 8/12/24/4/0px respectively.
- Interactive density control updated the usage snippet; Reset Props restored the default.
- Hindi preview with motion off rendered. The sample is not a full RTL, long-string or screen-reader certification.
