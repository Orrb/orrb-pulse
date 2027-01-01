# 012 — Icon

All 26 core named SVG glyphs are retained, with a 24-unit viewBox, rounded stroke caps/joins and a default 1.75 optical stroke (previously 1.8). Shared aliases and the separate reference icon catalogue have not been independently redesigned.

- size: positive logical points; invalid size falls back to 22. Recommended glyph sizes 16/22/28. A glyph is not a touch target.
- strokeWidth: positive finite value clamped to 0.5–4; invalid defaults to 1.75. color wins over semantic tone, muted and default foreground.
- mirror: never (compatibility default), auto for native RTL arrow/chevron glyphs, always for explicit mirroring. Auto follows the native I18nManager setting; use explicit mirroring for a web container direction that differs from the native setting.
- Unlabelled glyphs are decorative and excluded from accessibility. Meaningful standalone glyphs receive an accessible image name when label is supplied. SVG decoration does not intercept presses. Put interactive glyphs in the shared IconButton or Button.

```tsx
<Icon name="shield" size={22} tone="success" label="Verified" />
<Icon name="arrow-right" mirror="auto" />
```

Storybook: Atoms / icons / Icon. Every core glyph, optical sizes, stroke, semantic states, labelled/decorative and mirror cases. The separate reference catalogue remains a future review.
