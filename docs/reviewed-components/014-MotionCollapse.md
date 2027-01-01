# 014 — MotionCollapse

Measured height and fade, configurable duration and retained child state via keepMounted.

## Usage

```tsx
<MotionCollapse open={expanded} keepMounted>
  <Text>Ride details</Text>
</MotionCollapse>
```

## Accessibility and integration

Keep a labelled disclosure trigger separate and return focus when closing. Closed content is hidden after the transition.

## Storybook

The individual Docs page provides an isolated playground, focused variants, prop controls, usage code, API and full source. Use the device presets and theme/motion toolbar to review compact, Hindi and long-string cases as applicable.
