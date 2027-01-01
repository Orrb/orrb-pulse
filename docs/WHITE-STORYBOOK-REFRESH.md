# White Storybook refresh

This revision updates the existing ORRB Pulse 0.4.0 React Native-first monorepo without replacing its component library or adopting another product's branding. The white manager and document theme is independent of the component preview's light, dark, system, standard and glass settings.

## What changed

- A single light theme controls the manager and documentation. The sidebar uses Storybook's native search/navigation and disables the development onboarding checklist.
- All 532 component entries are classified by purpose: theme/foundations, atoms, molecules, organisms, layouts, feedback, navigation, media/location, charts, domain components and templates.
- Storybook 11's server-side story sort makes category order deterministic and alphabetises component groups. All 532 legacy component IDs are unchanged, including relocated components and intentional shared aliases.
- The native Canvas and Controls blocks share the same Playground args. The primary code block is expanded by default, with zoom, reset/remount, copy, open-in-story and collapse actions. The property table documents names, types, descriptions, declared defaults and compatible controls. Common editable props appear first, with advanced accessibility and styling options kept at the end. Scalar defaults initialize native controls; unsupported callback/React element props remain read-only. Redundant default variants are omitted from the Docs list without deleting bookmarked stories.
- The generator no longer copies source, style, test, utility or implementation files to the public documentation directory. Only the component API metadata, usage snippets, media and bundled runtime output are published.
- Optional diagnostics retain device presets and redacted event/layout inspection in standalone story mode. The removed custom property/source panel is replaced by the native Docs controls and usage code.
- Shared pressable controls receive a semantic keyboard-focus outline on web. Standard Obsidian surfaces no longer render the optional glass highlight; glass and explicit highlight overrides remain supported.
- Accordion now supports an optional description, controlled expansion, callback, disabled state and density. Button and IconButton share a relocated renderer without duplicating it. Checkbox and TextInput now have dedicated types, styles, implementation and entry-point files; TextInput uses semantic control-border and focus colours.
- Generated stories, tests and native/Expo package boundaries are preserved. Existing documented public package imports still work.

## Source conventions

The five migrated core component folders demonstrate the new structure:

```text
packages/pulse/src/components/
  atoms/
    Button/{Button.tsx, Button.types.ts, Button.styles.ts, SharedActionControl.tsx, index.ts}
    IconButton/{IconButton.tsx, IconButton.types.ts, index.ts}
    Checkbox/{Checkbox.tsx, Checkbox.types.ts, Checkbox.styles.ts, index.ts}
    TextInput/{TextInput.tsx, TextInput.types.ts, TextInput.styles.ts, index.ts}
  molecules/
    Accordion/{Accordion.tsx, Accordion.types.ts, Accordion.styles.ts, index.ts}
```

Shared implementations stay shared; the existing group files re-export the relocated public components. The native and web applications share the generated stories under apps/playground/.rnstorybook/stories. Tests remain in tests/components and tests/e2e so the existing Jest/Playwright configurations work consistently across packages. The remaining grouped implementation files were deliberately not mechanically split into hundreds of files; independent migrations should preserve exports and existing API behaviour.

## Validation

- Component inventory: 532 entries; no lost names or changed legacy IDs.
- Regenerated: 532 public component metadata files, 2,090 generated stories, 20 additional dedicated stories; final index has 534 Docs entries and 2,110 stories.
- npm ci; package builds, TypeScript, ESLint and repository-wide Prettier checks; Vitest (22 passing tests); component Jest suite (4,081 passing tests); export verification.
- Production web Storybook build; browser Playwright suite against the rebuilt static build (7 tests).
- Manual Chromium inspection of the docs preview, property table, source update and dark component preview. Screenshots are in docs/browser-preview.
- Existing Expo/Vite shim and React test act warnings remain. There is no claim that every visual variant was manually reviewed, that every component was independently redesigned, or that WCAG 2.2 AA certification or physical iOS/Android verification has been completed.

## Running this revision

Quick static web preview (Node is sufficient):

```sh
npm run preview
```

Open http://127.0.0.1:8765. For normal development, run:

```sh
npm ci
npm run storybook
```

Regenerate after adding or modifying component APIs:

```sh
npm run stories:generate
npm run validate
npm run storybook:build
```

The archive includes the rebuilt static web Storybook. Stale prebuilt native bundles have been removed; regenerate with npm run storybook:build:android or npm run storybook:build:ios after installing dependencies. The source package builds are included for convenience and can be refreshed with npm run build:packages.
