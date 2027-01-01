# Reference repository migration — ORRB Pulse 0.4.0

Inspected the supplied source ZIP locally. 154 of 154 public component entries across the web Pulse, native kit and chart entry points resolve to a named ORRB component. Duplicate entries across source packages are counted separately. This is named surface coverage, not drop-in browser API parity. The reference archive is not shipped.

| Source entry point | Public component entries |
| ------------------ | -----------------------: |
| Web Pulse          |                      123 |
| Native kit         |                       17 |
| Charts             |                       14 |

## Public component mapping

| Reference surface | Component                    | ORRB implementation          | Reuse                             |
| ----------------- | ---------------------------- | ---------------------------- | --------------------------------- |
| Web Pulse         | AdaptiveMenu                 | AdaptiveMenu                 | implementation                    |
| Web Pulse         | Arrow                        | Arrow                        | implementation                    |
| Web Pulse         | Avatar                       | Avatar                       | implementation                    |
| Web Pulse         | Backdrop                     | Backdrop                     | implementation                    |
| Web Pulse         | Badge                        | Badge                        | implementation                    |
| Web Pulse         | Box                          | Box                          | implementation                    |
| Web Pulse         | Button                       | Button                       | implementation                    |
| Web Pulse         | Checkbox                     | Checkbox                     | implementation                    |
| Web Pulse         | GradientButton               | GradientButton               | implementation                    |
| Web Pulse         | Chip                         | Chip                         | implementation                    |
| Web Pulse         | CloseButton                  | CloseButton                  | implementation                    |
| Web Pulse         | CssBaseline                  | CssBaseline                  | implementation                    |
| Web Pulse         | Divider                      | Divider                      | implementation                    |
| Web Pulse         | ExpandCollapse               | ExpandCollapse               | implementation                    |
| Web Pulse         | FormControl                  | FormControl                  | implementation                    |
| Web Pulse         | FormControlLabel             | FormControlLabel             | implementation                    |
| Web Pulse         | FormLabel                    | FormLabel                    | shared alias: Label               |
| Web Pulse         | Grid                         | Grid                         | implementation                    |
| Web Pulse         | HelperText                   | HelperText                   | shared alias: Caption             |
| Web Pulse         | IconButton                   | IconButton                   | implementation                    |
| Web Pulse         | InlineEdit                   | InlineEdit                   | implementation                    |
| Web Pulse         | LinearProgress               | LinearProgress               | implementation                    |
| Web Pulse         | Link                         | Link                         | implementation                    |
| Web Pulse         | ListItem                     | ListItem                     | implementation                    |
| Web Pulse         | Loader                       | Loader                       | implementation                    |
| Web Pulse         | Marker                       | Marker                       | implementation                    |
| Web Pulse         | Menu                         | Menu                         | shared alias: AdaptiveMenu        |
| Web Pulse         | MenuItem                     | MenuItem                     | implementation                    |
| Web Pulse         | Radio                        | Radio                        | shared alias: RadioButton         |
| Web Pulse         | Region                       | Region                       | shared alias: Box                 |
| Web Pulse         | Slider                       | Slider                       | implementation                    |
| Web Pulse         | Stack                        | Stack                        | implementation                    |
| Web Pulse         | Tab                          | Tab                          | implementation                    |
| Web Pulse         | Switch                       | Switch                       | implementation                    |
| Web Pulse         | TextArea                     | TextArea                     | implementation                    |
| Web Pulse         | TextField                    | TextField                    | implementation                    |
| Web Pulse         | ThemeProvider                | ThemeProvider                | implementation                    |
| Web Pulse         | ToggleButton                 | ToggleButton                 | implementation                    |
| Web Pulse         | Typography                   | Typography                   | shared alias: Text                |
| Web Pulse         | List                         | List                         | implementation                    |
| Web Pulse         | Accordion                    | Accordion                    | implementation                    |
| Web Pulse         | AccordionGroup               | AccordionGroup               | implementation                    |
| Web Pulse         | AutoComplete                 | AutoComplete                 | implementation                    |
| Web Pulse         | AutoCompleteWithActionButton | AutoCompleteWithActionButton | implementation                    |
| Web Pulse         | AvatarGroup                  | AvatarGroup                  | implementation                    |
| Web Pulse         | Breadcrumbs                  | Breadcrumbs                  | implementation                    |
| Web Pulse         | ButtonGroup                  | ButtonGroup                  | implementation                    |
| Web Pulse         | Calendar                     | Calendar                     | implementation                    |
| Web Pulse         | CanvasActions                | CanvasActions                | implementation                    |
| Web Pulse         | Carousel                     | Carousel                     | implementation                    |
| Web Pulse         | CarouselPagination           | CarouselPagination           | implementation                    |
| Web Pulse         | CheckboxGroup                | CheckboxGroup                | implementation                    |
| Web Pulse         | CodeSnippet                  | CodeSnippet                  | implementation                    |
| Web Pulse         | ColorSelector                | ColorSelector                | implementation                    |
| Web Pulse         | CustomTabPanel               | CustomTabPanel               | implementation                    |
| Web Pulse         | DataGridToolbar              | DataGridToolbar              | implementation                    |
| Web Pulse         | DatePicker                   | DatePicker                   | implementation                    |
| Web Pulse         | DateTimePicker               | DateTimePicker               | implementation                    |
| Web Pulse         | EventCard                    | EventCard                    | implementation                    |
| Web Pulse         | Fieldset                     | Fieldset                     | shared alias: FormSection         |
| Web Pulse         | FileUploader                 | FileUploader                 | implementation                    |
| Web Pulse         | Highlighter                  | Highlighter                  | implementation                    |
| Web Pulse         | LinearProgressWithLabel      | LinearProgressWithLabel      | implementation                    |
| Web Pulse         | Modal                        | Modal                        | implementation                    |
| Web Pulse         | ModalFloatingPanel           | ModalFloatingPanel           | shared alias: Popper              |
| Web Pulse         | NavigationRail               | NavigationRail               | implementation                    |
| Web Pulse         | Notification                 | Notification                 | implementation                    |
| Web Pulse         | Pagination                   | Pagination                   | implementation                    |
| Web Pulse         | PhoneNumber                  | PhoneNumber                  | shared alias: PhoneNumberInput    |
| Web Pulse         | Popover                      | Popover                      | implementation                    |
| Web Pulse         | Popper                       | Popper                       | implementation                    |
| Web Pulse         | RadioGroup                   | RadioGroup                   | implementation                    |
| Web Pulse         | RichTextViewer               | RichTextViewer               | implementation                    |
| Web Pulse         | RichTextEditor               | RichTextEditor               | implementation                    |
| Web Pulse         | Search                       | Search                       | shared alias: SearchInput         |
| Web Pulse         | Select                       | Select                       | implementation                    |
| Web Pulse         | SelectWithActionButton       | SelectWithActionButton       | implementation                    |
| Web Pulse         | SideNav                      | SideNav                      | implementation                    |
| Web Pulse         | SliderWithLabel              | SliderWithLabel              | implementation                    |
| Web Pulse         | Status                       | Status                       | implementation                    |
| Web Pulse         | StatusChip                   | StatusChip                   | implementation                    |
| Web Pulse         | Stepper                      | Stepper                      | implementation                    |
| Web Pulse         | StyledButtonGroup            | StyledButtonGroup            | implementation                    |
| Web Pulse         | Drawer                       | Drawer                       | shared alias: Popper              |
| Web Pulse         | SwitchWithLabel              | SwitchWithLabel              | shared alias: Switch              |
| Web Pulse         | Tabs                         | Tabs                         | shared alias: SegmentedControl    |
| Web Pulse         | TallyCounter                 | TallyCounter                 | shared alias: Counter             |
| Web Pulse         | TimePicker                   | TimePicker                   | implementation                    |
| Web Pulse         | ToggleButtonGroup            | ToggleButtonGroup            | implementation                    |
| Web Pulse         | Tooltip                      | Tooltip                      | implementation                    |
| Web Pulse         | TransferList                 | TransferList                 | implementation                    |
| Web Pulse         | TreeView                     | TreeView                     | implementation                    |
| Web Pulse         | VersionCard                  | VersionCard                  | implementation                    |
| Web Pulse         | ZoomControl                  | ZoomControl                  | implementation                    |
| Web Pulse         | StatusFilterBar              | StatusFilterBar              | implementation                    |
| Web Pulse         | Footer                       | Footer                       | implementation                    |
| Web Pulse         | Header                       | Header                       | implementation                    |
| Web Pulse         | Table                        | Table                        | shared alias: DataGrid            |
| Web Pulse         | LeftNav                      | LeftNav                      | shared alias: SideNav             |
| Web Pulse         | SelectWithCRUD               | SelectWithCRUD               | implementation                    |
| Web Pulse         | SelectWithDataGrid           | SelectWithDataGrid           | implementation                    |
| Web Pulse         | MRTGrid                      | MRTGrid                      | shared alias: DataGrid            |
| Web Pulse         | FullscreenWidgetView         | FullscreenWidgetView         | implementation                    |
| Web Pulse         | ZoomSelect                   | ZoomSelect                   | implementation                    |
| Web Pulse         | FeatureIntro                 | FeatureIntro                 | implementation                    |
| Web Pulse         | DateRangePicker              | DateRangePicker              | implementation                    |
| Web Pulse         | Attachments                  | Attachments                  | implementation                    |
| Web Pulse         | Flyout                       | Flyout                       | implementation                    |
| Web Pulse         | FlyoutErrorBoundary          | FlyoutErrorBoundary          | shared alias: ErrorBoundary       |
| Web Pulse         | Login                        | Login                        | implementation                    |
| Web Pulse         | ElectonicSignature           | ElectonicSignature           | shared alias: ElectronicSignature |
| Web Pulse         | EvidenceUpload               | EvidenceUpload               | implementation                    |
| Web Pulse         | EvidenceAndAttachments       | EvidenceAndAttachments       | implementation                    |
| Web Pulse         | DocumentRenderer             | DocumentRenderer             | implementation                    |
| Web Pulse         | CustomStyleWrapper           | CustomStyleWrapper           | shared alias: Box                 |
| Web Pulse         | WrapperLabel                 | WrapperLabel                 | shared alias: FormControl         |
| Web Pulse         | UploadFileList               | UploadFileList               | shared alias: AttachmentList      |
| Web Pulse         | DataGridWidget               | DataGridWidget               | shared alias: DataGrid            |
| Web Pulse         | SmartCapture                 | SmartCapture                 | implementation                    |
| Web Pulse         | EmptyState                   | EmptyState                   | implementation                    |
| Web Pulse         | EmptyRecord                  | EmptyRecord                  | shared alias: EmptyState          |
| Web Pulse         | AttachmentPreviewModal       | AttachmentPreviewModal       | implementation                    |
| Web Pulse         | CustomRowExpandByCell        | CustomRowExpandByCell        | implementation                    |
| Native kit        | PulseNativeThemeProvider     | PulseNativeThemeProvider     | shared alias: ThemeProvider       |
| Native kit        | Button                       | Button                       | implementation                    |
| Native kit        | Chip                         | Chip                         | implementation                    |
| Native kit        | Avatar                       | Avatar                       | implementation                    |
| Native kit        | Badge                        | Badge                        | implementation                    |
| Native kit        | IconButton                   | IconButton                   | implementation                    |
| Native kit        | Switch                       | Switch                       | implementation                    |
| Native kit        | Checkbox                     | Checkbox                     | implementation                    |
| Native kit        | Textbox                      | Textbox                      | shared alias: TextField           |
| Native kit        | Link                         | Link                         | implementation                    |
| Native kit        | Typography                   | Typography                   | shared alias: Text                |
| Native kit        | Notification                 | Notification                 | implementation                    |
| Native kit        | Accordion                    | Accordion                    | implementation                    |
| Native kit        | Label                        | Label                        | implementation                    |
| Native kit        | TextArea                     | TextArea                     | implementation                    |
| Native kit        | Progressbar                  | Progressbar                  | shared alias: LinearProgress      |
| Native kit        | ListItem                     | ListItem                     | implementation                    |
| Charts            | LineChart                    | LineChart                    | implementation                    |
| Charts            | AreaChart                    | AreaChart                    | implementation                    |
| Charts            | PieChart                     | PieChart                     | implementation                    |
| Charts            | Card                         | ChartCard                    | implementation                    |
| Charts            | BarChart                     | BarChart                     | implementation                    |
| Charts            | StatusCard                   | ChartStatusCard              | implementation                    |
| Charts            | GaugeChart                   | GaugeChart                   | implementation                    |
| Charts            | RadarChart                   | RadarChart                   | implementation                    |
| Charts            | ScatterChart                 | ScatterChart                 | implementation                    |
| Charts            | HeatMap                      | HeatMap                      | implementation                    |
| Charts            | BoxPlot                      | BoxPlot                      | implementation                    |
| Charts            | Histogram                    | Histogram                    | implementation                    |
| Charts            | ScorePlot                    | ScorePlot                    | implementation                    |
| Charts            | GanttChart                   | GanttChart                   | implementation                    |

