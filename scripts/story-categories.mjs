// Classify by use, not by the shared implementation filename.
// The legacy ID remains stable even when sidebar titles change.
export function legacyTitle(rec) {
  if (rec.name === "Icon") return "Atoms/icons/Icon";
  if (rec.name === "ReferenceIcon")
    return "Atoms/reference icons/ReferenceIcon";
  const relocated = {
    Accordion: "components/display.tsx",
    Button: "components/actions.tsx",
    IconButton: "components/actions.tsx",
    Avatar: "components/display.tsx",
    Badge: "components/display.tsx",
    Chip: "components/display.tsx",
    Slider: "components/inputs.tsx",
    RangeSlider: "components/inputs.tsx",
    RadioButton: "components/inputs.tsx",
    Counter: "components/inputs.tsx",
    TextInput: "components/inputs.tsx",
    Checkbox: "components/inputs.tsx",
  };
  const file = relocated[rec.name] ?? rec.file;
  const root =
    rec.pkg === "charts"
      ? "Charts"
      : rec.pkg === "ride-components"
        ? file.endsWith("templates.tsx")
          ? "Templates"
          : "Rides"
        : /actions|icons/.test(file)
          ? "Atoms"
          : /foundations|\/theme\.tsx$|\/motion\.tsx$/.test(file)
            ? "Foundations"
            : /inputs|display|scheduling/.test(file)
              ? "Molecules"
              : /media|interactions|overlays|navigation/.test(file)
                ? "Mobile"
                : "Organisms";
  return [
    root,
    ...(rec.pkg === "pulse"
      ? [
          file
            .split("/")
            .at(-1)
            .replace(/\.tsx$/, "")
            .replaceAll("-", " "),
        ]
      : []),
    rec.name,
  ].join("/");
}
const groups = [
  [
    "Organisms/Evidence",
    "AttachmentPreview AttachmentModal UploadAttachmentModal EvidencePanel EvidenceFloatingPanel EvidenceModal EvidenceUploadV2 EvidenceUploadToolbar EvidenceEditor CaptureEmptyState",
  ],
  [
    "Media & location/Capture",
    "AudioCaptureModal AudioModal AudioOptions AudioPlayer CameraToolbarActions DeviceSettingsMenu ScreenshotModal ScreenshotOptions ScreenshotToolbarActions SnapshotModal VideoModal VideoOptions",
  ],
  [
    "Media & location/Annotation",
    "AnnotationOptionsPanel EditActions ImageAnnotator MarkupPanel MarkupStage MarkupTimeline ToolPicker ZoomControls",
  ],
  [
    "Organisms/Reusable patterns",
    "CommandPalette TagInput BatchActionBar ErrorSummary FilterBar AsyncState CopyableField LinkModal RequestAccess RowTools TaskSwitcher TreeViewNodeTooltip TaskListItem",
  ],
  ["Molecules/Disclosure", "ExpandCollapseSection"],
  [
    "Molecules/Cards",
    "KPI SectionCard CardSkeleton CardBody CardDescription CardDivider CardFooter CardMedia CardMetadata CardTitle",
  ],
  [
    "Layouts/Structure",
    "AbsoluteContainer AspectRatioContainer Box Column Container Flex Grid HStack KeyboardAwareContainer ResponsiveContainer Row SafeAreaContainer Screen ScreenContainer ScrollContainer Spacer Stack View VStack StickyContainer Section PageBodyContentPanel CustomStyleWrapper Canvas Region",
  ],
  [
    "Layouts/Surfaces",
    "Surface GlassSurface Overlay Backdrop Card Portal FullScreenOverlay",
  ],
  [
    "Foundations/Theme",
    "PulseThemeProvider ThemeProvider PulseNativeThemeProvider CssBaseline",
  ],
  [
    "Foundations/Motion",
    "MotionCollapse MotionEntrance MotionPressable ScreenTransition",
  ],
  [
    "Atoms/Typography",
    "Caption CurrencyText ErrorText ExpandableText Heading HelperText HighlightedText Label NumericText Paragraph Text TruncatedText Typography WrapperLabel FormLabel Link",
  ],
  [
    "Atoms/Identity & status",
    "Avatar Badge Chip FilterChip StatusBadge StatusChip StatusIndicator Status NavigationBadge Marker",
  ],
  [
    "Atoms/Form controls",
    "Checkbox Radio RadioButton Switch Slider RangeSlider TextInput TextArea TextField Textbox InputAdornment CharacterCounter ColorSelector Counter RatingInput",
  ],
  [
    "Atoms/Actions",
    "AdornmentButton Arrow Button ActionButton BackButton CloseButton CopyButton ExtendedFloatingActionButton FavoriteButton FloatingActionButton GradientButton HoldToConfirmButton IconButton LoadingButton ShareButton ToggleButton",
  ],
  ["Icons", "Icon IconCatalogue ReferenceIcon"],
  ["Atoms/Decorations", "Divider Highlighter HighLighter"],
  [
    "Molecules/Forms",
    "AutoComplete AutoCompleteWithActionButton CheckboxCard CheckboxGroup CurrencyInput Fieldset FormControl FormControlLabel FormField FormGroup FormSection InlineEdit MaskedInput NumericInput OTPInput PasswordInput PhoneNumber PhoneNumberInput PINInput RadioCard RadioGroup Search SearchInput SegmentedControl Select SelectWithActionButton MultiSelect SliderWithLabel StepperInput SwitchWithLabel ValidationMessage CountryCodePicker",
  ],
  [
    "Molecules/Disclosure",
    "Accordion AccordionGroup CollapsibleContainer ExpandableContainer ExpandableList ExpandCollapse",
  ],
  [
    "Molecules/Actions",
    "ButtonGroup ToggleButtonGroup StyledButtonGroup CanvasActions SplitButton TallyCounter ZoomControl ZoomSelect",
  ],
  [
    "Molecules/Cards",
    "AvatarGroup AvatarSplitGroup InformationCard SummaryCard StatisticCard KPICard ProgressCard StatusCard SelectionCard MobileDataCard EventCard VersionCard WorkspaceCard FeatureIntro",
  ],
  [
    "Molecules/Lists",
    "DescriptionList KeyValueList List ListItem SectionList VirtualizedList InfiniteScroll Timeline ActivityFeed ReorderableList DraggableListItem SuggestionGroup SuggestionItem Carousel CarouselPagination SwipeableCarousel",
  ],
  [
    "Molecules/Overlays",
    "ActionSheet AlertDialog BottomSheet ConfirmationDialog ContextMenu Dropdown DropdownMenu FilterSheet FloatingMenu FullScreenBottomSheet FullScreenDialog Modal SelectionSheet Tooltip Popper Popover DraggableBottomSheet Flyout ModalFloatingPanel",
  ],
  [
    "Molecules/Scheduling",
    "AvailabilitySelector Calendar CalendarStrip Countdown DatePicker DateRangePicker DateTimePicker DurationPicker MonthView RecurrenceSelector TimePicker TimeRangePicker TimeSlotPicker WeekdaySelector WeekView ScheduleCard ScheduleTimeline",
  ],
  [
    "Feedback",
    "ActivityIndicator Banner EmptyState ErrorBoundary ErrorState InlineAlert LinearProgress Loader MaintenanceState NetworkStatus Notification OfflineState PermissionState RetryState Skeleton Snackbar SuccessState Toast UpdateAvailableState WarningState Progressbar ProgressbarWithLabel LinearProgressWithLabel Shimmer EmptyRecord PageNotFound FlyoutErrorBoundary PullToRefresh UploadProgress",
  ],
  [
    "Navigation",
    "AppBar BottomNavigation FloatingTabBar LargeTitleHeader NavigationHeader NavigationRail ProgressStepper ScrollableTabs Stepper StickyFooter StickyHeader Tabs TabView Tab CustomTabPanel AdaptiveMenu Breadcrumbs BreadcrumbLegendsPanel Drawer Menu MenuItem NavigationDrawer Header Footer LeftNav SideNav NavigationBar CollapsibleHeader",
  ],
  [
    "Molecules/Gestures",
    "GestureSurface LongPressAction PressableSurface SwipeableCard SwipeableListItem SwipeableRow SwipeAction SwipeToConfirm DraggableItem",
  ],
  [
    "Media & location/Media",
    "ImageGallery ImageViewer MediaPreview PhotoGallery SwipeableCarousel AttachmentCard AttachmentList CameraPicker DocumentPicker FileUploader FullScreenImageViewer ImagePicker ProfilePhotoPicker DocumentPreview RichTextViewer ZoomableImage ImageCropper PinchToZoom VideoPreview AttachmentPreviewModal Attachments DocumentRenderer UploadFileList FileTypeIcon",
  ],
  [
    "Media & location/Location",
    "AddressCard CurrentLocationButton DistanceIndicator EstimatedArrivalIndicator LocationPermissionState LocationPicker LocationSearch MapBottomSheet MapContainer RouteSummary SavedLocationCard DriverLocationMarker DropOffMarker MapControls MapMarker PickupMarker RoutePolyline RoutePreview WaypointMarker",
  ],
  [
    "Organisms/Data",
    "MobileDataTable CustomRowExpandByCell DataGrid DataGridToolbar DataGridWidget DataGridComparison MRTGrid Pagination SelectWithCRUD SelectWithDataGrid StatusFilterBar Table TransferList TreeView MetaData",
  ],
  [
    "Organisms/Workflows",
    "AuditTrailComparison EvidenceFlyout ElectronicDataCapture EvidenceAndAttachments EvidenceUpload EvidenceUploadBar ElectronicSignature ElectonicSignature Login RichTextEditor SmartCapture TaskList TransferTasks Workflow RolesAndUser Configuration AIFormBuilder",
  ],
];
const byName = new Map(
  groups.flatMap(([category, names]) =>
    names.split(" ").map((name) => [name, category]),
  ),
);
function rideGroup(name) {
  if (/Payment|Fare|Cost|Savings|Expense|Receipt|PerSeat/.test(name))
    return "Fares & payments";
  if (
    /Verified|Verification|Safety|Emergency|Report|Trusted|Privacy|Identity|PIN|Masked/.test(
      name,
    )
  )
    return "Safety & verification";
  if (/Message|Conversation|Notification|Mention|Contact/.test(name))
    return "Communication";
  if (
    /Vehicle|DriverProfile|DriverRating|PassengerProfile|PassengerRating|ProfileCompletion|Reliability/.test(
      name,
    )
  )
    return "People & vehicles";
  if (/Schedule|Recurring|Weekly|Commute|Frequency/.test(name))
    return "Scheduling";
  if (/Route|Pickup|DropOff|Search|Match|Nearby|Recommended|Filter/.test(name))
    return "Discovery & routes";
  return "Ride management";
}
export function storyTitle(rec) {
  let category;
  if (rec.pkg === "charts") category = "Charts";
  else if (rec.pkg === "ride-components")
    category = rec.file.endsWith("templates.tsx")
      ? "Templates"
      : "Domain components/" + rideGroup(rec.name);
  else category = byName.get(rec.name) ?? "Organisms/Application patterns";
  if (category.startsWith("Atoms/") && rec.kind?.startsWith("shared alias"))
    category = "Atoms/Compatibility";
  return (
    category + "/" + (rec.name === "IconCatalogue" ? "Icon Gallery" : rec.name)
  );
}
export const storySlug = (title) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
