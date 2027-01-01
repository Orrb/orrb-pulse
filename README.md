# ORRB Pulse — 0.4.0 · Expanded component and icon catalogue

A React Native-first design system and one Storybook documentation experience for ORRB mobile development. The former standalone demo app has been removed. React Native packages remain reusable by a consuming app.

## Run Storybook

Requires Node 20.19+ and npm; Node 22+ recommended. Expo SDK 54, React 19.1, and React Native 0.81 are retained.

```sh
npm ci
npm run stories:generate
npm run storybook
```

The source archive includes generated stories; the generation command also builds package declarations for reliable API extraction. Open the URL printed by Storybook (default port 6006). The browser manager is the actual Storybook React Native Web/Vite framework, with a white documentation interface, grouped navigation, search, integrated native Storybook controls and concise JSX examples. Open the Docs page for a component to edit its properties.

```sh
npm run storybook:native   # Expo development server
npm run storybook:android
npm run storybook:ios
npm run storybook:build    # production static browser Storybook
npm run preview            # serve generated production build at http://127.0.0.1:8765
npm run storybook:build:android
npm run storybook:build:ios
```

Web simulation is not physical Android/iOS testing. Expo-compatible simulator/device setup is required for native Storybook.

## Browser documentation workflow

The white browser Storybook opens component Docs with a live preview, copyable JSX and native property controls. Use the sidebar search to find components by name, then use the Docs page for configurable props and examples. The optional Diagnostics panel retains the redacted event log and device inspection tools.

## Expanded Storybook reference and device catalogue

The browser documentation presents the focused preview, expandable code and interactive property table in sequence. Use the standalone story for device viewport simulation. Theme navigation covers seven foundation token pages. Use **Device viewport** for 134 fixed logical sizes (100 named Playwright profiles and 34 generic presets), plus fluid mode. Regenerate the named list with `npm run devices:generate`. For locale-aware previews, use the English/Hindi toolbar. Device profiles simulate browser CSS viewport geometry, not exact hardware.

## Catalogue-wide release

The current release includes 578 public component entries, 2,222 generated stories plus dedicated stories, and 134 fixed viewport presets. See the [reference expansion report](docs/REFERENCE-EXPANSION.md) for this release and the [previous refresh report](docs/WHITE-STORYBOOK-REFRESH.md) for historical scope. Existing component implementations and aliases remain available. The shared documentation system applies to the entire catalogue. Use the Storybook interactive media examples for actual crop and local video playback.

## Components 036–053 — Ride booking and active journey

Seven new ride compositions and eleven upgraded components form shared compact, detailed, expandable and active-trip cards. Explicit co-rider consent, masked-only clipboard, integrity-checked fare breakdown and bounded selection support the reference workflow. Ride screens share these components; backend integrations remain caller-provided. See [025–053 release review](docs/reviewed-components/025-053-release-review.md).

## Components 025–035 — Motion and ride trust primitives

BottomSheet, CopyButton, Skeleton, HoldToConfirmButton, RatingInput, SearchInput and ContextMenu now have focused control variants, semantic colors, smooth transitions and explicit lifecycle handling. RouteSummary, SeatAvailabilityIndicator and verification badges expose localized, typed ride information with safe unavailable states. See [025–053 release review](docs/reviewed-components/025-053-release-review.md).

## Components 013–024 — Shared interactions

Shared action, motion, disclosure and selection primitives; explicit busy and progress states; accessible labels, mixed checkbox state, scrollable gliding segments, contrast-aware badges and avatar fallback. Standard and glass light/dark themes remain available, with Obsidian enabled across the catalogue. See the combined [013–024 review](docs/reviewed-components/013-024-release-review.md).

## Components 006–012 — Typography and icons

Centralized Obsidian line heights, native text controls, cached locale-aware number/currency formatting, semantic heading levels and 26 accessible core icon glyphs. See the individual [review documents](docs/reviewed-components) and the combined 006–012 release review.

## Components 003–005 — Stack, HStack and Surface

