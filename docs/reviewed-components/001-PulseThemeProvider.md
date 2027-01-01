# 001 — PulseThemeProvider

Status: implementation finished; requires component approval before proceeding to Box.

The provider remains layout-transparent by default and keeps the existing legacy palette, visual styles, accent override, system color mode, token shape and theme hooks. Select `themeFamily="obsidian"` for reviewed screens. The Obsidian system is intentionally not the application-wide default until the component review queue is complete.

## Usage

```tsx
import { PulseThemeProvider } from "@orrb/pulse";

<PulseThemeProvider themeFamily="obsidian" colorMode="dark">
  <App />
</PulseThemeProvider>;
```

With a bounded root surface and a gentle theme transition:

```tsx
<PulseThemeProvider
  themeFamily="obsidian"
  colorMode="system"
  visualStyle="glass"
  surface="fill"
  transition="fade"
>
  <App />
</PulseThemeProvider>
```

The provider updates context atomically. The optional fill surface applies a 180ms opacity settle (0.96 to 1), without animating dimensions, remounting the content on a theme change, or interpolating the palette over multiple context updates. Keep `surface="none"` for nested or layout-transparent providers. A fade request with no fill surface has no effect. Changing the surface prop changes the wrapper structure, so set it once at mounting.

## Properties

| Property            | Values / type       | Default   | Purpose                                                |
| ------------------- | ------------------- | --------- | ------------------------------------------------------ |
| colorMode           | light, dark, system | system    | OS-aware color mode                                    |
| visualStyle         | standard, glass     | standard  | Requested surface material                             |
| accent              | six-digit hex       | unset     | Override primary action; contrast-selected foreground  |
| reducedMotion       | boolean             | OS        | True forces reduced motion                             |
| reducedTransparency | boolean             | OS on iOS | True forces opaque surfaces in consumers               |
| themeFamily         | legacy, obsidian    | legacy    | Explicit rollout without recoloring unreviewed screens |
| locale              | en-IN, hi-IN        | en-IN     | Locale preference for cooperating consumers            |
| motion              | system, off         | system    | Disable animation independently of color mode          |
| surface             | none, fill          | none      | Optional flex:1 root canvas                            |
| transition          | none, fade          | none      | Opacity settle when the fill theme changes             |
| children            | ReactNode           | unset     | Content within the context                             |

**Compatibility detail:** Explicit false for reduced motion/transparency no longer overrides a system or ancestor preference. This is deliberate to honor accessibility. A nested provider cannot re-enable motion or transparency disabled at the parent. Existing defaults, palette values and layout-transparent behavior are otherwise retained. The resolved theme type adds fields; application code that manually constructs a full PulseTheme object must supply them.

EN/HI is a locale preference, not a translation engine. Storybook provides translated ride-sample text with formatted numbers/times. Application consumers must use the locale and their own copy dictionaries. Neither supported language is RTL. The provider does not forcibly change text direction or remount navigation. Existing UI primitives are not rewritten in this increment.

The older generic palette primary role can be used by legacy consumers for purposes beyond CTAs. For approved Obsidian components, use the new explicit semantic roles and use neutral primary actions and distinct semantic live indicators (updated in increment 002). Custom accents are intentional caller overrides and may not follow the default identity.

## Semantic foundation

- Dark surfaces: #09090B, #111216, #181A20; light surfaces: #F3F3F5, #FFFFFF, #FAFAFC.
- Primary action (updated in 002): light #22252B on white foreground, 15.36:1; dark #F1F2F4 on #181A20 foreground, 15.53:1.
- Live dot: #A8C0D9 on dark and #365873 on light; liveText is distinct. Verified/on-time: jade. Destructive status uses warm amber/orange, not red branding. Neutral selected surfaces and focus/control outlines remain.
- Surface hairlines and subtle top-edge highlights are decorative; use controlBorder for meaningful control boundaries.
- Glass tokens use 94% opacity to maintain contrast over a range of backdrops. Existing material rendering remains consumer-owned; the preview demonstrates translucent surfaces, not a new blur implementation.
- Existing shared 48pt/56pt targets, spacing, typography scale, radius and breakpoints remain compatible. New semantic colors, typography numeric/line-height settings and motion settings (120/200/280ms, 180ms theme settle, spring settings and 32ms stagger) are available via useTheme. These are foundation contracts for the later one-by-one cycles, not automatically applied to every consumer.

