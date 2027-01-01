# 035 — OrganizationVerificationBadge

Organization-named lifecycle status using the same shared verification mapping as identity.

## Usage

```tsx
<OrganizationVerificationBadge name="ORRB Corporate" status="pending" />
```

## Accessibility and integration

Legacy name-only usage means verified, retained for compatibility; new callers must pass backend status. Unknown runtime status is nonverified.

## Storybook

Dedicated Docs page with isolated props, focused variants, usage snippets, API and complete source. Use compact device presets and language, motion and theme controls. See the combined release review for verification limits.