Stack and HStack reuse the Box layout contract with density presets and opt-in compact collapse for horizontal groups. Surface provides direct child layout, semantic fill, accessible glass fallback and neutral configurable borders. See the individual review documents: [003-Stack.md](docs/reviewed-components/003-Stack.md), [004-HStack.md](docs/reviewed-components/004-HStack.md), [005-Surface.md](docs/reviewed-components/005-Surface.md).

## Component 002 — Box

The content-agnostic layout primitive supports logical spacing, independent gaps, flex alignment, native dimensions, semantic surfaces and viewport-specific overrides. The Box story uses a neutral Obsidian sample and localized ride information. Action accents are now monochrome by default; status colors are separate. See [002-Box.md](docs/reviewed-components/002-Box.md).

## Component 001 — PulseThemeProvider

ORRB Obsidian is the provider and workbench default. Explicitly set `themeFamily="legacy"` to restore earlier palette values; the Storybook toolbar offers the same compatibility option. The provider exposes semantic roles, locale preference, reduced-motion-aware root-surface transitions and all four color/material combinations. See [001-PulseThemeProvider.md](docs/reviewed-components/001-PulseThemeProvider.md) for usage, API, verification and rollout constraints.

## Catalogue

The catalogue provides 578 individually navigable component names, including intentional aliases, and 2,222 generated stories. The independent icon package exposes 502 named wrappers plus 26 core semantic glyphs. The latest reference inventory and functional differences are documented in the [expansion report](docs/REFERENCE-EXPANSION.md). This is component-name coverage, not identical reference API compatibility.

The Storybook interface stays light independently of the component appearance. Use the toolbar for light/dark/system, material, language, motion, transparency, accent and device simulation. Component Docs shows the live preview and collapsible usage code together, followed by the native props table (including types, defaults, controls and reset) and on-demand variants. Internal implementation files are deliberately not published as documentation assets. Native Storybook continues to provide theme and usage controls.

Generated examples use typed fixture values and illustrative callbacks. When integrating controlled components, connect the callback and value to application state. See docs/MIGRATION.md and docs/REFERENCE-API-AUDIT.md for reference API and platform differences.

## Motion design

- Press feedback: 120 ms; content/disclosure: 200 ms; longer transitions: up to 280 ms where supported.
- A shared animated pressable handles existing interactive components without decorative movement. Disclosure uses measured height and opacity; screen transitions use a subtle fade. Native modals retain platform behavior with reduced-motion handling.
- OS reduced motion is respected, with a story-level override for demonstration. Gestures respond directly while dragging, cropping or pinching instead of delaying input for animation.
- Eight named patterns are inherited by shared controls: Toggle Squash, Hold to Delete, Gliding Tab, Menu from Button, Skeleton Handoff, Button to Progress, Search Unroll, and Liquid Review Star. See docs/MOTION.md and the dedicated interactive Storybook stories.
- Static text, data and icons intentionally do not animate.

## Packages

| Package               | Purpose                                                                    |
| --------------------- | -------------------------------------------------------------------------- |
| @orrb/pulse-designkit | Design tokens and pure utilities                                           |
| @orrb/pulse-icons     | Independently reusable, typed SVG glyphs and icon theme provider           |
| @orrb/pulse           | Theme, mobile UI, motion, gestures and media                               |
| @orrb/pulse-rides     | Ride compositions including compact, detailed, expandable and active cards |
| @orrb/pulse-charts    | Native SVG charts                                                          |

## Icon usage

```tsx
import { Icon, Camera01Icon } from "@orrb/pulse-icons";

<Icon name="home" size={24} />;
<Camera01Icon size={24} label="Camera" />;
```

Icons work with or without PulseThemeProvider. The UI package re-exports the same symbols for existing consumers. See the MIT license in packages/icons.

## Quality checks

```sh
npm run validate
npm run format:check
npm run test:components
npm run test:e2e
npm run audit
npm run audit:all
npm run sbom
```

Playwright requires Chromium (`npx playwright install chromium`) and the built Storybook. The generated stories and public API metadata are included in this release and can be regenerated.

See docs/VERIFICATION.md, docs/COMPONENTS.md, docs/REQUEST-COVERAGE.md, docs/PRIVACY.md and docs/ARCHITECTURE.md for scope, results and limitations. This is an engineering release, not a production certification.
