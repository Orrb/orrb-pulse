# 008 — CurrencyText

Locale-aware major-unit currency amounts, using the shared formatter and tabular Text. Original amount, locale and currencyCode props remain supported. Children is still accepted for backwards compatibility but ignored; the amount determines the rendered text.

- Default currency INR; omitted locale follows the Pulse locale rather than hard-coded en-IN. An explicit locale remains authoritative.
- currencyDisplay: symbol (default), narrowSymbol, code, name. Intl defaults to the currency's own fraction digits. Explicit min/max precision and grouping controls are supported using the same validation as NumericText.
- An invalid amount or malformed currency code yields the fallback instead of converting it into another currency or throwing. This formatting does not change the source amount, exchange currency, or perform financial arithmetic.
- Use tabular figures and explicit right alignment where required. Caller style/accessible labeling remain available.

```tsx
<CurrencyText amount={120} variant="title" weight="700" align="right" />
```

Storybook: Foundations / foundations / CurrencyText. INR grouping, locale, minor-unit formatting, currency display, USD, zero/negative, invalid code and right alignment. Actual amount precision must come from the application.
