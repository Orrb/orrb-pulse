# ORRB Pulse — full catalogue release matrix

This matrix lists every public component, its source, documentation and story counts. “Catalogue-level review” means shared-theme and automated catalogue coverage, not an independent manual UX certification. “Shared alias” retains the original shared contract. “Declaration updated” reflects a directly changed exported declaration compared with increment 053; transitive changes to primitives are intentionally not counted as direct rewrites.

|   # | Component                       | Review scope                                | Props | Stories |
| --: | ------------------------------- | ------------------------------------------- | ----: | ------: |
|   1 | `PulseThemeProvider`            | Prior dedicated cycle; declaration updated  |    11 |      20 |
|   2 | `Box`                           | Prior dedicated cycle                       |    45 |      15 |
|   3 | `Stack`                         | Prior dedicated cycle                       |    46 |      13 |
|   4 | `HStack`                        | Prior dedicated cycle                       |    47 |      14 |
|   5 | `Surface`                       | Prior dedicated cycle                       |    50 |      25 |
|   6 | `Text`                          | Prior dedicated cycle                       |    28 |      27 |
|   7 | `NumericText`                   | Prior dedicated cycle                       |    35 |      22 |
|   8 | `CurrencyText`                  | Prior dedicated cycle                       |    36 |      23 |
|   9 | `Heading`                       | Prior dedicated cycle                       |    29 |      23 |
|  10 | `Caption`                       | Prior dedicated cycle                       |    28 |      17 |
|  11 | `Label`                         | Prior dedicated cycle                       |    28 |      17 |
|  12 | `Icon`                          | Prior dedicated cycle                       |     8 |      39 |
|  13 | `MotionPressable`               | Prior dedicated cycle                       |    16 |       6 |
|  14 | `MotionCollapse`                | Prior dedicated cycle                       |     5 |       6 |
|  15 | `MotionEntrance`                | Prior dedicated cycle                       |     5 |       4 |
|  16 | `Button`                        | Prior dedicated cycle                       |    26 |      30 |
|  17 | `IconButton`                    | Prior dedicated cycle                       |    26 |      26 |
|  18 | `Divider`                       | Prior dedicated cycle                       |    17 |       5 |
|  19 | `Badge`                         | Prior dedicated cycle                       |    14 |      19 |
|  20 | `Avatar`                        | Prior dedicated cycle                       |    20 |      23 |
|  21 | `RatingDisplay`                 | Prior dedicated cycle                       |     7 |       6 |
|  22 | `Checkbox`                      | Prior dedicated cycle                       |    13 |      13 |
|  23 | `Switch`                        | Prior dedicated cycle                       |    12 |      12 |
|  24 | `SegmentedControl`              | Prior dedicated cycle                       |     8 |       8 |
|  25 | `BottomSheet`                   | Prior dedicated cycle                       |    15 |      10 |
|  26 | `CopyButton`                    | Prior dedicated cycle                       |    10 |      19 |
|  27 | `Skeleton`                      | Prior dedicated cycle                       |     8 |       6 |
|  28 | `HoldToConfirmButton`           | Prior dedicated cycle                       |    11 |       9 |
|  29 | `RatingInput`                   | Prior dedicated cycle                       |    10 |      11 |
|  30 | `SearchInput`                   | Prior dedicated cycle                       |    39 |      15 |
|  31 | `ContextMenu`                   | Prior dedicated cycle                       |     9 |      10 |
|  32 | `RouteSummary`                  | Prior dedicated cycle                       |    14 |       7 |
|  33 | `SeatAvailabilityIndicator`     | Prior dedicated cycle                       |     6 |       8 |
|  34 | `IdentityVerificationStatus`    | Prior dedicated cycle                       |     5 |      10 |
|  35 | `OrganizationVerificationBadge` | Prior dedicated cycle                       |     5 |      11 |
|  36 | `RideTimeFareHeader`            | Prior dedicated cycle                       |     9 |       5 |
|  37 | `RideDriverVehicleSummary`      | Prior dedicated cycle                       |     5 |       4 |
|  38 | `CoRiderPrivacyPanel`           | Prior dedicated cycle                       |     5 |       4 |
|  39 | `DriverReliabilityStats`        | Prior dedicated cycle                       |     4 |       4 |
|  40 | `VerifiedIdentityLedger`        | Prior dedicated cycle                       |     4 |       3 |
|  41 | `MaskedRegistrationCopy`        | Prior dedicated cycle                       |     3 |       4 |
|  42 | `PassengerSeatSelector`         | Prior dedicated cycle                       |     6 |       7 |
|  43 | `KeyValueList`                  | Prior dedicated cycle                       |     4 |       4 |
|  44 | `FareBreakdown`                 | Prior dedicated cycle                       |     6 |       4 |
|  45 | `RidePolicyLinks`               | Prior dedicated cycle                       |     3 |       2 |
|  46 | `RideOfferCard`                 | Prior dedicated cycle                       |    18 |      14 |
|  47 | `RideMatchCard`                 | Prior dedicated cycle                       |    18 |      11 |
|  48 | `NearbyRideCard`                | Prior dedicated cycle                       |    19 |      11 |
|  49 | `RecommendedRideCard`           | Prior dedicated cycle                       |    19 |      11 |
|  50 | `UpcomingRideCard`              | Prior dedicated cycle                       |    18 |      11 |
|  51 | `RideSummaryCard`               | Prior dedicated cycle                       |     4 |       4 |
|  52 | `RideDetailsScreen`             | Prior dedicated cycle                       |    10 |       4 |
|  53 | `ActiveRideScreen`              | Prior dedicated cycle                       |     9 |       3 |
|  54 | `Overlay`                       | Catalogue-level review                      |    12 |       1 |
|  55 | `AbsoluteContainer`             | Shared alias                                |    12 |       1 |
|  56 | `AspectRatioContainer`          | Catalogue-level review; declaration updated |    13 |       1 |
|  57 | `Backdrop`                      | Catalogue-level review                      |     2 |       1 |
|  58 | `Card`                          | Shared alias                                |    50 |      12 |
|  59 | `VStack`                        | Shared alias                                |    46 |       5 |
|  60 | `Column`                        | Shared alias                                |    46 |       5 |
|  61 | `Container`                     | Catalogue-level review                      |    17 |       3 |
|  62 | `ErrorText`                     | Catalogue-level review                      |    28 |      14 |
|  63 | `ExpandableText`                | Catalogue-level review                      |    28 |      14 |
|  64 | `Flex`                          | Shared alias                                |    45 |       5 |
|  65 | `GlassSurface`                  | Catalogue-level review                      |    50 |      12 |
|  66 | `Grid`                          | Catalogue-level review; declaration updated |     4 |       2 |
|  67 | `HelperText`                    | Shared alias                                |    28 |      14 |
|  68 | `HighlightedText`               | Catalogue-level review                      |    28 |      14 |
|  69 | `KeyboardAwareContainer`        | Catalogue-level review                      |    12 |       1 |
|  70 | `Link`                          | Catalogue-level review                      |    28 |      14 |
|  71 | `Paragraph`                     | Catalogue-level review                      |    28 |      14 |
|  72 | `ResponsiveContainer`           | Shared alias                                |    17 |       3 |
|  73 | `Row`                           | Shared alias                                |    47 |       5 |
|  74 | `SafeAreaContainer`             | Shared alias                                |    12 |       1 |
|  75 | `Screen`                        | Catalogue-level review                      |    12 |       1 |
|  76 | `ScreenContainer`               | Shared alias                                |    12 |       1 |
|  77 | `ScrollContainer`               | Catalogue-level review                      |    12 |       1 |
|  78 | `Spacer`                        | Catalogue-level review; declaration updated |     1 |       4 |
|  79 | `TruncatedText`                 | Catalogue-level review                      |    28 |      14 |
|  80 | `View`                          | Shared alias                                |    45 |       5 |
|  81 | `IconCatalogue`                 | Catalogue-level review                      |     3 |       4 |
|  82 | `ReferenceIcon`                 | Catalogue-level review; declaration updated |     5 |       4 |
|  83 | `ActionButton`                  | Catalogue-level review                      |    26 |      25 |
|  84 | `BackButton`                    | Catalogue-level review                      |     2 |       1 |
|  85 | `ButtonGroup`                   | Catalogue-level review                      |     1 |       1 |
|  86 | `CloseButton`                   | Catalogue-level review                      |     2 |       1 |
|  87 | `ExtendedFloatingActionButton`  | Catalogue-level review                      |    26 |      25 |
|  88 | `FloatingActionButton`          | Catalogue-level review                      |    26 |      26 |
|  89 | `GradientButton`                | Catalogue-level review                      |    26 |      25 |
|  90 | `LoadingButton`                 | Catalogue-level review                      |    26 |      25 |
|  91 | `ShareButton`                   | Catalogue-level review                      |     3 |       1 |
|  92 | `ToggleButton`                  | Catalogue-level review                      |    27 |      27 |
|  93 | `ToggleButtonGroup`             | Catalogue-level review                      |     3 |       1 |
|  94 | `AutoComplete`                  | Catalogue-level review                      |     5 |       1 |
|  95 | `CharacterCounter`              | Catalogue-level review                      |     2 |       1 |
|  96 | `CheckboxCard`                  | Catalogue-level review                      |     6 |       7 |
|  97 | `CheckboxGroup`                 | Catalogue-level review                      |     3 |       1 |
|  98 | `Counter`                       | Catalogue-level review; declaration updated |     7 |       4 |
|  99 | `CurrencyInput`                 | Catalogue-level review                      |    32 |       4 |
| 100 | `FormSection`                   | Catalogue-level review                      |     2 |       1 |
| 101 | `Fieldset`                      | Shared alias                                |     2 |       1 |
| 102 | `FormField`                     | Catalogue-level review                      |     4 |       2 |
| 103 | `FormGroup`                     | Catalogue-level review                      |     1 |       1 |
| 104 | `InputAdornment`                | Catalogue-level review                      |     1 |       1 |
| 105 | `MaskedInput`                   | Catalogue-level review                      |    32 |       4 |
| 106 | `NumericInput`                  | Catalogue-level review                      |    31 |       4 |
| 107 | `OTPInput`                      | Catalogue-level review                      |     6 |       1 |
| 108 | `PasswordInput`                 | Catalogue-level review                      |    31 |       4 |
| 109 | `PhoneNumberInput`              | Catalogue-level review                      |    31 |       4 |
| 110 | `PINInput`                      | Catalogue-level review                      |     6 |       1 |
| 111 | `RadioButton`                   | Catalogue-level review                      |     6 |       7 |
| 112 | `RadioCard`                     | Catalogue-level review                      |     6 |       7 |
| 113 | `RadioGroup`                    | Catalogue-level review                      |     3 |       1 |
| 114 | `RangeSlider`                   | Catalogue-level review                      |     6 |       1 |
| 115 | `Slider`                        | Catalogue-level review; declaration updated |     7 |       3 |
| 116 | `StepperInput`                  | Shared alias                                |     7 |       3 |
| 117 | `SwitchWithLabel`               | Shared alias                                |    12 |      10 |
| 118 | `TextArea`                      | Catalogue-level review                      |    31 |       4 |
| 119 | `TextInput`                     | Catalogue-level review; declaration updated |    31 |       4 |
| 120 | `ValidationMessage`             | Shared alias                                |    28 |      14 |
| 121 | `ActionSheet`                   | Catalogue-level review                      |     7 |       3 |
| 122 | `AlertDialog`                   | Catalogue-level review                      |     9 |       3 |
| 123 | `ConfirmationDialog`            | Catalogue-level review                      |    12 |       5 |
| 124 | `Select`                        | Catalogue-level review                      |     6 |       3 |
| 125 | `Dropdown`                      | Shared alias                                |     6 |       3 |
| 126 | `DropdownMenu`                  | Shared alias                                |     9 |       7 |
| 127 | `FilterSheet`                   | Catalogue-level review                      |     9 |       3 |
| 128 | `FloatingMenu`                  | Shared alias                                |     9 |       7 |
| 129 | `FullScreenBottomSheet`         | Catalogue-level review                      |     7 |       3 |
| 130 | `FullScreenDialog`              | Catalogue-level review                      |     7 |       3 |
| 131 | `Modal`                         | Catalogue-level review                      |     7 |       3 |
| 132 | `MultiSelect`                   | Catalogue-level review                      |     4 |       1 |
| 133 | `SelectionSheet`                | Catalogue-level review                      |     9 |       3 |
| 134 | `SplitButton`                   | Catalogue-level review                      |     3 |       1 |
| 135 | `Tooltip`                       | Catalogue-level review                      |     2 |       1 |
| 136 | `AppBar`                        | Catalogue-level review; declaration updated |     4 |       1 |
| 137 | `BottomNavigation`              | Catalogue-level review; declaration updated |     5 |       1 |
| 138 | `FloatingTabBar`                | Catalogue-level review                      |     5 |       1 |
| 139 | `LargeTitleHeader`              | Catalogue-level review; declaration updated |     3 |       1 |
| 140 | `NavigationHeader`              | Shared alias                                |     4 |       1 |
| 141 | `NavigationRail`                | Catalogue-level review                      |     3 |       1 |
| 142 | `ProgressStepper`               | Catalogue-level review; declaration updated |     2 |       1 |
| 143 | `ScrollableTabs`                | Catalogue-level review                      |     3 |       1 |
| 144 | `Stepper`                       | Catalogue-level review                      |     2 |       1 |
| 145 | `StickyFooter`                  | Catalogue-level review                      |     1 |       1 |
| 146 | `StickyHeader`                  | Catalogue-level review                      |     1 |       1 |
| 147 | `Tabs`                          | Shared alias                                |     8 |       3 |
| 148 | `TabView`                       | Catalogue-level review                      |     4 |       1 |
| 149 | `GestureSurface`                | Catalogue-level review                      |     3 |       1 |
| 150 | `LongPressAction`               | Catalogue-level review                      |     3 |       1 |
| 151 | `NavigationDrawer`              | Catalogue-level review                      |     5 |       3 |
| 152 | `PressableSurface`              | Catalogue-level review                      |     4 |       3 |
| 153 | `ReorderableList`               | Catalogue-level review; declaration updated |     3 |       1 |
| 154 | `ScreenTransition`              | Catalogue-level review                      |     2 |       1 |
| 155 | `SwipeableRow`                  | Catalogue-level review; declaration updated |     3 |       1 |
| 156 | `SwipeableCard`                 | Shared alias                                |     3 |       1 |
| 157 | `SwipeableListItem`             | Shared alias                                |     3 |       1 |
| 158 | `SwipeAction`                   | Shared alias                                |     3 |       1 |
| 159 | `SwipeToConfirm`                | Catalogue-level review; declaration updated |     2 |       1 |
| 160 | `Accordion`                     | Catalogue-level review                      |     3 |       3 |
| 161 | `AccordionGroup`                | Catalogue-level review                      |     1 |       1 |
| 162 | `Timeline`                      | Catalogue-level review                      |     1 |       1 |
| 163 | `ActivityFeed`                  | Shared alias                                |     1 |       1 |
| 164 | `Loader`                        | Catalogue-level review; declaration updated |     1 |       1 |
| 165 | `ActivityIndicator`             | Shared alias                                |     1 |       1 |
| 166 | `AvatarGroup`                   | Catalogue-level review                      |     7 |       4 |
| 167 | `Banner`                        | Catalogue-level review                      |     6 |       6 |
| 168 | `Carousel`                      | Catalogue-level review; declaration updated |     3 |       1 |
| 169 | `CarouselPagination`            | Catalogue-level review; declaration updated |     2 |       2 |
| 170 | `Chip`                          | Catalogue-level review                      |     4 |       3 |
| 171 | `CollapsibleContainer`          | Shared alias                                |     3 |       3 |
| 172 | `DescriptionList`               | Shared alias                                |     4 |       1 |
| 173 | `EmptyState`                    | Catalogue-level review                      |     5 |       6 |
| 174 | `ErrorBoundary`                 | Catalogue-level review                      |     0 |       1 |
| 175 | `ErrorState`                    | Catalogue-level review                      |     5 |       6 |
| 176 | `ExpandableContainer`           | Shared alias                                |     3 |       3 |
| 177 | `ExpandableList`                | Shared alias                                |     1 |       1 |
| 178 | `FilterChip`                    | Catalogue-level review                      |     5 |       3 |
| 179 | `ImageGallery`                  | Catalogue-level review                      |     2 |       1 |
| 180 | `ImageViewer`                   | Catalogue-level review                      |     2 |       1 |
| 181 | `InfiniteScroll`                | Catalogue-level review                      |    14 |       3 |
| 182 | `InformationCard`               | Catalogue-level review                      |    52 |      12 |
| 183 | `InlineAlert`                   | Catalogue-level review                      |     4 |       6 |
| 184 | `KPICard`                       | Catalogue-level review                      |     6 |       6 |
| 185 | `LinearProgress`                | Catalogue-level review                      |     2 |       1 |
| 186 | `List`                          | Catalogue-level review                      |    12 |       1 |
| 187 | `ListItem`                      | Catalogue-level review                      |     6 |       3 |
| 188 | `MaintenanceState`              | Catalogue-level review                      |     5 |       6 |
| 189 | `MediaPreview`                  | Shared alias                                |     2 |       1 |
| 190 | `MobileDataCard`                | Catalogue-level review                      |     2 |       1 |
| 191 | `MobileDataTable`               | Catalogue-level review                      |     2 |       1 |
| 192 | `NetworkStatus`                 | Catalogue-level review                      |     1 |       1 |
| 193 | `Notification`                  | Catalogue-level review                      |     6 |       6 |
| 194 | `OfflineState`                  | Catalogue-level review                      |     5 |       6 |
| 195 | `PermissionState`               | Catalogue-level review                      |     5 |       6 |
| 196 | `PhotoGallery`                  | Shared alias                                |     2 |       1 |
| 197 | `ProgressCard`                  | Catalogue-level review; declaration updated |     2 |       1 |
| 198 | `PullToRefresh`                 | Catalogue-level review                      |     3 |       1 |
| 199 | `RetryState`                    | Catalogue-level review                      |     5 |       6 |
| 200 | `SectionList`                   | Catalogue-level review                      |    12 |       1 |
| 201 | `SelectionCard`                 | Catalogue-level review                      |     4 |       3 |
| 202 | `Snackbar`                      | Catalogue-level review                      |     4 |       1 |
| 203 | `StatisticCard`                 | Catalogue-level review                      |     4 |       6 |
| 204 | `StatusBadge`                   | Catalogue-level review                      |    15 |      14 |
| 205 | `StatusCard`                    | Catalogue-level review                      |     4 |       6 |
| 206 | `StatusChip`                    | Catalogue-level review                      |    14 |      14 |
| 207 | `StatusIndicator`               | Catalogue-level review                      |     2 |       6 |
| 208 | `SuccessState`                  | Catalogue-level review                      |     5 |       6 |
| 209 | `SummaryCard`                   | Catalogue-level review                      |    54 |      12 |
| 210 | `SwipeableCarousel`             | Shared alias                                |     3 |       1 |
| 211 | `Toast`                         | Catalogue-level review                      |     4 |       6 |
| 212 | `UpdateAvailableState`          | Catalogue-level review                      |     5 |       6 |
| 213 | `VirtualizedList`               | Shared alias                                |    12 |       1 |
| 214 | `WarningState`                  | Catalogue-level review                      |     5 |       6 |
| 215 | `AddressCard`                   | Catalogue-level review                      |     2 |       1 |
| 216 | `AttachmentCard`                | Catalogue-level review                      |     3 |       1 |
| 217 | `AttachmentList`                | Catalogue-level review                      |     2 |       1 |
| 218 | `CameraPicker`                  | Catalogue-level review                      |     3 |       1 |
| 219 | `CurrentLocationButton`         | Catalogue-level review                      |     3 |       1 |
| 220 | `DistanceIndicator`             | Catalogue-level review                      |     1 |       1 |
| 221 | `DocumentPicker`                | Catalogue-level review                      |     3 |       1 |
| 222 | `EstimatedArrivalIndicator`     | Catalogue-level review                      |     1 |       1 |
| 223 | `FileTypeIcon`                  | Catalogue-level review                      |     1 |       1 |
| 224 | `FileUploader`                  | Catalogue-level review                      |     3 |       1 |
| 225 | `FullScreenImageViewer`         | Catalogue-level review                      |     4 |       3 |
| 226 | `ImagePicker`                   | Catalogue-level review                      |     3 |       1 |
| 227 | `LocationPermissionState`       | Catalogue-level review                      |     1 |       1 |
| 228 | `LocationPicker`                | Catalogue-level review                      |     7 |       3 |
| 229 | `LocationSearch`                | Catalogue-level review                      |     4 |       1 |
| 230 | `MapBottomSheet`                | Shared alias                                |    15 |       3 |
| 231 | `MapContainer`                  | Catalogue-level review                      |     4 |       1 |
| 232 | `ProfilePhotoPicker`            | Catalogue-level review                      |     4 |       1 |
| 233 | `SavedLocationCard`             | Shared alias                                |     2 |       1 |
| 234 | `UploadProgress`                | Shared alias                                |     2 |       1 |
| 235 | `TimeSlotPicker`                | Catalogue-level review                      |     3 |       1 |
| 236 | `AvailabilitySelector`          | Shared alias                                |     3 |       1 |
| 237 | `Calendar`                      | Catalogue-level review; declaration updated |     3 |       1 |
| 238 | `CalendarStrip`                 | Catalogue-level review                      |     3 |       1 |
| 239 | `Countdown`                     | Catalogue-level review                      |     2 |       1 |
| 240 | `DatePicker`                    | Catalogue-level review; declaration updated |     7 |       1 |
| 241 | `DateRangePicker`               | Catalogue-level review                      |     3 |       1 |
| 242 | `DateTimePicker`                | Catalogue-level review                      |     7 |       1 |
| 243 | `DurationPicker`                | Catalogue-level review                      |     5 |       1 |
| 244 | `MonthView`                     | Shared alias                                |     3 |       1 |
| 245 | `WeekdaySelector`               | Catalogue-level review                      |     3 |       1 |
| 246 | `RecurrenceSelector`            | Shared alias                                |     3 |       1 |
| 247 | `TimePicker`                    | Catalogue-level review                      |     7 |       1 |
| 248 | `TimeRangePicker`               | Catalogue-level review                      |     3 |       1 |
| 249 | `WeekView`                      | Shared alias                                |     3 |       1 |
| 250 | `CollapsibleHeader`             | Catalogue-level review                      |     3 |       1 |
| 251 | `CountryCodePicker`             | Catalogue-level review                      |     3 |       1 |
| 252 | `DocumentPreview`               | Catalogue-level review                      |     3 |       1 |
| 253 | `DraggableBottomSheet`          | Catalogue-level review; declaration updated |     8 |       3 |
| 254 | `DriverLocationMarker`          | Catalogue-level review                      |     2 |       1 |
| 255 | `DropOffMarker`                 | Catalogue-level review                      |     2 |       1 |
| 256 | `FullScreenOverlay`             | Catalogue-level review                      |     7 |       3 |
| 257 | `MapControls`                   | Catalogue-level review                      |     3 |       1 |
| 258 | `MapMarker`                     | Catalogue-level review                      |     3 |       1 |
| 259 | `NavigationBadge`               | Catalogue-level review                      |     1 |       1 |
| 260 | `PickupMarker`                  | Catalogue-level review                      |     2 |       1 |
| 261 | `Popover`                       | Catalogue-level review                      |     2 |       1 |
| 262 | `Portal`                        | Catalogue-level review                      |     3 |       3 |
| 263 | `RichTextViewer`                | Catalogue-level review                      |     1 |       1 |
| 264 | `RoutePolyline`                 | Catalogue-level review                      |     2 |       1 |
| 265 | `RoutePreview`                  | Catalogue-level review                      |     3 |       1 |
| 266 | `ScheduleCard`                  | Catalogue-level review                      |     4 |       1 |
| 267 | `ScheduleTimeline`              | Shared alias                                |     1 |       1 |
| 268 | `Shimmer`                       | Catalogue-level review                      |     1 |       1 |
| 269 | `StickyContainer`               | Catalogue-level review                      |     2 |       1 |
| 270 | `WaypointMarker`                | Catalogue-level review                      |     2 |       1 |
| 271 | `ZoomableImage`                 | Catalogue-level review                      |     2 |       1 |
| 272 | `DraggableItem`                 | Catalogue-level review; declaration updated |    15 |       9 |
| 273 | `ImageCropper`                  | Catalogue-level review; declaration updated |    11 |       4 |
| 274 | `PinchToZoom`                   | Catalogue-level review; declaration updated |    12 |       5 |
| 275 | `VideoPreview`                  | Catalogue-level review; declaration updated |    10 |       3 |
| 276 | `AdaptiveMenu`                  | Catalogue-level review                      |    14 |      13 |
| 277 | `Arrow`                         | Catalogue-level review                      |     8 |       7 |
| 278 | `AutoCompleteWithActionButton`  | Catalogue-level review                      |     9 |       1 |
| 279 | `Breadcrumbs`                   | Catalogue-level review; declaration updated |     3 |       1 |
| 280 | `CanvasActions`                 | Catalogue-level review                      |     4 |       1 |
| 281 | `CodeSnippet`                   | Catalogue-level review                      |     4 |       3 |
| 282 | `ColorSelector`                 | Catalogue-level review                      |     9 |       5 |
| 283 | `CssBaseline`                   | Catalogue-level review                      |    12 |       1 |
| 284 | `CustomStyleWrapper`            | Shared alias                                |    45 |       5 |
| 285 | `CustomTabPanel`                | Catalogue-level review                      |     3 |       1 |
| 286 | `Popper`                        | Catalogue-level review                      |     7 |       3 |
| 287 | `Drawer`                        | Shared alias                                |     7 |       3 |
| 288 | `ExpandCollapse`                | Catalogue-level review                      |     6 |       5 |
| 289 | `FormControl`                   | Catalogue-level review; declaration updated |    21 |       4 |
| 290 | `FormControlLabel`              | Catalogue-level review                      |     4 |       1 |
| 291 | `FormLabel`                     | Shared alias                                |    28 |      14 |
| 292 | `FullscreenWidgetView`          | Catalogue-level review                      |     7 |       3 |
| 293 | `Highlighter`                   | Catalogue-level review                      |    31 |      14 |
| 294 | `InlineEdit`                    | Catalogue-level review                      |     9 |       3 |
| 295 | `LinearProgressWithLabel`       | Catalogue-level review; declaration updated |     3 |       3 |
| 296 | `Marker`                        | Catalogue-level review                      |     3 |       3 |
| 297 | `Menu`                          | Shared alias                                |    14 |      13 |
| 298 | `MenuItem`                      | Catalogue-level review                      |    10 |       5 |
| 299 | `ModalFloatingPanel`            | Shared alias                                |     7 |       3 |
| 300 | `PhoneNumber`                   | Shared alias                                |    31 |       4 |
| 301 | `Progressbar`                   | Shared alias                                |     2 |       1 |
| 302 | `ThemeProvider`                 | Catalogue-level review                      |    12 |       6 |
| 303 | `PulseNativeThemeProvider`      | Shared alias                                |    12 |       6 |
| 304 | `Radio`                         | Shared alias                                |     6 |       7 |
| 305 | `Region`                        | Shared alias                                |    45 |       5 |
| 306 | `Search`                        | Shared alias                                |    39 |      10 |
| 307 | `SelectWithActionButton`        | Catalogue-level review                      |    10 |       3 |
| 308 | `SliderWithLabel`               | Catalogue-level review                      |     7 |       3 |
| 309 | `StyledButtonGroup`             | Catalogue-level review                      |     2 |       1 |
| 310 | `Tab`                           | Catalogue-level review                      |     4 |       5 |
| 311 | `TallyCounter`                  | Shared alias                                |     7 |       3 |
| 312 | `TextField`                     | Catalogue-level review                      |    34 |       6 |
| 313 | `Textbox`                       | Shared alias                                |    34 |       6 |
| 314 | `Typography`                    | Shared alias                                |    28 |      14 |
| 315 | `WrapperLabel`                  | Shared alias                                |    21 |       4 |
| 316 | `ZoomControl`                   | Catalogue-level review                      |     7 |       1 |
| 317 | `ZoomSelect`                    | Catalogue-level review                      |     3 |       1 |
| 318 | `CustomRowExpandByCell`         | Catalogue-level review                      |     3 |       3 |
| 319 | `DataGrid`                      | Catalogue-level review; declaration updated |    12 |       3 |
| 320 | `DataGridToolbar`               | Catalogue-level review                      |     7 |       1 |
| 321 | `DataGridWidget`                | Shared alias                                |    12 |       3 |
| 322 | `EventCard`                     | Catalogue-level review                      |     6 |       1 |
| 323 | `FeatureIntro`                  | Catalogue-level review                      |     5 |       3 |
| 324 | `Footer`                        | Catalogue-level review                      |     2 |       1 |
| 325 | `Header`                        | Catalogue-level review                      |     3 |       1 |
| 326 | `SideNav`                       | Catalogue-level review                      |     3 |       1 |
| 327 | `LeftNav`                       | Shared alias                                |     3 |       1 |
| 328 | `MRTGrid`                       | Shared alias                                |    12 |       3 |
| 329 | `Pagination`                    | Catalogue-level review; declaration updated |     5 |       1 |
| 330 | `SelectWithCRUD`                | Catalogue-level review                      |     8 |       3 |
| 331 | `SelectWithDataGrid`            | Catalogue-level review                      |     6 |       3 |
| 332 | `Status`                        | Catalogue-level review                      |    14 |      14 |
| 333 | `StatusFilterBar`               | Catalogue-level review                      |     7 |       3 |
| 334 | `Table`                         | Shared alias                                |    12 |       3 |
| 335 | `TransferList`                  | Catalogue-level review                      |     7 |       3 |
| 336 | `TreeView`                      | Catalogue-level review                      |    21 |       5 |
| 337 | `VersionCard`                   | Catalogue-level review                      |     6 |       3 |
| 338 | `AttachmentPreviewModal`        | Catalogue-level review                      |     6 |       3 |
| 339 | `Attachments`                   | Catalogue-level review                      |     8 |       3 |
| 340 | `DocumentRenderer`              | Catalogue-level review                      |     4 |       1 |
| 341 | `ElectronicSignature`           | Catalogue-level review                      |     6 |       3 |
| 342 | `ElectonicSignature`            | Shared alias                                |     6 |       3 |
| 343 | `EmptyRecord`                   | Shared alias                                |     5 |       6 |
| 344 | `EvidenceAndAttachments`        | Catalogue-level review                      |     6 |       3 |
| 345 | `EvidenceUpload`                | Catalogue-level review                      |     7 |       3 |
| 346 | `EvidenceUploadBar`             | Shared alias                                |     7 |       3 |
| 347 | `Flyout`                        | Catalogue-level review                      |     7 |       3 |
| 348 | `FlyoutErrorBoundary`           | Shared alias                                |     0 |       1 |
| 349 | `Login`                         | Catalogue-level review                      |     7 |       4 |
| 350 | `RichTextEditor`                | Catalogue-level review; declaration updated |     6 |       3 |
| 351 | `SmartCapture`                  | Catalogue-level review                      |     3 |       1 |
| 352 | `TaskList`                      | Catalogue-level review                      |     2 |       1 |
| 353 | `UploadFileList`                | Shared alias                                |     2 |       1 |
| 354 | `AdornmentButton`               | Shared alias                                |    26 |      25 |
| 355 | `AIFormBuilder`                 | Catalogue-level review                      |     3 |       1 |
| 356 | `AuditTrailComparison`          | Catalogue-level review                      |     2 |       1 |
| 357 | `AvatarSplitGroup`              | Catalogue-level review                      |     7 |       4 |
| 358 | `BreadcrumbLegendsPanel`        | Catalogue-level review                      |     4 |       1 |
| 359 | `Canvas`                        | Catalogue-level review                      |     5 |       1 |
| 360 | `CollapsibleToggleSidePanel`    | Catalogue-level review                      |     3 |       3 |
| 361 | `Configuration`                 | Catalogue-level review                      |     3 |       1 |
| 362 | `Create`                        | Catalogue-level review                      |     9 |       3 |
| 363 | `CRUD`                          | Catalogue-level review                      |     6 |       1 |
| 364 | `Dashboard`                     | Catalogue-level review                      |     3 |       1 |
| 365 | `DataGridComparison`            | Catalogue-level review                      |     4 |       1 |
| 366 | `DatahubDashboard`              | Catalogue-level review                      |     2 |       1 |
| 367 | `DatahubDahboard`               | Shared alias                                |     2 |       1 |
| 368 | `DraggableListItem`             | Shared alias                                |    15 |       6 |
| 369 | `Edit`                          | Catalogue-level review                      |     9 |       3 |
| 370 | `FormPage`                      | Catalogue-level review                      |     9 |       3 |
| 371 | `ElectronicDataCapture`         | Shared alias                                |     9 |       3 |
| 372 | `EntityDashboard`               | Catalogue-level review                      |     4 |       1 |
| 373 | `EvidenceFlyout`                | Catalogue-level review                      |     9 |       5 |
| 374 | `FooterActionsPanel`            | Catalogue-level review                      |     6 |       5 |
| 375 | `FreeflowDashboard`             | Catalogue-level review                      |     3 |       1 |
| 376 | `HeaderActionsPanel`            | Catalogue-level review                      |     3 |       1 |
| 377 | `HighLighter`                   | Shared alias                                |    31 |      14 |
| 378 | `Inventory`                     | Shared alias                                |    12 |       3 |
| 379 | `ListingPage`                   | Shared alias                                |    12 |       3 |
| 380 | `MetaData`                      | Catalogue-level review                      |     1 |       1 |
| 381 | `NavigationBar`                 | Shared alias                                |     5 |       1 |
| 382 | `PageBodyContentPanel`          | Catalogue-level review                      |     2 |       1 |
| 383 | `PageNotFound`                  | Catalogue-level review                      |     1 |       1 |
| 384 | `Profile`                       | Catalogue-level review                      |     5 |       1 |
| 385 | `ProgressbarWithLabel`          | Shared alias                                |     3 |       3 |
| 386 | `RolesAndUser`                  | Catalogue-level review                      |     3 |       1 |
| 387 | `Section`                       | Catalogue-level review                      |     4 |       1 |
| 388 | `SidePanel`                     | Catalogue-level review                      |     7 |       3 |
| 389 | `StatusFilterTogglePanel`       | Shared alias                                |     7 |       3 |
| 390 | `StepperHeaderPanel`            | Catalogue-level review                      |     3 |       1 |
| 391 | `SuggestionGroup`               | Catalogue-level review                      |     3 |       1 |
| 392 | `SuggestionItem`                | Catalogue-level review                      |    10 |       5 |
| 393 | `TabsStatusFilterPanel`         | Catalogue-level review                      |     6 |       1 |
| 394 | `Taxonomy`                      | Shared alias                                |    21 |       5 |
| 395 | `TransferTasks`                 | Shared alias                                |     7 |       3 |
| 396 | `Workflow`                      | Catalogue-level review; declaration updated |     4 |       1 |
| 397 | `WorkspaceCard`                 | Catalogue-level review                      |     5 |       1 |
| 398 | `CostSharingCard`               | Catalogue-level review                      |     2 |       1 |
| 399 | `DriverPassengerModeSelector`   | Catalogue-level review                      |     2 |       1 |
| 400 | `DriverProfileCard`             | Catalogue-level review                      |     5 |       3 |
| 401 | `DriverRatingCard`              | Catalogue-level review                      |     2 |       1 |
| 402 | `DropOffPointCard`              | Catalogue-level review                      |     3 |       1 |
| 403 | `EstimatedSavingsCard`          | Catalogue-level review                      |     1 |       1 |
| 404 | `ExpenseSplitCard`              | Catalogue-level review                      |     2 |       1 |
| 405 | `PassengerList`                 | Catalogue-level review                      |     1 |       1 |
| 406 | `PassengerProfileCard`          | Catalogue-level review                      |     6 |       3 |
| 407 | `PassengerRatingCard`           | Catalogue-level review                      |     2 |       1 |
| 408 | `PassengerRequestCard`          | Catalogue-level review                      |     8 |       1 |
| 409 | `PaymentMethodCard`             | Catalogue-level review                      |     3 |       1 |
| 410 | `PaymentStatus`                 | Catalogue-level review                      |     2 |       6 |
| 411 | `PaymentSummary`                | Catalogue-level review                      |     8 |       1 |
| 412 | `PerSeatCost`                   | Catalogue-level review                      |     1 |       1 |
| 413 | `PickupPointCard`               | Catalogue-level review                      |     3 |       1 |
| 414 | `ProfileCompletionCard`         | Catalogue-level review                      |     1 |       1 |
| 415 | `RecurringRideCalendar`         | Shared alias                                |     3 |       1 |
| 416 | `RideCancellationSheet`         | Catalogue-level review                      |     3 |       3 |
| 417 | `RideCompletionCard`            | Catalogue-level review                      |     2 |       1 |
| 418 | `RideCostBreakdown`             | Catalogue-level review                      |     6 |       1 |
| 419 | `RideCostEstimator`             | Catalogue-level review                      |     2 |       1 |
| 420 | `RideCostHistory`               | Catalogue-level review                      |     1 |       1 |
| 421 | `RideCreationStepper`           | Catalogue-level review                      |     1 |       1 |
| 422 | `RideEditSheet`                 | Catalogue-level review                      |     4 |       3 |
| 423 | `RideManagementCard`            | Catalogue-level review                      |    20 |      11 |
| 424 | `RidePreferenceSelector`        | Catalogue-level review                      |     3 |       1 |
| 425 | `RideReceipt`                   | Catalogue-level review                      |     8 |       1 |
| 426 | `RideRequestCard`               | Catalogue-level review                      |     7 |       1 |
| 427 | `RideScheduleSelector`          | Catalogue-level review                      |     7 |       1 |
| 428 | `RideSearchEmptyState`          | Catalogue-level review                      |     1 |       1 |
| 429 | `RideStatusTracker`             | Catalogue-level review                      |     1 |       1 |
| 430 | `RouteComparisonCard`           | Catalogue-level review                      |     3 |       1 |
| 431 | `RouteMatchIndicator`           | Catalogue-level review                      |     1 |       1 |
| 432 | `RouteSelectionCard`            | Catalogue-level review                      |     4 |       1 |
| 433 | `SavedRouteCard`                | Catalogue-level review                      |     3 |       1 |
| 434 | `SeatLayout`                    | Catalogue-level review                      |     3 |       1 |
| 435 | `UserAvailabilityIndicator`     | Catalogue-level review                      |     1 |       1 |
| 436 | `UserPreferenceBadge`           | Catalogue-level review                      |     1 |       1 |
| 437 | `VehicleCard`                   | Catalogue-level review                      |     5 |       3 |
| 438 | `VehicleInformationCard`        | Catalogue-level review                      |     6 |       3 |
| 439 | `VehicleInsuranceCard`          | Catalogue-level review                      |     3 |       1 |
| 440 | `VehicleSelector`               | Catalogue-level review                      |     3 |       1 |
| 441 | `VehicleTypeSelector`           | Catalogue-level review                      |     3 |       1 |
| 442 | `VehicleVerificationStatus`     | Catalogue-level review                      |     1 |       3 |
| 443 | `VerifiedProfileBadge`          | Catalogue-level review                      |     0 |       1 |
| 444 | `BlockUserConfirmation`         | Catalogue-level review                      |     4 |       3 |
| 445 | `ChangePickupPINSheet`          | Catalogue-level review                      |     4 |       3 |
| 446 | `ChatBubble`                    | Catalogue-level review                      |     4 |       1 |
| 447 | `ChatComposer`                  | Catalogue-level review; declaration updated |     2 |       1 |
| 448 | `CommentCard`                   | Catalogue-level review                      |     3 |       1 |
| 449 | `CommutePreferenceCard`         | Catalogue-level review                      |     3 |       1 |
| 450 | `RecurringRideCard`             | Catalogue-level review                      |     3 |       1 |
| 451 | `CommuteScheduleCard`           | Shared alias                                |     3 |       1 |
| 452 | `ContactActionSheet`            | Catalogue-level review                      |     5 |       3 |
| 453 | `ConversationListItem`          | Catalogue-level review                      |     4 |       1 |
| 454 | `EmergencyActionButton`         | Catalogue-level review                      |     1 |       1 |
| 455 | `TrustedContactCard`            | Catalogue-level review                      |     3 |       1 |
| 456 | `GroupMemberCard`               | Shared alias                                |     3 |       1 |
| 457 | `MentionInput`                  | Catalogue-level review                      |     3 |       1 |
| 458 | `MessageAttachment`             | Shared alias                                |     3 |       1 |
| 459 | `MessageStatus`                 | Catalogue-level review                      |     1 |       1 |
| 460 | `NotificationCard`              | Catalogue-level review                      |     5 |       1 |
| 461 | `NotificationGroup`             | Catalogue-level review                      |     2 |       1 |
| 462 | `PickupPINDisplay`              | Catalogue-level review                      |     2 |       1 |
| 463 | `PickupPINInput`                | Catalogue-level review                      |     3 |       1 |
| 464 | `PrivateRideGroupCard`          | Catalogue-level review                      |     3 |       1 |
| 465 | `QuickMessageSelector`          | Catalogue-level review                      |     2 |       1 |
| 466 | `ReportUserSheet`               | Catalogue-level review                      |     3 |       3 |
| 467 | `RideActivityTimeline`          | Shared alias                                |     1 |       1 |
| 468 | `RideAvailabilityIndicator`     | Catalogue-level review                      |     1 |       1 |
| 469 | `RideFilterSheet`               | Shared alias                                |     9 |       3 |
| 470 | `RideFrequencySelector`         | Shared alias                                |     3 |       1 |
| 471 | `RideSafetyStatus`              | Catalogue-level review                      |     2 |       3 |
| 472 | `RideSearchBar`                 | Catalogue-level review                      |     3 |       1 |
| 473 | `SafetyInformationCard`         | Catalogue-level review                      |     1 |       1 |
| 474 | `ShareRideSheet`                | Catalogue-level review                      |     3 |       3 |
| 475 | `SystemMessage`                 | Catalogue-level review                      |     1 |       1 |
| 476 | `UnreadMessageIndicator`        | Catalogue-level review; declaration updated |     1 |       1 |
| 477 | `VehicleDocumentCard`           | Shared alias                                |     3 |       1 |
| 478 | `VehiclePhotoGallery`           | Shared alias                                |     2 |       1 |
| 479 | `VerificationStatusCard`        | Catalogue-level review                      |     2 |       3 |
| 480 | `WeeklyRideSelector`            | Shared alias                                |     3 |       1 |
| 481 | `AreaChart`                     | Catalogue-level review                      |     3 |       1 |
| 482 | `BarChart`                      | Catalogue-level review; declaration updated |     2 |       1 |
| 483 | `ChartLegend`                   | Catalogue-level review                      |     1 |       1 |
| 484 | `ChartTooltip`                  | Catalogue-level review                      |     2 |       1 |
| 485 | `ProgressRing`                  | Catalogue-level review; declaration updated |     2 |       1 |
| 486 | `CircularProgress`              | Shared alias                                |     2 |       1 |
| 487 | `DonutChart`                    | Catalogue-level review; declaration updated |     1 |       1 |
| 488 | `HorizontalBarChart`            | Catalogue-level review; declaration updated |     1 |       1 |
| 489 | `LineChart`                     | Catalogue-level review; declaration updated |     3 |       1 |
| 490 | `Sparkline`                     | Shared alias                                |     3 |       1 |
| 491 | `StackedBarChart`               | Catalogue-level review; declaration updated |     2 |       1 |
| 492 | `TrendIndicator`                | Catalogue-level review; declaration updated |     1 |       1 |
| 493 | `BoxPlot`                       | Catalogue-level review                      |     2 |       1 |
| 494 | `ChartCard`                     | Catalogue-level review                      |     7 |       1 |
| 495 | `ChartStatusCard`               | Catalogue-level review                      |     4 |       1 |
| 496 | `GanttChart`                    | Catalogue-level review; declaration updated |     3 |       1 |
| 497 | `GaugeChart`                    | Catalogue-level review; declaration updated |     5 |       1 |
| 498 | `HeatMap`                       | Catalogue-level review                      |     2 |       1 |
| 499 | `Histogram`                     | Catalogue-level review; declaration updated |     3 |       1 |
| 500 | `PieChart`                      | Catalogue-level review                      |     3 |       3 |
| 501 | `RadarChart`                    | Catalogue-level review                      |     3 |       1 |
| 502 | `ScatterChart`                  | Catalogue-level review                      |     3 |       3 |
| 503 | `ScorePlot`                     | Catalogue-level review                      |     3 |       1 |
| 504 | `AppearanceSettingsScreen`      | Catalogue-level review                      |     8 |       1 |
| 505 | `BookingConfirmationScreen`     | Catalogue-level review                      |     2 |       1 |
| 506 | `ChatScreen`                    | Catalogue-level review                      |     4 |       1 |
| 507 | `CostSharingScreen`             | Catalogue-level review                      |     2 |       1 |
| 508 | `DriverDashboardScreen`         | Catalogue-level review                      |     3 |       1 |
| 509 | `ErrorScreen`                   | Catalogue-level review                      |     2 |       1 |
| 510 | `RideDiscoveryScreen`           | Catalogue-level review                      |     9 |       1 |
| 511 | `HomeScreen`                    | Shared alias                                |     9 |       1 |
| 512 | `LoginScreen`                   | Catalogue-level review                      |     5 |       4 |
| 513 | `NotificationCenterScreen`      | Catalogue-level review                      |     2 |       1 |
| 514 | `OfflineScreen`                 | Catalogue-level review                      |     1 |       1 |
| 515 | `OnboardingScreen`              | Catalogue-level review                      |     4 |       1 |
| 516 | `OTPVerificationScreen`         | Catalogue-level review                      |     6 |       3 |
| 517 | `PassengerDashboardScreen`      | Catalogue-level review                      |     3 |       1 |
| 518 | `PhoneVerificationScreen`       | Catalogue-level review                      |     5 |       4 |
| 519 | `ProfileScreen`                 | Catalogue-level review                      |     3 |       1 |
| 520 | `RecurringRideManagementScreen` | Catalogue-level review                      |     2 |       1 |
| 521 | `RideCreationScreen`            | Catalogue-level review                      |     5 |       1 |
| 522 | `RideHistoryScreen`             | Catalogue-level review                      |     2 |       1 |
| 523 | `RideRequestScreen`             | Catalogue-level review                      |     4 |       1 |
| 524 | `RideSearchResultsScreen`       | Catalogue-level review                      |     3 |       1 |
| 525 | `RouteSelectionScreen`          | Catalogue-level review                      |     2 |       1 |
| 526 | `SafetyCenterScreen`            | Catalogue-level review                      |     3 |       1 |
| 527 | `SettingsScreen`                | Catalogue-level review                      |     2 |       1 |
| 528 | `SplashScreen`                  | Catalogue-level review                      |     2 |       1 |
| 529 | `TemplateShell`                 | Catalogue-level review                      |     5 |       1 |
| 530 | `UpcomingRidesScreen`           | Catalogue-level review                      |     2 |       1 |
| 531 | `VehicleManagementScreen`       | Catalogue-level review                      |     3 |       1 |
| 532 | `VerificationScreen`            | Catalogue-level review                      |     2 |       3 |
