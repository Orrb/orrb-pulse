# 007 — NumericText

A tabular text primitive built on Text; preformatted children continue to work. The optional value prop formats the numeric value instead of children; null or nonfinite values show a configurable fallback (default em dash).

- format: decimal (default), percent (ratio, 0.98 = 98%).
- locale: BCP 47 locale, default Pulse locale; invalid locales fall back to theme then en-IN.
- minimum/maximumFractionDigits: clamped to valid integer range 0–20; when both are supplied, maximum is raised to at least minimum. useGrouping defaults true. Intl applies locale-specific grouping.
- Tabular numerals default true, false requests proportional numerals; native style wins. align remains caller-controlled for table and fare alignment.
- A shared bounded cache of at most 64 Intl.NumberFormat instances supports repeated list formatting. Invalid data is never silently converted into zero.

```tsx
<NumericText value={0.98} format="percent" align="right" />
<NumericText>6:30 PM</NumericText>
```

Storybook: Foundations / foundations / NumericText. Ratio, zero, negative, missing, grouping, precision, localization and tabular/proportional examples.
