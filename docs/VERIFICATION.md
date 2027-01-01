# Verification — ORRB Pulse 0.4.0

Engineering release, not production certification. For the newest results, see the [catalogue-wide release review](reviewed-components/CATALOGUE-RELEASE-REVIEW.md). The [025–053 release review](reviewed-components/025-053-release-review.md) records the preceding checkpoint. The table below records the earlier 0.4.0 baseline, not the increment 053 counts.

| Check                                                               | Result                                                                                       |
| ------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| Existing requested export names                                     | 353 of 353 retained                                                                          |
| Reference public component entries                                  | 154 of 154 mapped (123 web, 17 native, 14 charts; not exact legacy API parity)               |
| Individually navigable component names                              | 525, including shared aliases                                                                |
| Named icon wrappers                                                 | 359 (320 licensed glyphs, 39 neutral substitutes; three organization-specific marks omitted) |
| Generated stories                                                   | 1,636, plus thirteen dedicated motion/media examples                                         |
| Four-theme catalogue mount checks                                   | 2,100 passed                                                                                 |
| Non-default generated story variants                                | 1,111 passed                                                                                 |
| Individual icon render checks                                       | 359 passed                                                                                   |
| Targeted component interaction checks                               | 34 passed (including nine checks across eight motion patterns)                               |
| Total React Native Testing Library checks                           | 3,604 passed, six suites                                                                     |
| Utility, gesture and usage-format tests                             | 19 passed                                                                                    |
| Typecheck, lint, format and package exports                         | Passed                                                                                       |
| Browser regression tests                                            | 7 of 7 passed on final build                                                                 |
| Browser Storybook production export                                 | Passed                                                                                       |
| Native Storybook Android/iOS exports                                | Passed (Hermes bundles, not installable APK/IPA)                                             |
| Production and full dependency audits                               | 0 vulnerabilities each, at verification time (previously 13, including five high-severity)   |
| Physical-device visual, performance and screen-reader certification | Not executed                                                                                 |

The browser manager uses the real Storybook React Native Web/Vite integration. Native Storybook remains a single Expo entry point. The previous standalone demo is removed. Browser manager, component documentation, usage and ride-card screenshots in docs/theme-previews are browser simulations; the four theme-specific snapshots are from the preceding release and are illustrative, not a fresh visual-diff baseline.

## Motion

See [motion guidance](MOTION.md) for the eight patterns, centralized timing and applicable shared components. Component tests validate immediate reduced-motion behavior, hold semantics, callbacks, disclosure, selected states, loading deduplication and controlled input. Browser tests exercise ride pricing/privacy, docs, usage, hold interaction, anchored menu/search, and skeleton/progress. Web accessibility state is mapped from the shared pressable to ARIA. Native modal timing is platform-controlled; physical touch latency and 60/120 Hz frame pacing remain unmeasured.

## Documentation and test limitations

The catalogue uses typed fixtures and selected finite union variants, numeric sizes and boolean states. It does not exhaustively enumerate every property combination. API metadata uses project TypeScript declarations and recoverable defaults; inherited platform-library props and descriptions can be incomplete. Browser docs load variants on demand and show dedicated source/API, separate imports/setup, copyable highlighted JSX and dynamic scalar controls. Complex controlled values and callbacks require consumer code. Native Storybook includes themed previews and usage code; complete underlying source browsing is web-only.

The reference audit maps exports and reviews detectable syntactic property names. Browser-specific slots, MUI and rich HTML plugins, desktop grid engines and document rendering facilities are adapted rather than reproduced verbatim. No original ValGenesis product marks or email templates are shipped. All organization branding in the new UI is ORRB; original names may appear in migration notes. Authentication, uploads, live route search, AI, backend policies and storage are consumer-provided services.

Native component tests mock hardware and platform adapters for deterministic verification; rendering coverage does not establish native decoding, permissions, frame-rate, screen-reader or keyboard focus correctness. Jest emitted non-fatal Animated act warnings; the Vite build emitted Expo SharedObject/SharedRef shim warnings. Both are recorded for further platform verification. No new runtime dependency is required for the eight motion patterns. Repeat npm audit after changing dependencies.

## Current white Storybook revision

See [WHITE-STORYBOOK-REFRESH.md](WHITE-STORYBOOK-REFRESH.md) for current validation and scope. The earlier verification entries above remain historical.
