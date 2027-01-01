# Privacy and dependency audit

## Original archive

Inspection found legacy company-specific package scope, remote history, registry/configuration, CI workflows, Figma configuration, publishing scripts, Sonar configuration, Storybook configuration and enterprise assets. Text scanning for analytics/telemetry and known tracking identifiers located references in Storybook/package configurations and documentation. No original Git metadata, private registry, CI secrets, company-specific visual assets or legacy tools are bundled. The original remote was not contacted or modified. No legacy code copied verbatim.

## Output repository

- No analytics, ad SDK, session recording, tracking pixel, remote telemetry endpoint or credential is implemented in the shipping source.
- Expo CLI can emit optional diagnostics; start/build commands should be run with EXPO_NO_TELEMETRY=1 (CI sets this).
- No automatic publishing, Chromatic uploads or externally hosted screenshots.
- Local user-driven communication/media/location adapters do not transmit data automatically. Native share uses the OS share sheet; permissions are explicitly requested; consumers own privacy notices and consent.
- Avoid pasting production PINs or keys into the showcase. Sample PIN and identity are fictitious.
- Scope: static inspection of repository files and npm package metadata. It is not a dynamic network traffic audit or independent security certification.

## Dependency findings

The initial release reported 13 advisories (5 high, 8 moderate); both subsequent releases remediate those findings. After dependency remediation, both `npm audit --omit=dev` and `npm audit` report zero vulnerabilities. See audit-summary.json for the audit counts and pinned mitigations. The native bundle checks passed with the Metro image-size compatibility patch. Re-run the audit on every install or dependency upgrade; actual device verification and independent security review remain required before production. Storybook launch scripts and the browser configuration disable optional Storybook telemetry and Expo diagnostics; no external analytics or recording service is integrated.
