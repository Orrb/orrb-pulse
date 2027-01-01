# 025 — BottomSheet

Bounded viewport height and tablet width, configurable handle and dismissal, safe area, native slide/fade/none.

## Usage

```tsx
<BottomSheet
  open={open}
  onClose={close}
  title="Ride details"
  maxHeightRatio={0.8}
>
  <Text>Pickup details</Text>
</BottomSheet>
```

## Accessibility and integration

Native/modal presentation controlled by platform. Handle is decorative, not a swipe gesture. Supply an explicit dismissal action for nondismissible sheets.

## Storybook

Dedicated Docs page with isolated props, focused variants, usage snippets, API and complete source. Use compact device presets and language, motion and theme controls. See the combined release review for verification limits.