## Internal directory-level patterns

Top-level reusable layouts, forms and data patterns are migrated as mobile compositions. Internal grouping folders and desktop story/demo pages are not independent mobile runtime exports.

| Reference layer | Directory                    | Mobile pattern               | Status                                                     |
| --------------- | ---------------------------- | ---------------------------- | ---------------------------------------------------------- |
| atoms           | Avatar                       | Avatar                       | Mapped to ORRB pattern                                     |
| atoms           | Badge                        | Badge                        | Mapped to ORRB pattern                                     |
| atoms           | Button                       | Button                       | Mapped to ORRB pattern                                     |
| atoms           | Checkbox                     | Checkbox                     | Mapped to ORRB pattern                                     |
| atoms           | Chip                         | Chip                         | Mapped to ORRB pattern                                     |
| atoms           | IconButton                   | IconButton                   | Mapped to ORRB pattern                                     |
| atoms           | Label                        | Label                        | Mapped to ORRB pattern                                     |
| atoms           | Link                         | Link                         | Mapped to ORRB pattern                                     |
| atoms           | ListItem                     | ListItem                     | Mapped to ORRB pattern                                     |
| atoms           | Progressbar                  | Progressbar                  | Mapped to ORRB pattern                                     |
| atoms           | Switch                       | Switch                       | Mapped to ORRB pattern                                     |
| atoms           | TextArea                     | TextArea                     | Mapped to ORRB pattern                                     |
| atoms           | Textbox                      | Textbox                      | Mapped to ORRB pattern                                     |
| atoms           | Typography                   | Typography                   | Mapped to ORRB pattern                                     |
| molecules       | Accordion                    | Accordion                    | Mapped to ORRB pattern                                     |
| molecules       | EvidenceUploadBar            | EvidenceUploadBar            | Mapped to ORRB pattern                                     |
| molecules       | Flyout                       | Flyout                       | Mapped to ORRB pattern                                     |
| molecules       | Modal                        | Modal                        | Mapped to ORRB pattern                                     |
| molecules       | Notification                 | Notification                 | Mapped to ORRB pattern                                     |
| molecules       | Popper                       | Popper                       | Mapped to ORRB pattern                                     |
| molecules       | Search                       | Search                       | Mapped to ORRB pattern                                     |
| molecules       | SwitchWithLabel              | SwitchWithLabel              | Mapped to ORRB pattern                                     |
| molecules       | Tabs                         | Tabs                         | Mapped to ORRB pattern                                     |
| organisms       | Header                       | Header                       | Mapped to ORRB pattern                                     |
| organisms       | TaskList                     | TaskList                     | Mapped to ORRB pattern                                     |
| templates       | ElectronicSignature          | ElectronicSignature          | Mapped to ORRB pattern                                     |
| atoms           | AdaptiveMenu                 | AdaptiveMenu                 | Mapped to ORRB pattern                                     |
| atoms           | AdornmentButton              | AdornmentButton              | Mapped to ORRB pattern                                     |
| atoms           | Arrow                        | Arrow                        | Mapped to ORRB pattern                                     |
| atoms           | Avatar                       | Avatar                       | Mapped to ORRB pattern                                     |
| atoms           | Backdrop                     | Backdrop                     | Mapped to ORRB pattern                                     |
| atoms           | Badge                        | Badge                        | Mapped to ORRB pattern                                     |
| atoms           | Box                          | Box                          | Mapped to ORRB pattern                                     |
| atoms           | Button                       | Button                       | Mapped to ORRB pattern                                     |
| atoms           | Checkbox                     | Checkbox                     | Mapped to ORRB pattern                                     |
| atoms           | Chip                         | Chip                         | Mapped to ORRB pattern                                     |
| atoms           | Common                       | —                            | Internal grouping or demo; not a public reusable component |
| atoms           | CssBaseline                  | CssBaseline                  | Mapped to ORRB pattern                                     |
| atoms           | CustomStyleWrapper           | CustomStyleWrapper           | Mapped to ORRB pattern                                     |
| atoms           | Divider                      | Divider                      | Mapped to ORRB pattern                                     |
| atoms           | ExpandCollapse               | ExpandCollapse               | Mapped to ORRB pattern                                     |
| atoms           | FormControl                  | FormControl                  | Mapped to ORRB pattern                                     |
| atoms           | FormControlLabel             | FormControlLabel             | Mapped to ORRB pattern                                     |
| atoms           | FormLabel                    | FormLabel                    | Mapped to ORRB pattern                                     |
| atoms           | GradientButton               | GradientButton               | Mapped to ORRB pattern                                     |
| atoms           | Grid                         | Grid                         | Mapped to ORRB pattern                                     |
| atoms           | HelperText                   | HelperText                   | Mapped to ORRB pattern                                     |
| atoms           | IconButton                   | IconButton                   | Mapped to ORRB pattern                                     |
| atoms           | InlineEdit                   | InlineEdit                   | Mapped to ORRB pattern                                     |
| atoms           | Link                         | Link                         | Mapped to ORRB pattern                                     |
| atoms           | List                         | List                         | Mapped to ORRB pattern                                     |
| atoms           | ListItem                     | ListItem                     | Mapped to ORRB pattern                                     |
| atoms           | Loader                       | Loader                       | Mapped to ORRB pattern                                     |
| atoms           | Marker                       | Marker                       | Mapped to ORRB pattern                                     |
| atoms           | Menu                         | Menu                         | Mapped to ORRB pattern                                     |
| atoms           | MenuItem                     | MenuItem                     | Mapped to ORRB pattern                                     |
| atoms           | Progressbar                  | Progressbar                  | Mapped to ORRB pattern                                     |
| atoms           | Radio                        | Radio                        | Mapped to ORRB pattern                                     |
| atoms           | Region                       | Region                       | Mapped to ORRB pattern                                     |
| atoms           | Skeleton                     | Skeleton                     | Mapped to ORRB pattern                                     |
| atoms           | Slider                       | Slider                       | Mapped to ORRB pattern                                     |
| atoms           | Stack                        | Stack                        | Mapped to ORRB pattern                                     |
| atoms           | SuggestionItem               | SuggestionItem               | Mapped to ORRB pattern                                     |
| atoms           | Switch                       | Switch                       | Mapped to ORRB pattern                                     |
| atoms           | Tab                          | Tab                          | Mapped to ORRB pattern                                     |
| atoms           | TextArea                     | TextArea                     | Mapped to ORRB pattern                                     |
| atoms           | TextField                    | TextField                    | Mapped to ORRB pattern                                     |
| atoms           | ThemeProvider                | ThemeProvider                | Mapped to ORRB pattern                                     |
| atoms           | ToggleButton                 | ToggleButton                 | Mapped to ORRB pattern                                     |
| atoms           | Typography                   | Typography                   | Mapped to ORRB pattern                                     |
| micro-templates | BreadcrumbLegendsPanel       | BreadcrumbLegendsPanel       | Mapped to ORRB pattern                                     |
| micro-templates | CollapsibleToggleSidePanel   | CollapsibleToggleSidePanel   | Mapped to ORRB pattern                                     |
| micro-templates | FooterActionsPanel           | FooterActionsPanel           | Mapped to ORRB pattern                                     |
| micro-templates | HeaderActionsPanel           | HeaderActionsPanel           | Mapped to ORRB pattern                                     |
| micro-templates | PageBodyContentPanel         | PageBodyContentPanel         | Mapped to ORRB pattern                                     |
| micro-templates | StatusFilterTogglePanel      | StatusFilterTogglePanel      | Mapped to ORRB pattern                                     |
| micro-templates | StepperHeaderPanel           | StepperHeaderPanel           | Mapped to ORRB pattern                                     |
| micro-templates | TabsStatusFilterPanel        | TabsStatusFilterPanel        | Mapped to ORRB pattern                                     |
| molecules       | Accordion                    | Accordion                    | Mapped to ORRB pattern                                     |
| molecules       | AccordionGroup               | AccordionGroup               | Mapped to ORRB pattern                                     |
| molecules       | AutoComplete                 | AutoComplete                 | Mapped to ORRB pattern                                     |
| molecules       | AutoCompleteWithActionButton | AutoCompleteWithActionButton | Mapped to ORRB pattern                                     |
| molecules       | AvatarGroup                  | AvatarGroup                  | Mapped to ORRB pattern                                     |
| molecules       | AvatarSplitGroup             | AvatarSplitGroup             | Mapped to ORRB pattern                                     |
| molecules       | Breadcrumbs                  | Breadcrumbs                  | Mapped to ORRB pattern                                     |
| molecules       | ButtonGroup                  | ButtonGroup                  | Mapped to ORRB pattern                                     |
| molecules       | Calendar                     | Calendar                     | Mapped to ORRB pattern                                     |
| molecules       | CanvasActions                | CanvasActions                | Mapped to ORRB pattern                                     |
| molecules       | Carousel                     | Carousel                     | Mapped to ORRB pattern                                     |
| molecules       | CarouselPagination           | CarouselPagination           | Mapped to ORRB pattern                                     |
| molecules       | CheckboxCard                 | CheckboxCard                 | Mapped to ORRB pattern                                     |
| molecules       | CheckboxGroup                | CheckboxGroup                | Mapped to ORRB pattern                                     |
| molecules       | CodeSnippet                  | CodeSnippet                  | Mapped to ORRB pattern                                     |
| molecules       | ColorSelector                | ColorSelector                | Mapped to ORRB pattern                                     |
| molecules       | DataGridToolbar              | DataGridToolbar              | Mapped to ORRB pattern                                     |
| molecules       | DatePicker                   | DatePicker                   | Mapped to ORRB pattern                                     |
| molecules       | DateRangePicker              | DateRangePicker              | Mapped to ORRB pattern                                     |
| molecules       | DateTimePicker               | DateTimePicker               | Mapped to ORRB pattern                                     |
| molecules       | DraggableListItem            | DraggableListItem            | Mapped to ORRB pattern                                     |
| molecules       | EmptyState                   | EmptyState                   | Mapped to ORRB pattern                                     |
| molecules       | ErrorBoundary                | ErrorBoundary                | Mapped to ORRB pattern                                     |
| molecules       | EventCard                    | EventCard                    | Mapped to ORRB pattern                                     |
| molecules       | Fieldset                     | Fieldset                     | Mapped to ORRB pattern                                     |
| molecules       | FileUploader                 | FileUploader                 | Mapped to ORRB pattern                                     |
| molecules       | HighLighter                  | HighLighter                  | Mapped to ORRB pattern                                     |
| molecules       | KPICard                      | KPICard                      | Mapped to ORRB pattern                                     |
| molecules       | Modal                        | Modal                        | Mapped to ORRB pattern                                     |
| molecules       | NavigationBar                | NavigationBar                | Mapped to ORRB pattern                                     |
| molecules       | NavigationRail               | NavigationRail               | Mapped to ORRB pattern                                     |
| molecules       | Notification                 | Notification                 | Mapped to ORRB pattern                                     |
| molecules       | Pagination                   | Pagination                   | Mapped to ORRB pattern                                     |
| molecules       | PhoneNumber                  | PhoneNumber                  | Mapped to ORRB pattern                                     |
| molecules       | Popover                      | Popover                      | Mapped to ORRB pattern                                     |
| molecules       | ProgressbarWithLabel         | ProgressbarWithLabel         | Mapped to ORRB pattern                                     |
| molecules       | RadioCard                    | RadioCard                    | Mapped to ORRB pattern                                     |
| molecules       | RadioGroup                   | RadioGroup                   | Mapped to ORRB pattern                                     |
| molecules       | RichTextEditor               | RichTextEditor               | Mapped to ORRB pattern                                     |
| molecules       | RichTextViewer               | RichTextViewer               | Mapped to ORRB pattern                                     |
| molecules       | Search                       | Search                       | Mapped to ORRB pattern                                     |
| molecules       | Select                       | Select                       | Mapped to ORRB pattern                                     |
| molecules       | SelectWithActionButton       | SelectWithActionButton       | Mapped to ORRB pattern                                     |
| molecules       | SelectionCard                | SelectionCard                | Mapped to ORRB pattern                                     |
| molecules       | SideNav                      | SideNav                      | Mapped to ORRB pattern                                     |
| molecules       | SidePanel                    | SidePanel                    | Mapped to ORRB pattern                                     |
| molecules       | SliderWithLabel              | SliderWithLabel              | Mapped to ORRB pattern                                     |
| molecules       | Status                       | Status                       | Mapped to ORRB pattern                                     |
| molecules       | StatusChip                   | StatusChip                   | Mapped to ORRB pattern                                     |
| molecules       | StatusFilterBar              | StatusFilterBar              | Mapped to ORRB pattern                                     |
| molecules       | Stepper                      | Stepper                      | Mapped to ORRB pattern                                     |
| molecules       | SuggestionGroup              | SuggestionGroup              | Mapped to ORRB pattern                                     |
| molecules       | SwitchWithLabel              | SwitchWithLabel              | Mapped to ORRB pattern                                     |
| molecules       | Tabs                         | Tabs                         | Mapped to ORRB pattern                                     |
| molecules       | TallyCounter                 | TallyCounter                 | Mapped to ORRB pattern                                     |
| molecules       | TimePicker                   | TimePicker                   | Mapped to ORRB pattern                                     |
| molecules       | ToggleButtonGroup            | ToggleButtonGroup            | Mapped to ORRB pattern                                     |
| molecules       | Tooltip                      | Tooltip                      | Mapped to ORRB pattern                                     |
| molecules       | TransferList                 | TransferList                 | Mapped to ORRB pattern                                     |
| molecules       | TreeView                     | TreeView                     | Mapped to ORRB pattern                                     |
| molecules       | VersionCard                  | VersionCard                  | Mapped to ORRB pattern                                     |
| molecules       | WorkspaceCard                | WorkspaceCard                | Mapped to ORRB pattern                                     |
| molecules       | ZoomControl                  | ZoomControl                  | Mapped to ORRB pattern                                     |
| molecules       | common                       | —                            | Internal grouping or demo; not a public reusable component |
| organisms       | DataGrid                     | DataGrid                     | Mapped to ORRB pattern                                     |
| organisms       | FeatureIntro                 | FeatureIntro                 | Mapped to ORRB pattern                                     |
| organisms       | Footer                       | Footer                       | Mapped to ORRB pattern                                     |
| organisms       | FullscreenWidgetView         | FullscreenWidgetView         | Mapped to ORRB pattern                                     |
| organisms       | Header                       | Header                       | Mapped to ORRB pattern                                     |
| organisms       | LeftNav                      | LeftNav                      | Mapped to ORRB pattern                                     |
| organisms       | Section                      | Section                      | Mapped to ORRB pattern                                     |
| organisms       | SelectWithCRUD               | SelectWithCRUD               | Mapped to ORRB pattern                                     |
| organisms       | SelectWithDataGrid           | SelectWithDataGrid           | Mapped to ORRB pattern                                     |
| organisms       | Table                        | Table                        | Mapped to ORRB pattern                                     |
| organisms       | ZoomSelect                   | ZoomSelect                   | Mapped to ORRB pattern                                     |
| templates       | AIFormBuilder                | AIFormBuilder                | Mapped to ORRB pattern                                     |
| templates       | Attachments                  | Attachments                  | Mapped to ORRB pattern                                     |
| templates       | AuditTrailComparison         | AuditTrailComparison         | Mapped to ORRB pattern                                     |
| templates       | CRUD                         | CRUD                         | Mapped to ORRB pattern                                     |
| templates       | Canvas                       | Canvas                       | Mapped to ORRB pattern                                     |
| templates       | Configuration                | Configuration                | Mapped to ORRB pattern                                     |
| templates       | Create                       | Create                       | Mapped to ORRB pattern                                     |
| templates       | Dashboard                    | Dashboard                    | Mapped to ORRB pattern                                     |
| templates       | DataGrid                     | DataGrid                     | Mapped to ORRB pattern                                     |
| templates       | DataGridComparison           | DataGridComparison           | Mapped to ORRB pattern                                     |
| templates       | DatahubDahboard              | DatahubDashboard             | Mapped to ORRB pattern                                     |
| templates       | DocumentRenderer             | DocumentRenderer             | Mapped to ORRB pattern                                     |
| templates       | Edit                         | Edit                         | Mapped to ORRB pattern                                     |
| templates       | ElectronicDataCapture        | ElectronicDataCapture        | Mapped to ORRB pattern                                     |
| templates       | ElectronicSignature          | ElectronicSignature          | Mapped to ORRB pattern                                     |
| templates       | EntityDashboard              | EntityDashboard              | Mapped to ORRB pattern                                     |
| templates       | EvidenceFlyout               | EvidenceFlyout               | Mapped to ORRB pattern                                     |
| templates       | EvidenceUpload               | EvidenceUpload               | Mapped to ORRB pattern                                     |
| templates       | Flyout                       | Flyout                       | Mapped to ORRB pattern                                     |
| templates       | FormPage                     | FormPage                     | Mapped to ORRB pattern                                     |
| templates       | FreeflowDashboard            | FreeflowDashboard            | Mapped to ORRB pattern                                     |
| templates       | Icons                        | IconCatalogue                | Mapped to ORRB pattern                                     |
| templates       | Inventory                    | Inventory                    | Mapped to ORRB pattern                                     |
| templates       | ListingPage                  | ListingPage                  | Mapped to ORRB pattern                                     |
| templates       | Login                        | Login                        | Mapped to ORRB pattern                                     |
| templates       | MetaData                     | MetaData                     | Mapped to ORRB pattern                                     |
| templates       | Misc                         | —                            | Internal grouping or demo; not a public reusable component |
| templates       | PageNotFound                 | PageNotFound                 | Mapped to ORRB pattern                                     |
| templates       | Profile                      | Profile                      | Mapped to ORRB pattern                                     |
| templates       | RolesAndUser                 | RolesAndUser                 | Mapped to ORRB pattern                                     |
| templates       | Sandbox                      | —                            | Internal grouping or demo; not a public reusable component |
| templates       | Taxonomy                     | Taxonomy                     | Mapped to ORRB pattern                                     |
| templates       | TransferTasks                | TransferTasks                | Mapped to ORRB pattern                                     |
| templates       | Workflow                     | Workflow                     | Mapped to ORRB pattern                                     |

