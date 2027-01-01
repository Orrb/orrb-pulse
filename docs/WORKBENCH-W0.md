# Historical checkpoint (superseded) — W0 — Obsidian Storybook Workbench

> Historical notes only. The current browser Storybook uses the white Docs-first interface described in README.md; the implementation browser and custom property panel have been removed.

This checkpoint upgrades the browser specification lab, not the runtime component library. The shared native Expo stories and existing four theme modes remain available. The component-by-component approval queue begins with `PulseThemeProvider`.

## Workflow

- Open a component's Playground or an isolated variant from the existing Storybook navigation. Select **Workbench** from the toolbar.
- **Properties** groups API metadata by content, appearance, layout, state, behavior, privacy and safety, localization, motion, and accessibility. Filter names/types; change scalar values, select options, or explicitly apply safe plain JSON. Callbacks and React elements are documented, not editable. Reset Props restores story args and remounts local state.
- **Variants** opens a dedicated story in the same canvas or expands its usage and props snippet. The component Docs page also provides a searchable, lazy-rendered variant matrix.
- **Usage** displays the selected story's usage, live args, separate setup/imports and a copy action. **API reference** documents supported props. **Implementation** exposes complete source files separately.
- **Events** records current-story arg changes and instrumented fixture callbacks and local state transitions. The latest 100 records are retained in memory; argument values and personal data are not included in the custom log.
- Choose a device from the toolbar: compact 320×568, standard 390×844, large 430×932, tablet 768×1024, desktop 1280×800, or fluid. Scroll the preview when the workbench is smaller than the simulated viewport.
- **QA** offers an 8px baseline grid, 4/8/12-column guides, simulated safe-area guides, a scoped layout scan and click-to-inspect mode. Inspect mode pauses normal clicks. Turn it off to interact with the story again.

## Boundaries

The browser workbench uses the existing Storybook manager, viewport addon and typed fixture catalog. The manager's dark Obsidian palette does not change the runtime theme or all component previews. Each production component's design, motion, properties, accessibility, localization and public API still require its own approval cycle. EN/HI quick actions apply only where a documented locale formatting prop is supported; they do not translate untranslated components. The custom event log observes instrumented story fixture callbacks, not every possible internal event or uninstrumented handwritten story. QA findings are browser heuristics, not physical device, accessibility or contrast certification. Safe-area guides are simulated, not actual device insets. This checkpoint does not change dependencies or resolve any advisories.

No test source files were created, edited or removed. Existing checks and manual Chromium inspection were used instead.

## Run

```sh
npm ci
npm run storybook
```

To serve the included browser build, run `npm run preview` and open http://127.0.0.1:8765. Native Storybook remains available using `npm run storybook:android` or `npm run storybook:ios` with the appropriate Expo device or simulator setup.

## Verification evidence

- TypeScript, lint, and four package export checks passed.
- Existing utility checks: 19 passed. Existing component suite: 3,604 passed in six suites.
- Browser production build: 1,649 stories in the Storybook index. Native Android and iOS exports completed.
- Browser inspection: changing and resetting the Button disabled prop worked; all five fixed viewport sizes matched their exact logical dimensions; fluid mode adapted to available space. Variant navigation, Usage copy control, grid guides, safe-area guide and selected-element geometry rendered. Switch interaction changed from unchecked to checked and logged the callback and state transition with payload values redacted.
- Baseline comparison: 54 existing runtime-source and test files were byte-identical to the 0.4.0 archive. No new runtime or test source files were added.

- Existing Chromium end-to-end suite: all 7 checks passed.
