# 009 — Heading

Shared Text implementation with native header accessibility, heading typography and 700 weight defaults. Native role override and visual variant/weight props remain supported.

Optional level (1–6) specifies the semantic document heading level on web; native retains the header role. Heading size and level are independent. If omitted, the existing web heading-role behavior is preserved. Keep document hierarchy logical; a visual size should not determine document structure.

```tsx
<Heading level={2} variant="title">
  Your next ride
</Heading>
```

Storybook: Foundations / foundations / Heading. All six heading levels, type variants, tones, Hindi, wrapping, ellipsis and alignment.