## Intentional native changes and remaining parity work

- Browser DOM/CSS/MUI slots, CSS anchors, refs, hover-only interaction, desktop grid APIs and raw HTML editor plugins are not portable. New native APIs use explicit typed state and callbacks. See the field review in REFERENCE-API-AUDIT.md and complete current API in Storybook.
- Legacy styled components, internal helpers and demo-only pages are not independent reusable components; mobile patterns preserve general workflows rather than proprietary content.
- Rich-text editors are replaced by structured block editing and viewing; arbitrary HTML and plugin-specific import/export are not provided.
- Document preview handles images, video and caller-supplied text; PDF/Office rendering needs a consumer-supplied renderer or compatible viewer.
- Grid/Table provide mobile record cards, search, sorting, selection and pagination; no binary compatibility with desktop table engines. Charts use portable series data and accessible summaries.
- Authentication, electronic-signature verification, storage, upload and AI form generation require application services. Demo callbacks are not live production services.
- Icons: 320 generic icons sourced from MIT-licensed Hugeicons free data and 39 custom glyph names using neutral equivalents. Three organization-specific product marks removed. Individual named wrappers and searchable IconCatalogue with copyable usage; not 359 duplicate widget pages. The MIT notice ships with the package. See reference-icon-migration.json.
- Email templates and corporate branding excluded from mobile UI runtime; existing ORRB tokens and mobile themes retained.
- Physical-device and accessibility certification, complete inherited web-library property compatibility and exhaustive property combinations remain outside automated checks.
