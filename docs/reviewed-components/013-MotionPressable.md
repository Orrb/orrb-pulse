# 013 — MotionPressable

Relative opacity and opt-out feedback; caller pressed style, ref and native events preserved.

## Usage

```tsx
<MotionPressable onPress={onPress} style={{ minHeight: 48 }} feedback="subtle">
  <Text>Ride details</Text>
</MotionPressable>
```

## Accessibility and integration

Use a labelled semantic control with a 48-point target. Disabled suppresses activation; reduced motion snaps.

## Storybook

The individual Docs page provides an isolated playground, focused variants, prop controls, usage code, API and full source. Use the device presets and theme/motion toolbar to review compact, Hindi and long-string cases as applicable.
