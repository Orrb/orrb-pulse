# Architecture and integration

## Dependency direction

`pulse-designkit ← pulse-icons ← pulse ← pulse-rides / pulse-charts ← Storybook`. Pulse also depends directly on designkit; icons are usable independently of Pulse. No package depends on an application. Expo platform modules are explicit peers. Package code is TypeScript/React Native; the web Storybook uses the official React Native Web/Vite framework. Build produces JS and declaration files; Metro uses TS sources when resolving react-native exports.

## Storybook only

The Expo native entry mounts Storybook directly. The real browser Storybook manager uses the same CSF story sources and typed fixtures with lazy story chunks. Generated component API metadata and usage examples are served locally; internal implementation files are not published by Storybook. No duplicate application showcase is maintained.

## Motion

MotionPressable, MotionCollapse, MotionEntrance and shared motion-value/selection hooks centralize short, interruption-safe interaction transitions. The eight named patterns are inherited by the corresponding shared components. See [motion guidance](MOTION.md). Native modal and direct-manipulation behavior stay platform appropriate.

## Themes

Use independent `colorMode` (light, dark, system) and `visualStyle` (standard, glass). The provider resolves semantic contrast and optional accent, accepts reduced-motion and reduced-transparency overrides, and observes supported OS settings. Surface uses Expo BlurView with additional tint and border; iOS/web blur and experimental Android blur require real device verification. Reduced transparency uses opaque surfaces. Do not blur every nested node; group related content under one Surface where practical. Tokens include semantic foreground/background, spacing, typography, radii, touch minimum, elevation, motion and icons. Action colors use a contrasting foreground. Apply theme tokens rather than importing raw palettes into application widgets.

## Shared patterns

- Buttons are disabled during loading. The consumer sets loading immediately and owns async state, submit deduplication, permission checks and retries.
- Inputs accept native properties; pass user-facing labels, validation errors, value/onChange and localization from the app. PIN/password fields use separate semantics from login OTP.
- Button-triggered selection menus reveal inline beneath the trigger, constrained to a scrollable region and dismissible through the trigger or selection. Larger dedicated modal sheets retain explicit close actions; native back invokes onRequestClose.
- Lists use FlatList/SectionList, with accessible reorder and swipe actions. For very large data sets ensure stable keys and pagination.
- Native permission actions are initiated by direct user interactions. A location request is foreground-only. MapContainer requires an injected MapAdapter; RoutePreview is schematic, not navigation.
- Camera and local file pickers return references to the consumer, not uploading by themselves. FileUploader delegates transfer to caller; never assume successful upload from a selection.
- Shared charts are SVGs with text accessibility labels; for meaningful data expose a readable table alternative. Charts are display-only, not financial calculations.

## ORRB application contracts

Ride objects are display models, not business entities. Supply authorized, validated values from your API. Backend/application owns identity verification, availability and seat-locking, route provider/search and distance, costing, payment processing, recurring ride schedule, group membership, report handling and emergency actions. Ride request must not be confused with driver acceptance.

Pickup PIN: backend assigns a reusable default and permits authorized updates. The UI masks by default, does not generate a default in the library, differentiates pickup PIN from SMS OTP and leaves server rate limits and secure storage to the consuming app. Sensitive values must never be sent to logs or analytics. A production app should implement platform-specific screenshot/screen-recording prevention for PIN screens.

Vehicle insurance is optional in components. Organization verification and private commute groups are presentation-only; no separate community platform is implemented.

## Contribution

Create a typed component using shared primitives and a meaningful public API. Add a documented use case, theme examples and accessibility states; keep the public name in the generated inventory. Run npm run validate, format checks, and the native device test checklist.

## Native gesture and media catalogue

DraggableItem and PinchToZoom use React Native PanResponder, constrained movement and accessible controls; ImageCropper uses Expo ImageManipulator and VideoPreview uses Expo Video. The image crop computes image-pixel coordinates from the preview selection. Native Storybook uses the same packages as the application and generated stories from the shared export manifest. Component render tests consume the same fixture generator, with native adapters mocked for deterministic checks.
