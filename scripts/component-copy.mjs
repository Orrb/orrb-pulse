// Component-specific summaries for common primitives and composed patterns.
// For other components, use their own JSDoc or an API-grounded summary.
const copy = {
  AttachmentPreview:
    "Renders an attachment with a native image/video preview, text fallback or application-provided document renderer.",
  AttachmentModal:
    "Displays a list of attachments in a focused dialog with optional editing.",
  UploadAttachmentModal:
    "Opens a focused dialog for adding documents, photos and camera evidence.",
  EvidencePanel:
    "Displays and manages a bounded list of evidence attachments, with a read-only mode.",
  EvidenceModal:
    "Displays evidence files in a focused modal using the same evidence panel.",
  EvidenceFloatingPanel:
    "Displays evidence in a bottom sheet while preserving the underlying task context.",
  EvidenceUploadV2:
    "Collects evidence from native pickers, prevents exceeding the file limit, and reports picker errors.",
  EvidenceUploadToolbar:
    "Offers configurable camera, gallery and document picker actions; receives picked files through a callback.",
  EvidenceEditor:
    "Previews a selected attachment and edits a separate evidence note without altering the original file.",
  CaptureEmptyState:
    "Provides an empty evidence state with an optional add action.",
  AudioPlayer:
    "Displays playback position and provides play, pause and seek controls for a caller-provided audio engine.",
  AudioModal: "Hosts the audio transport controls in a focused preview dialog.",
  AudioOptions:
    "Selects an audio capture source; the capture adapter owns recording and permissions.",
  VideoOptions:
    "Selects a video capture source for the application\u2019s recording adapter.",
  ScreenshotOptions:
    "Selects the screen capture area for a host-provided screenshot operation.",
  DeviceSettingsMenu:
    "Selects from the devices provided by the host application.",
  CameraToolbarActions:
    "Groups capture and cancel actions with busy and disabled states.",
  ScreenshotToolbarActions:
    "Groups screenshot capture and cancel actions with busy and disabled states.",
  AudioCaptureModal:
    "Presents audio source choice and recording controls; connect host callbacks to capture audio.",
  VideoModal:
    "Displays an existing video or source selection and host recording controls.",
  ScreenshotModal:
    "Selects a screenshot area and invokes the host capture callback.",
  SnapshotModal:
    "Opens a focused native camera picker and emits the captured attachment.",
  AnnotationOptionsPanel:
    "Selects a marker type and sets the label for the next annotation.",
  ToolPicker: "Selects a pin, note or issue annotation tool.",
  MarkupStage:
    "Displays an image or blank canvas with normalized marker locations, selection and a keyboard-accessible center-marker action.",
  MarkupPanel: "Displays annotations with selection and optional removal.",
  MarkupTimeline:
    "Displays application-provided annotation history; does not persist audit events.",
  ImageAnnotator:
    "Combines marker placement, label editing, selection, removal and zoom without modifying the original image.",
  EditActions:
    "Groups undo, redo and save actions, enabling them only when host callbacks and availability allow.",
  ZoomControls:
    "Provides bounded zoom adjustments and reset with optional controlled state.",
  LinkModal: "Validates an HTTP(S) URL and emits it to the application.",
  RequestAccess:
    "Collects an access-request reason and exposes submission and failure states.",
  RowTools:
    "Displays typed, configurable row actions with disabled and destructive states.",
  TaskSwitcher:
    "Allows selection from a list of tasks with supporting details.",
  TreeViewNodeTooltip:
    "Displays contextual node metadata and its hierarchy path; use inside a tooltip or contextual surface.",
  TaskListItem:
    "Displays task completion status and exposes a complete/reopen action.",
  CommandPalette:
    "Filters application commands and emits the selected command identifier.",
  TagInput: "Creates and removes bounded, case-insensitively unique text tags.",
  BatchActionBar:
    "Displays the current selection count and enables batch actions when records are selected.",
  ErrorSummary:
    "Displays grouped validation errors with optional navigation callbacks.",
  FilterBar: "Presents a reusable single-choice filter group.",
  AsyncState:
    "Displays the ready, loading, empty or error state of a host-managed operation.",
  CopyableField:
    "Copies a value through the device clipboard and displays the result.",
  GanttChartV2:
    "Displays task time intervals and completion percentages with accessible labels and optional selection.",
  Avatar:
    "Represents a person or organisation with an image, initials fallback and optional status badge.",
  Badge:
    "Compact count or status indicator attached to text, icons or another element.",
  Chip: "Compact label for categories, selections and status.",
  FilterChip: "Selectable filter label for refining visible data.",
  StatusBadge: "Communicates a semantic status using a short label.",
  Icon: "Displays a named icon from the Pulse icon set.",
  IconButton: "Triggers an action with an icon and accessible label.",
  Checkbox:
    "Selects an independent option with checked, unchecked and mixed states.",
  RadioButton: "Represents one choice in a mutually exclusive set.",
  RadioGroup:
    "Presents mutually exclusive choices with a shared selected value.",
  Switch: "Toggles a binary preference or setting.",
  TextInput:
    "Accepts text with an optional visible label, leading or trailing content, helper text and validation.",
  TextArea: "Accepts multiline text for notes, instructions or comments.",
  SearchInput: "Accepts a search query with an optional clear affordance.",
  PasswordInput: "Accepts password text with an optional visibility control.",
  NumericInput: "Accepts numeric input using a numeric keyboard.",
  CurrencyInput: "Accepts monetary input with a currency label.",
  OTPInput: "Accepts a short one-time verification code.",
  PINInput: "Accepts a personal identification code.",
  Slider: "Selects a numeric value along a bounded range.",
  RangeSlider: "Selects lower and upper values within one bounded range.",
  Counter: "Adjusts a numeric quantity with increment and decrement actions.",
  SegmentedControl:
    "Switches between labelled options in a compact horizontal control.",
  AutoComplete: "Suggests matching choices while the user enters text.",
  Select: "Opens a list of choices from which the user can select an option.",
  MultiSelect: "Presents multiple selectable choices.",
  Dropdown: "Displays available choices in a compact selection control.",
  FormField: "Groups a field label, input content and validation message.",
  FormSection: "Groups related fields beneath a section title.",
  Card: "Groups related content in one bounded surface.",
  AccordionGroup: "Displays a group of independent expandable sections.",
  List: "Renders a scrollable collection from data using native list rendering.",
  ListItem:
    "Displays a row of content with optional supporting details and actions.",
  SectionList: "Renders collections organised into labelled sections.",
  KeyValueList: "Displays labelled values for compact details and summaries.",
  Timeline: "Displays ordered events or activity milestones.",
  Carousel: "Displays a horizontally browsable collection of content.",
  BottomSheet:
    "Shows contextual content or actions from the bottom of the screen.",
  Modal: "Shows focused content above the current screen.",
  ConfirmationDialog: "Requests confirmation before completing an action.",
  Tooltip: "Displays short supporting information for a control.",
  Toast: "Displays brief status feedback after an action.",
  Snackbar: "Displays transient feedback with an optional user action.",
  Skeleton: "Reserves content space while the real content loads.",
  EmptyState: "Explains an empty result and can provide a next action.",
  ErrorState:
    "Communicates an unsuccessful operation and an optional recovery action.",
  Loader: "Indicates an operation is still in progress.",
  LinearProgress: "Visualises completion progress along a horizontal track.",
  NetworkStatus: "Communicates current network availability.",
  Tabs: "Switches between peer content sections.",
  BottomNavigation: "Provides access to the primary mobile destinations.",
  AppBar: "Provides a top-level screen heading and actions.",
  Stepper: "Represents progress through an ordered workflow.",
  Calendar: "Displays a calendar for browsing and selecting dates.",
  DatePicker: "Selects a single date.",
  DateRangePicker: "Selects start and end dates.",
  TimePicker: "Selects a time.",
  ImageGallery: "Displays a browsable collection of images.",
  ImagePicker:
    "Lets the user choose an image through the supported device picker.",
  DocumentPicker:
    "Lets the user select a document using the supported device picker.",
  MapContainer: "Provides a container for map content and related overlays.",
  RouteSummary:
    "Summarises a planned route using supplied locations and trip details.",
  DataGrid:
    "Displays structured records in a grid using supplied columns and data.",
  Table: "Displays tabular records with labelled columns.",
  Pagination: "Navigates a collection one page at a time.",
  RideOfferCard:
    "Summarises an available ride with trip, fare and driver details and booking actions.",
  RideMatchCard:
    "Presents a matched ride using the supplied route and offer details.",
  RideRequestCard:
    "Displays a passenger ride request and available response actions.",
  FareBreakdown:
    "Displays calculated fare line items and the total supplied by the application.",
  RideStatusTracker:
    "Displays trip progress using supplied status information.",
  PickupPINDisplay:
    "Displays a pickup verification PIN using the supplied code.",
  RideSafetyStatus:
    "Communicates ride safety status from supplied information.",
  VehicleCard: "Summarises vehicle information supplied by the application.",
};
export function componentSummary(name, kind, api, jsDoc) {
  if (kind.startsWith("shared alias:"))
    return (
      "Compatibility name for " +
      kind.split(": ")[1] +
      ". Uses the shared component implementation."
    );
  if (copy[name]) return copy[name];
  if (jsDoc) return jsDoc.trim().split("\n\n")[0];
  const contentProps = api
    .filter(
      (p) =>
        !/^on[A-Z]/.test(p.name) &&
        /^(title|label|description|items|data|options|value|status|steps|records|ride|source|children|fields|columns|widgets)$/.test(
          p.name,
        ),
    )
    .map((p) => p.name);
  const readable = name
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/([A-Z])([A-Z][a-z])/g, "$1 $2");
  return contentProps.length
    ? readable +
        " using the supplied " +
        contentProps.slice(0, 4).join(", ") +
        "."
    : "";
}
