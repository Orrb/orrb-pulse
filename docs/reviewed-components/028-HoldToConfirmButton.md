# 028 — HoldToConfirmButton

Elapsed intentional hold with semantic error color, configurable hold duration, haptic and hold callback.

## Usage

```tsx
<HoldToConfirmButton
  label="Hold to delete"
  destructive
  holdMs={1000}
  onPress={remove}
/>
```

## Accessibility and integration

Minimum hold 400 ms. Releasing early cancels; accessible activation and keyboard alternatives remain. Reduced motion retains deliberate hold timing.

## Storybook

Dedicated Docs page with isolated props, focused variants, usage snippets, API and complete source. Use compact device presets and language, motion and theme controls. See the combined release review for verification limits.
