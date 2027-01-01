# 027 — Skeleton

Reserved dimensions, radius, optional retained empty space; crossfade into received content.

## Usage

```tsx
<Skeleton height={72} loading={loading}>
  <Text>Ride details</Text>
</Skeleton>
```

## Accessibility and integration

No indefinite shimmer. Busy state and decorative placeholder semantics; children mount only after loading ends.

## Storybook

Dedicated Docs page with isolated props, focused variants, usage snippets, API and complete source. Use compact device presets and language, motion and theme controls. See the combined release review for verification limits.
