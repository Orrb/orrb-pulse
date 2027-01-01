# Reference expansion

This release preserves the existing React Native-first ORRB implementation and the white Storybook documentation interface. The supplied reference is used for inventory and workflow inspiration, not copied source, artwork, or a pixel-identical interface.

## Independent icon package

Import icons from `@orrb/pulse-icons`. It has no dependency on the Pulse UI package. The package includes all 502 named stroke-icon exports from the supplied reference inventory, a common typed renderer and 26 core semantic icons. Existing `@orrb/pulse` icon imports are backward-compatible. The Hugeicons free glyphs are MIT-licensed; custom names without matching free glyphs use documented semantic alternatives. The searchable catalogue displays the actual import and usage.

New semantic substitutions:

- `ApqrIcon` → `FileValidationIcon`
- `BindDocumentIcon` → `FileVerifiedIcon`
- `CancelIcon` → `Cancel01Icon`
- `DashIcon` → `MinusSignIcon`
- `DesignLifecycleIcon` → `WorkflowCircle04Icon`
- `DraftIcon` → `FileEditIcon`
- `ExceptionLifecycleIcon` → `AlertCircleIcon`
- `ExecutionLifecycleIcon` → `PlaySquareIcon`
- `GatewayIcon` → `FlowConnectionIcon`
- `IconButtonIcon` → `ComponentIcon`
- `IcpvIcon` → `ComputerChartUpIcon`
- `InTransferIcon` → `ArrowDataTransferHorizontalIcon`
- `IopsIcon` → `ComputerActivityIcon`
- `OpenTheReviewTaskIcon` → `TaskDone01Icon`
- `ProjectLifecycleIcon` → `WorkflowCircle05Icon`
- `RiskFrameworkIcon` → `ShieldCheckIcon`
- `WithdrawnIcon` → `UndoIcon`

## Expanded component catalogue

578 public documented component names, including intentional aliases. 46 new documented names in this expansion. The reference web component exports were compared by name; remaining non-component/unmapped entries are listed in the JSON audit. Native TaskListItem and GanttChartV2 are also included.

New UI names: AnnotationOptionsPanel, AsyncState, AttachmentModal, AttachmentPreview, AudioCaptureModal, AudioModal, AudioOptions, AudioPlayer, BatchActionBar, CameraToolbarActions, CaptureEmptyState, CommandPalette, CopyableField, DeviceSettingsMenu, EditActions, ErrorSummary, EvidenceEditor, EvidenceFloatingPanel, EvidenceModal, EvidencePanel, EvidenceUploadToolbar, EvidenceUploadV2, ExpandCollapseSection, FilterBar, GanttChartV2, ImageAnnotator, KPI, LinkModal, MarkupPanel, MarkupStage, MarkupTimeline, RequestAccess, RowTools, ScreenshotModal, ScreenshotOptions, ScreenshotToolbarActions, SnapshotModal, TagInput, TaskListItem, TaskSwitcher, ToolPicker, TreeViewNodeTooltip, UploadAttachmentModal, VideoModal, VideoOptions, ZoomControls.

## Integration contracts

- Evidence and capture UI is composed from existing attachment, picker, modal and playback primitives. Recording/screen-capture operations use explicit host callbacks; permissions and persistence are application responsibilities. AudioPlayer is a transport UI, not a native audio engine.
- Markup keeps original media untouched and emits normalized annotation coordinates and metadata. It supports pin, note and issue markers; it is not a freehand drawing engine or a pixel-perfect image editor.
- GanttChartV2 renders numeric task intervals with accessible labels and selection callbacks. It does not implement dependency scheduling.
- RequestAccess, command selection, batch actions and similar controls invoke application callbacks, not backend services.
- Every public component has a generated live fixture, control metadata, copyable usage and variants when relevant. Generated examples are intentionally illustrative; replace callbacks with application behavior and validate physical-device capabilities separately.
- Earlier verification reports describe earlier releases and are retained for historical context.

See `reference-expansion.json` for the export audit.

## Verification

- 578 documented component names; 2,222 generated stories and 20 dedicated stories (2,242 stories total), plus 580 Docs entries in the browser index.
- 185 reference web UI exports match public ORRB component names; the remaining 14 reference exports in the component folders are constants, utilities or hooks, not missing UI components.
- All 502 named icons are present, including 143 added reference names.
- TypeScript package and playground checks, lint, 22 unit tests and 4,499 component tests passed. Browser Storybook production build, seven mobile Chromium end-to-end tests, export checks and Prettier checks passed. Existing non-fatal Expo web build shim and React animation test warnings remain. Physical Android/iOS device tests and device recording integrations have not been performed.
- A source-only archive includes generated docs, fixtures, package sources, tests and the lockfile; dependencies and compiled build artifacts are intentionally omitted.
