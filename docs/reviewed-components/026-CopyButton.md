# 026 — CopyButton

Clipboard result drives explicit idle, copying, copied or error label; pending requests deduplicated, stale feedback suppressed.

## Usage

```tsx
<CopyButton value="TS 09 •• 4821" copiedLabel="Plate copied" />
```

## Accessibility and integration

Only supply authorized masked data before booking. Clipboard failures are not reported as success. Feedback timeout is configurable.

## Storybook

Dedicated Docs page with isolated props, focused variants, usage snippets, API and complete source. Use compact device presets and language, motion and theme controls. See the combined release review for verification limits.