## Storybook

Find Foundations / theme / PulseThemeProvider. Twenty stories preserve the original individual color/material variants, add four Obsidian combinations, both legacy modes, EN/HI, custom accent, motion-off/reduced motion, transparent fallback, instant transition and transparent layout. The Playground defaults to Obsidian dark and deliberately opts into the root surface and transition. The component preview is a story-only native consumer, not an implementation of the future RideOfferCard redesign or a real booking action.

Usage code includes only the provider and necessary sample consumer; the sample implementation is exposed separately in Source. The shared legacy theme aliases inherit the updated public prop documentation but were not independently redesigned. Their actual source wrappers are unchanged.

## Review checklist

- [x] Backward-compatible legacy defaults and unchanged runtime widget sources apart from provider/tokens.
- [x] Strict TypeScript, default prop metadata, per-variant TSX, dynamic control-driven usage, separate source.
- [x] Standard light/dark and glass light/dark, custom accent fallback and contrast-selected foreground.
- [x] Calculated 84 foreground/background combinations, including worst-case black/white glass composites. At the time of increment 001, minimum text ratios were light 5.35:1 and dark 4.78:1; primary action text 4.79:1. For the revised neutral colors in 002, see its review document. Meaningful control borders minimum 3.53:1. These are token-pair checks, not full UI accessibility certification.
- [x] Localized sample and dynamic usage for Hindi; EN/HI controls remain isolated.
- [x] DOM width checked at 320, 390, 430, 768 and 1280 logical px. No horizontal document overflow observed in the initial browser inspection.
- [x] System reduced motion and explicit motion off; transparent fallback rendered in Chromium.
- [x] No new or modified test source files; 11 existing test files byte-identical to W0.
- [ ] Physical Android/iOS device inspection, screen-reader certification, full consumer localization and real RTL app copy are deferred to individual consumer cycles. This provider is nonvisual except for its optional surface, which has no focusable control.

## Run

```sh
npm ci
npm run storybook
```

Select **Foundations / theme / PulseThemeProvider / Playground**. Run `npm run preview` to open the included prebuilt web workbench at http://127.0.0.1:8765.

## Reference-inspired Storybook refinement

The documentation shell now prioritizes a focused preview and expandable Show code, followed immediately by the editable Name/Description/Default/Control table. The complete read-only API and isolated variant code are expandable. ORRB retains its distinct Obsidian manager palette. The Theme navigation contains seven independent token pages: Colors, Typography, Spacing, Border Radii, Shadows, Stroke Widths and Utilities. The global English/Hindi toolbar supplies the preview locale to cooperating consumers; the provider's own props remain authoritative for its isolated stories.

The viewport dropdown lists 134 fixed presets (34 general-purpose logical dimensions and 100 named browser profiles from the installed Playwright catalogue), grouped by compact, standard, large, landscape, foldable/tablet, named Apple/Samsung/Google/other models, and desktop. The existing native Storybook viewport tools support editable custom dimensions and rotation. Fluid mode remains available. Named viewports are browser layout profiles, not physical pixels, a complete market inventory, hardware emulation, or verified device-specific safe-area insets. Generate the named catalogue again using `npm run devices:generate` when Playwright is upgraded.

The web story index contains 1,670 stories, inclusive of the seven token pages. No new production widgets were introduced and the one-component approval sequence remains intact.

## Final verification

- TypeScript and lint passed; 19 unit checks and 3,618 existing component checks passed. The React Native Jest suite emits animation/act warnings; no test source was altered to suppress them.
- Seven existing Chromium end-to-end checks passed. After the final compact preview change, an inline browser inspection verified a 128px small-component preview, live variant-specific code, and the compact 280px frame.
- All 134 fixed viewport profiles were selected and measured in Chromium; every iframe matched the configured width and height, with no document horizontal overflow in the provider sample and no browser page errors. This is not complete physical-device or per-component coverage.
- All seven Theme token pages rendered; English/Hindi toolbar switched the Colors heading, and a Docs control updated its usage code immediately.
- The web Storybook production build, Android/iOS exports, and package export checks passed.
- All 11 existing test source files remain byte-identical to W0. Only the provider and design-kit token file changed within production component source. No dependencies were added or upgraded.
