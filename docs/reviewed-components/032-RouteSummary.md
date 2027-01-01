# 032 — RouteSummary

Vertical route markers and timeline, responsive long labels, optional walking notes and tabular distance and ETA.

## Usage

```tsx
<RouteSummary
  origin="Cyber Towers"
  destination="Gachibowli"
  km={8.4}
  minutes={35}
  walkingMeters={400}
  walkingMinutes={4}
/>
```

## Accessibility and integration

Invalid distance or duration is shown as unavailable. This component displays caller data; it does not fetch or calculate routes.

## Storybook

Dedicated Docs page with isolated props, focused variants, usage snippets, API and complete source. Use compact device presets and language, motion and theme controls. See the combined release review for verification limits.
