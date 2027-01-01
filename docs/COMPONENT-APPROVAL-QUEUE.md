# ORRB Pulse — Phase 0 frozen approval queue (historical)

The user superseded the approval-by-component gate with a single catalogue-wide delivery. The inventory below preserves historical sequence and review notes; see [current scope matrix](CATALOGUE-RELEASE-MATRIX.md) for actual review status. The legacy theme is now an explicit compatibility option.

Frozen against ORRB Pulse 0.4.0; W0 infrastructure is implemented separately in the Obsidian workbench checkpoint. Each numbered item is one approval-bound component cycle. W0 is a workbench-only infrastructure increment, before component 001. A cinema theme is opt-in per reviewed story, to avoid a bulk visual change to unreviewed components. App-wide default switches only once all required consumers have passed. The existing light/dark/glass modes remain available.

Inventory: 525 named component entries (377 shared Pulse, 125 rides and templates, 23 charts). 90 are syntactically detected direct aliases; other wrappers may also reuse implementations. Seven additional domain compositions are proposed, for 532 queue entries. The 359 named icon wrappers are reviewed as individual glyph cases in the IconCatalogue / ReferenceIcon cycles, not 359 independent widget rewrites. Each direct alias gets its own compatibility review and story without duplicated implementation.

The priority sequence is explicitly curated for the ride booking/active experience; subsequent groups order remaining existing public entries by source module and name, with direct alias targets placed before their alias. The ordering is fixed for approval; implementation may discover a missing dependency, in which case propose a revised queue and wait for confirmation rather than silently batching work.

## W0 — Storybook specification lab (infrastructure, not component migration)

Official React Native Web Storybook manager, shared CSF stories and native Expo workbench retained. Implement independent preview frame presets, grouped args and reset, redacted event/state log, variant isolation and code, safe-area overlays, scoped overflow/spacing instrumentation. Validate shell with a fixture; do not rewrite application components in W0. After each component, stop for approval and deliver a versioned checkpoint, stories and verification evidence (without writing new test files, per the user’s instruction). An alias cycle checks the shared implementation, exact alias contract and its unique usage.

## Ordered backlog

### A — Priority foundation and reference ride flow

1. **`PulseThemeProvider`** — approved; packages/pulse/src/theme.tsx.
2. **`Box`** — approved; packages/pulse/src/components/foundations.tsx.
3. **`Stack`** — approved; packages/pulse/src/components/foundations.tsx.
4. **`HStack`** — approved; packages/pulse/src/components/foundations.tsx.
5. **`Surface`** — approved; packages/pulse/src/components/foundations.tsx.
6. **`Text`** — approved; packages/pulse/src/components/foundations.tsx.
7. **`NumericText`** — approved; packages/pulse/src/components/foundations.tsx.
8. **`CurrencyText`** — approved; packages/pulse/src/components/foundations.tsx.
9. **`Heading`** — approved; packages/pulse/src/components/foundations.tsx.
10. **`Caption`** — approved; packages/pulse/src/components/foundations.tsx.
11. **`Label`** — approved; packages/pulse/src/components/foundations.tsx.
12. **`Icon`** — approved; packages/pulse/src/components/icons.tsx.
13. **`MotionPressable`** — approved; packages/pulse/src/motion.tsx.
14. **`MotionCollapse`** — approved; packages/pulse/src/motion.tsx.
15. **`MotionEntrance`** — approved; packages/pulse/src/motion.tsx.
16. **`Button`** — approved; packages/pulse/src/components/actions.tsx.
17. **`IconButton`** — approved; packages/pulse/src/components/actions.tsx.
18. **`Divider`** — approved; packages/pulse/src/components/foundations.tsx.
19. **`Badge`** — approved; packages/pulse/src/components/display.tsx.
20. **`Avatar`** — approved; packages/pulse/src/components/display.tsx.
21. **`RatingDisplay`** — approved; packages/pulse/src/components/display.tsx.
22. **`Checkbox`** — approved; packages/pulse/src/components/inputs.tsx.
23. **`Switch`** — approved; packages/pulse/src/components/inputs.tsx.
24. **`SegmentedControl`** — approved; packages/pulse/src/components/inputs.tsx.
25. **`BottomSheet`** — implemented, awaiting review; packages/pulse/src/components/overlays.tsx.
26. **`CopyButton`** — implemented, awaiting review; packages/pulse/src/components/actions.tsx.
27. **`Skeleton`** — implemented, awaiting review; packages/pulse/src/components/display.tsx.
28. **`HoldToConfirmButton`** — implemented, awaiting review; packages/pulse/src/components/actions.tsx.
29. **`RatingInput`** — implemented, awaiting review; packages/pulse/src/components/inputs.tsx.
30. **`SearchInput`** — implemented, awaiting review; packages/pulse/src/components/inputs.tsx.
31. **`ContextMenu`** — implemented, awaiting review; packages/pulse/src/components/overlays.tsx.
32. **`RouteSummary`** — implemented, awaiting review; packages/pulse/src/components/media-location.tsx.
33. **`SeatAvailabilityIndicator`** — implemented, awaiting review; packages/ride-components/src/rides.tsx.
34. **`IdentityVerificationStatus`** — implemented, awaiting review; packages/ride-components/src/rides.tsx.
35. **`OrganizationVerificationBadge`** — implemented, awaiting review; packages/ride-components/src/coordination.tsx.
36. **`RideTimeFareHeader`** — implemented, awaiting review; packages/ride-components/src/ride-presentation.tsx.
37. **`RideDriverVehicleSummary`** — implemented, awaiting review; packages/ride-components/src/ride-presentation.tsx.
38. **`CoRiderPrivacyPanel`** — implemented, awaiting review; packages/ride-components/src/ride-presentation.tsx.
39. **`DriverReliabilityStats`** — implemented, awaiting review; packages/ride-components/src/ride-presentation.tsx.
40. **`VerifiedIdentityLedger`** — implemented, awaiting review; packages/ride-components/src/ride-presentation.tsx.
41. **`MaskedRegistrationCopy`** — implemented, awaiting review; packages/ride-components/src/ride-presentation.tsx.
42. **`PassengerSeatSelector`** — implemented, awaiting review; packages/ride-components/src/rides.tsx.
43. **`KeyValueList`** — implemented, awaiting review; packages/pulse/src/components/display.tsx.
44. **`FareBreakdown`** — implemented, awaiting review; packages/ride-components/src/rides.tsx.
45. **`RidePolicyLinks`** — implemented, awaiting review; packages/ride-components/src/ride-presentation.tsx.
46. **`RideOfferCard`** — implemented, awaiting review; packages/ride-components/src/rides.tsx.
47. **`RideMatchCard`** — implemented, awaiting review; packages/ride-components/src/rides.tsx.
48. **`NearbyRideCard`** — implemented, awaiting review; packages/ride-components/src/rides.tsx.
49. **`RecommendedRideCard`** — implemented, awaiting review; packages/ride-components/src/rides.tsx.
50. **`UpcomingRideCard`** — implemented, awaiting review; packages/ride-components/src/rides.tsx.
51. **`RideSummaryCard`** — implemented, awaiting review; packages/ride-components/src/rides.tsx.
52. **`RideDetailsScreen`** — implemented, awaiting review; packages/ride-components/src/templates.tsx.
53. **`ActiveRideScreen`** — implemented, awaiting review; packages/ride-components/src/templates.tsx.

### B — Remaining primitives, layout and typography

54. **`Overlay`** — implementation; packages/pulse/src/components/foundations.tsx.
55. **`AbsoluteContainer`** — shared alias: Overlay; packages/pulse/src/components/foundations.tsx.
56. **`AspectRatioContainer`** — implementation; packages/pulse/src/components/foundations.tsx.
57. **`Backdrop`** — implementation; packages/pulse/src/components/foundations.tsx.
58. **`Card`** — shared alias: Surface; packages/pulse/src/components/foundations.tsx.
59. **`VStack`** — shared alias: Stack; packages/pulse/src/components/foundations.tsx.
60. **`Column`** — shared alias: VStack; packages/pulse/src/components/foundations.tsx.
61. **`Container`** — implementation; packages/pulse/src/components/foundations.tsx.
62. **`ErrorText`** — implementation; packages/pulse/src/components/foundations.tsx.
63. **`ExpandableText`** — implementation; packages/pulse/src/components/foundations.tsx.
64. **`Flex`** — shared alias: Box; packages/pulse/src/components/foundations.tsx.
65. **`GlassSurface`** — implementation; packages/pulse/src/components/foundations.tsx.
66. **`Grid`** — implementation; packages/pulse/src/components/foundations.tsx.
67. **`HelperText`** — shared alias: Caption; packages/pulse/src/components/foundations.tsx.
68. **`HighlightedText`** — implementation; packages/pulse/src/components/foundations.tsx.
69. **`KeyboardAwareContainer`** — implementation; packages/pulse/src/components/foundations.tsx.
70. **`Link`** — implementation; packages/pulse/src/components/foundations.tsx.
71. **`Paragraph`** — implementation; packages/pulse/src/components/foundations.tsx.
72. **`ResponsiveContainer`** — shared alias: Container; packages/pulse/src/components/foundations.tsx.
73. **`Row`** — shared alias: HStack; packages/pulse/src/components/foundations.tsx.
74. **`SafeAreaContainer`** — shared alias: SafeAreaView; packages/pulse/src/components/foundations.tsx.
75. **`Screen`** — implementation; packages/pulse/src/components/foundations.tsx.
76. **`ScreenContainer`** — shared alias: Screen; packages/pulse/src/components/foundations.tsx.
77. **`ScrollContainer`** — implementation; packages/pulse/src/components/foundations.tsx.
78. **`Spacer`** — implementation; packages/pulse/src/components/foundations.tsx.
79. **`TruncatedText`** — implementation; packages/pulse/src/components/foundations.tsx.
80. **`View`** — shared alias: Box; packages/pulse/src/components/foundations.tsx.
81. **`IconCatalogue`** — implementation; packages/pulse/src/components/reference-icons.tsx.
82. **`ReferenceIcon`** — implementation; packages/pulse/src/components/reference-icons.tsx.

### C — Remaining actions and state controls

83. **`ActionButton`** — implementation; packages/pulse/src/components/actions.tsx.
84. **`BackButton`** — implementation; packages/pulse/src/components/actions.tsx.
85. **`ButtonGroup`** — implementation; packages/pulse/src/components/actions.tsx.
86. **`CloseButton`** — implementation; packages/pulse/src/components/actions.tsx.
87. **`ExtendedFloatingActionButton`** — implementation; packages/pulse/src/components/actions.tsx.
88. **`FloatingActionButton`** — implementation; packages/pulse/src/components/actions.tsx.
89. **`GradientButton`** — implementation; packages/pulse/src/components/actions.tsx.
90. **`LoadingButton`** — implementation; packages/pulse/src/components/actions.tsx.
91. **`ShareButton`** — implementation; packages/pulse/src/components/actions.tsx.
92. **`ToggleButton`** — implementation; packages/pulse/src/components/actions.tsx.
93. **`ToggleButtonGroup`** — implementation; packages/pulse/src/components/actions.tsx.
94. **`AutoComplete`** — implementation; packages/pulse/src/components/inputs.tsx.
95. **`CharacterCounter`** — implementation; packages/pulse/src/components/inputs.tsx.
96. **`CheckboxCard`** — implementation; packages/pulse/src/components/inputs.tsx.
97. **`CheckboxGroup`** — implementation; packages/pulse/src/components/inputs.tsx.
98. **`Counter`** — implementation; packages/pulse/src/components/inputs.tsx.
99. **`CurrencyInput`** — implementation; packages/pulse/src/components/inputs.tsx.
100.  **`FormSection`** — implementation; packages/pulse/src/components/inputs.tsx.
101.  **`Fieldset`** — shared alias: FormSection; packages/pulse/src/components/inputs.tsx.
102.  **`FormField`** — implementation; packages/pulse/src/components/inputs.tsx.
103.  **`FormGroup`** — implementation; packages/pulse/src/components/inputs.tsx.
104.  **`InputAdornment`** — implementation; packages/pulse/src/components/inputs.tsx.
105.  **`MaskedInput`** — implementation; packages/pulse/src/components/inputs.tsx.
106.  **`NumericInput`** — implementation; packages/pulse/src/components/inputs.tsx.
107.  **`OTPInput`** — implementation; packages/pulse/src/components/inputs.tsx.
108.  **`PasswordInput`** — implementation; packages/pulse/src/components/inputs.tsx.
109.  **`PhoneNumberInput`** — implementation; packages/pulse/src/components/inputs.tsx.
110.  **`PINInput`** — implementation; packages/pulse/src/components/inputs.tsx.
111.  **`RadioButton`** — implementation; packages/pulse/src/components/inputs.tsx.
112.  **`RadioCard`** — implementation; packages/pulse/src/components/inputs.tsx.
113.  **`RadioGroup`** — implementation; packages/pulse/src/components/inputs.tsx.
114.  **`RangeSlider`** — implementation; packages/pulse/src/components/inputs.tsx.
115.  **`Slider`** — implementation; packages/pulse/src/components/inputs.tsx.
116.  **`StepperInput`** — shared alias: Counter; packages/pulse/src/components/inputs.tsx.
117.  **`SwitchWithLabel`** — shared alias: Switch; packages/pulse/src/components/inputs.tsx.
118.  **`TextArea`** — implementation; packages/pulse/src/components/inputs.tsx.
119.  **`TextInput`** — implementation; packages/pulse/src/components/inputs.tsx.
120.  **`ValidationMessage`** — shared alias: ErrorText; packages/pulse/src/components/inputs.tsx.

### D — Navigation, disclosure, overlays and gestures

121. **`ActionSheet`** — implementation; packages/pulse/src/components/overlays.tsx.
122. **`AlertDialog`** — implementation; packages/pulse/src/components/overlays.tsx.
123. **`ConfirmationDialog`** — implementation; packages/pulse/src/components/overlays.tsx.
124. **`Select`** — implementation; packages/pulse/src/components/overlays.tsx.
125. **`Dropdown`** — shared alias: Select; packages/pulse/src/components/overlays.tsx.
126. **`DropdownMenu`** — shared alias: ContextMenu; packages/pulse/src/components/overlays.tsx.
127. **`FilterSheet`** — implementation; packages/pulse/src/components/overlays.tsx.
128. **`FloatingMenu`** — shared alias: ContextMenu; packages/pulse/src/components/overlays.tsx.
129. **`FullScreenBottomSheet`** — implementation; packages/pulse/src/components/overlays.tsx.
130. **`FullScreenDialog`** — implementation; packages/pulse/src/components/overlays.tsx.
131. **`Modal`** — implementation; packages/pulse/src/components/overlays.tsx.
132. **`MultiSelect`** — implementation; packages/pulse/src/components/overlays.tsx.
133. **`SelectionSheet`** — implementation; packages/pulse/src/components/overlays.tsx.
134. **`SplitButton`** — implementation; packages/pulse/src/components/overlays.tsx.
135. **`Tooltip`** — implementation; packages/pulse/src/components/overlays.tsx.
136. **`AppBar`** — implementation; packages/pulse/src/components/navigation.tsx.
137. **`BottomNavigation`** — implementation; packages/pulse/src/components/navigation.tsx.
138. **`FloatingTabBar`** — implementation; packages/pulse/src/components/navigation.tsx.
139. **`LargeTitleHeader`** — implementation; packages/pulse/src/components/navigation.tsx.
140. **`NavigationHeader`** — shared alias: AppBar; packages/pulse/src/components/navigation.tsx.
141. **`NavigationRail`** — implementation; packages/pulse/src/components/navigation.tsx.
142. **`ProgressStepper`** — implementation; packages/pulse/src/components/navigation.tsx.
143. **`ScrollableTabs`** — implementation; packages/pulse/src/components/navigation.tsx.
144. **`Stepper`** — implementation; packages/pulse/src/components/navigation.tsx.
145. **`StickyFooter`** — implementation; packages/pulse/src/components/navigation.tsx.
146. **`StickyHeader`** — implementation; packages/pulse/src/components/navigation.tsx.
147. **`Tabs`** — shared alias: SegmentedControl; packages/pulse/src/components/navigation.tsx.
148. **`TabView`** — implementation; packages/pulse/src/components/navigation.tsx.
149. **`GestureSurface`** — implementation; packages/pulse/src/components/interactions.tsx.
150. **`LongPressAction`** — implementation; packages/pulse/src/components/interactions.tsx.
151. **`NavigationDrawer`** — implementation; packages/pulse/src/components/interactions.tsx.
152. **`PressableSurface`** — implementation; packages/pulse/src/components/interactions.tsx.
153. **`ReorderableList`** — implementation; packages/pulse/src/components/interactions.tsx.
154. **`ScreenTransition`** — implementation; packages/pulse/src/components/interactions.tsx.
155. **`SwipeableRow`** — implementation; packages/pulse/src/components/interactions.tsx.
156. **`SwipeableCard`** — shared alias: SwipeableRow; packages/pulse/src/components/interactions.tsx.
157. **`SwipeableListItem`** — shared alias: SwipeableRow; packages/pulse/src/components/interactions.tsx.
158. **`SwipeAction`** — shared alias: SwipeableRow; packages/pulse/src/components/interactions.tsx.
159. **`SwipeToConfirm`** — implementation; packages/pulse/src/components/interactions.tsx.

### E — Data display, statuses and feedback

160. **`Accordion`** — implementation; packages/pulse/src/components/display.tsx.
161. **`AccordionGroup`** — implementation; packages/pulse/src/components/display.tsx.
162. **`Timeline`** — implementation; packages/pulse/src/components/display.tsx.
163. **`ActivityFeed`** — shared alias: Timeline; packages/pulse/src/components/display.tsx.
164. **`Loader`** — implementation; packages/pulse/src/components/display.tsx.
165. **`ActivityIndicator`** — shared alias: Loader; packages/pulse/src/components/display.tsx.
166. **`AvatarGroup`** — implementation; packages/pulse/src/components/display.tsx.
167. **`Banner`** — implementation; packages/pulse/src/components/display.tsx.
168. **`Carousel`** — implementation; packages/pulse/src/components/display.tsx.
169. **`CarouselPagination`** — implementation; packages/pulse/src/components/display.tsx.
170. **`Chip`** — implementation; packages/pulse/src/components/display.tsx.
171. **`CollapsibleContainer`** — shared alias: Accordion; packages/pulse/src/components/display.tsx.
172. **`DescriptionList`** — shared alias: KeyValueList; packages/pulse/src/components/display.tsx.
173. **`EmptyState`** — implementation; packages/pulse/src/components/display.tsx.
174. **`ErrorBoundary`** — implementation; packages/pulse/src/components/display.tsx.
175. **`ErrorState`** — implementation; packages/pulse/src/components/display.tsx.
176. **`ExpandableContainer`** — shared alias: Accordion; packages/pulse/src/components/display.tsx.
177. **`ExpandableList`** — shared alias: AccordionGroup; packages/pulse/src/components/display.tsx.
178. **`FilterChip`** — implementation; packages/pulse/src/components/display.tsx.
179. **`ImageGallery`** — implementation; packages/pulse/src/components/display.tsx.
180. **`ImageViewer`** — implementation; packages/pulse/src/components/display.tsx.
181. **`InfiniteScroll`** — implementation; packages/pulse/src/components/display.tsx.
182. **`InformationCard`** — implementation; packages/pulse/src/components/display.tsx.
183. **`InlineAlert`** — implementation; packages/pulse/src/components/display.tsx.
184. **`KPICard`** — implementation; packages/pulse/src/components/display.tsx.
185. **`LinearProgress`** — implementation; packages/pulse/src/components/display.tsx.
186. **`List`** — implementation; packages/pulse/src/components/display.tsx.
187. **`ListItem`** — implementation; packages/pulse/src/components/display.tsx.
188. **`MaintenanceState`** — implementation; packages/pulse/src/components/display.tsx.
189. **`MediaPreview`** — shared alias: ImageViewer; packages/pulse/src/components/display.tsx.
190. **`MobileDataCard`** — implementation; packages/pulse/src/components/display.tsx.
191. **`MobileDataTable`** — implementation; packages/pulse/src/components/display.tsx.
192. **`NetworkStatus`** — implementation; packages/pulse/src/components/display.tsx.
193. **`Notification`** — implementation; packages/pulse/src/components/display.tsx.
194. **`OfflineState`** — implementation; packages/pulse/src/components/display.tsx.
195. **`PermissionState`** — implementation; packages/pulse/src/components/display.tsx.
196. **`PhotoGallery`** — shared alias: ImageGallery; packages/pulse/src/components/display.tsx.
197. **`ProgressCard`** — implementation; packages/pulse/src/components/display.tsx.
198. **`PullToRefresh`** — implementation; packages/pulse/src/components/display.tsx.
199. **`RetryState`** — implementation; packages/pulse/src/components/display.tsx.
200. **`SectionList`** — implementation; packages/pulse/src/components/display.tsx.
201. **`SelectionCard`** — implementation; packages/pulse/src/components/display.tsx.
202. **`Snackbar`** — implementation; packages/pulse/src/components/display.tsx.
203. **`StatisticCard`** — implementation; packages/pulse/src/components/display.tsx.
204. **`StatusBadge`** — implementation; packages/pulse/src/components/display.tsx.
205. **`StatusCard`** — implementation; packages/pulse/src/components/display.tsx.
206. **`StatusChip`** — implementation; packages/pulse/src/components/display.tsx.
207. **`StatusIndicator`** — implementation; packages/pulse/src/components/display.tsx.
208. **`SuccessState`** — implementation; packages/pulse/src/components/display.tsx.
209. **`SummaryCard`** — implementation; packages/pulse/src/components/display.tsx.
210. **`SwipeableCarousel`** — shared alias: Carousel; packages/pulse/src/components/display.tsx.
211. **`Toast`** — implementation; packages/pulse/src/components/display.tsx.
212. **`UpdateAvailableState`** — implementation; packages/pulse/src/components/display.tsx.
213. **`VirtualizedList`** — shared alias: List; packages/pulse/src/components/display.tsx.
214. **`WarningState`** — implementation; packages/pulse/src/components/display.tsx.

### F — Map, scheduling, media and device interaction

215. **`AddressCard`** — implementation; packages/pulse/src/components/media-location.tsx.
216. **`AttachmentCard`** — implementation; packages/pulse/src/components/media-location.tsx.
217. **`AttachmentList`** — implementation; packages/pulse/src/components/media-location.tsx.
218. **`CameraPicker`** — implementation; packages/pulse/src/components/media-location.tsx.
219. **`CurrentLocationButton`** — implementation; packages/pulse/src/components/media-location.tsx.
220. **`DistanceIndicator`** — implementation; packages/pulse/src/components/media-location.tsx.
221. **`DocumentPicker`** — implementation; packages/pulse/src/components/media-location.tsx.
222. **`EstimatedArrivalIndicator`** — implementation; packages/pulse/src/components/media-location.tsx.
223. **`FileTypeIcon`** — implementation; packages/pulse/src/components/media-location.tsx.
224. **`FileUploader`** — implementation; packages/pulse/src/components/media-location.tsx.
225. **`FullScreenImageViewer`** — implementation; packages/pulse/src/components/media-location.tsx.
226. **`ImagePicker`** — implementation; packages/pulse/src/components/media-location.tsx.
227. **`LocationPermissionState`** — implementation; packages/pulse/src/components/media-location.tsx.
228. **`LocationPicker`** — implementation; packages/pulse/src/components/media-location.tsx.
229. **`LocationSearch`** — implementation; packages/pulse/src/components/media-location.tsx.
230. **`MapBottomSheet`** — shared alias: BottomSheet; packages/pulse/src/components/media-location.tsx.
231. **`MapContainer`** — implementation; packages/pulse/src/components/media-location.tsx.
232. **`ProfilePhotoPicker`** — implementation; packages/pulse/src/components/media-location.tsx.
233. **`SavedLocationCard`** — shared alias: AddressCard; packages/pulse/src/components/media-location.tsx.
234. **`UploadProgress`** — shared alias: LinearProgress; packages/pulse/src/components/media-location.tsx.
235. **`TimeSlotPicker`** — implementation; packages/pulse/src/components/scheduling.tsx.
236. **`AvailabilitySelector`** — shared alias: TimeSlotPicker; packages/pulse/src/components/scheduling.tsx.
237. **`Calendar`** — implementation; packages/pulse/src/components/scheduling.tsx.
238. **`CalendarStrip`** — implementation; packages/pulse/src/components/scheduling.tsx.
239. **`Countdown`** — implementation; packages/pulse/src/components/scheduling.tsx.
240. **`DatePicker`** — implementation; packages/pulse/src/components/scheduling.tsx.
241. **`DateRangePicker`** — implementation; packages/pulse/src/components/scheduling.tsx.
242. **`DateTimePicker`** — implementation; packages/pulse/src/components/scheduling.tsx.
243. **`DurationPicker`** — implementation; packages/pulse/src/components/scheduling.tsx.
244. **`MonthView`** — shared alias: Calendar; packages/pulse/src/components/scheduling.tsx.
245. **`WeekdaySelector`** — implementation; packages/pulse/src/components/scheduling.tsx.
246. **`RecurrenceSelector`** — shared alias: WeekdaySelector; packages/pulse/src/components/scheduling.tsx.
247. **`TimePicker`** — implementation; packages/pulse/src/components/scheduling.tsx.
248. **`TimeRangePicker`** — implementation; packages/pulse/src/components/scheduling.tsx.
249. **`WeekView`** — shared alias: CalendarStrip; packages/pulse/src/components/scheduling.tsx.
250. **`CollapsibleHeader`** — implementation; packages/pulse/src/components/additions.tsx.
251. **`CountryCodePicker`** — implementation; packages/pulse/src/components/additions.tsx.
252. **`DocumentPreview`** — implementation; packages/pulse/src/components/additions.tsx.
253. **`DraggableBottomSheet`** — implementation; packages/pulse/src/components/additions.tsx.
254. **`DriverLocationMarker`** — implementation; packages/pulse/src/components/additions.tsx.
255. **`DropOffMarker`** — implementation; packages/pulse/src/components/additions.tsx.
256. **`FullScreenOverlay`** — implementation; packages/pulse/src/components/additions.tsx.
257. **`MapControls`** — implementation; packages/pulse/src/components/additions.tsx.
258. **`MapMarker`** — implementation; packages/pulse/src/components/additions.tsx.
259. **`NavigationBadge`** — implementation; packages/pulse/src/components/additions.tsx.
260. **`PickupMarker`** — implementation; packages/pulse/src/components/additions.tsx.
261. **`Popover`** — implementation; packages/pulse/src/components/additions.tsx.
262. **`Portal`** — implementation; packages/pulse/src/components/additions.tsx.
263. **`RichTextViewer`** — implementation; packages/pulse/src/components/additions.tsx.
264. **`RoutePolyline`** — implementation; packages/pulse/src/components/additions.tsx.
265. **`RoutePreview`** — implementation; packages/pulse/src/components/additions.tsx.
266. **`ScheduleCard`** — implementation; packages/pulse/src/components/additions.tsx.
267. **`ScheduleTimeline`** — shared alias: Timeline; packages/pulse/src/components/additions.tsx.
268. **`Shimmer`** — implementation; packages/pulse/src/components/additions.tsx.
269. **`StickyContainer`** — implementation; packages/pulse/src/components/additions.tsx.
270. **`WaypointMarker`** — implementation; packages/pulse/src/components/additions.tsx.
271. **`ZoomableImage`** — implementation; packages/pulse/src/components/additions.tsx.
272. **`DraggableItem`** — implementation; packages/pulse/src/components/advanced-media.tsx.
273. **`ImageCropper`** — implementation; packages/pulse/src/components/advanced-media.tsx.
274. **`PinchToZoom`** — implementation; packages/pulse/src/components/advanced-media.tsx.
275. **`VideoPreview`** — implementation; packages/pulse/src/components/advanced-media.tsx.

### G — Reference controls and complex data/workflows

276. **`AdaptiveMenu`** — implementation; packages/pulse/src/components/reference-controls.tsx.
277. **`Arrow`** — implementation; packages/pulse/src/components/reference-controls.tsx.
278. **`AutoCompleteWithActionButton`** — implementation; packages/pulse/src/components/reference-controls.tsx.
279. **`Breadcrumbs`** — implementation; packages/pulse/src/components/reference-controls.tsx.
280. **`CanvasActions`** — implementation; packages/pulse/src/components/reference-controls.tsx.
281. **`CodeSnippet`** — implementation; packages/pulse/src/components/reference-controls.tsx.
282. **`ColorSelector`** — implementation; packages/pulse/src/components/reference-controls.tsx.
283. **`CssBaseline`** — implementation; packages/pulse/src/components/reference-controls.tsx.
284. **`CustomStyleWrapper`** — shared alias: Box; packages/pulse/src/components/reference-controls.tsx.
285. **`CustomTabPanel`** — implementation; packages/pulse/src/components/reference-controls.tsx.
286. **`Popper`** — implementation; packages/pulse/src/components/reference-controls.tsx.
287. **`Drawer`** — shared alias: Popper; packages/pulse/src/components/reference-controls.tsx.
288. **`ExpandCollapse`** — implementation; packages/pulse/src/components/reference-controls.tsx.
289. **`FormControl`** — implementation; packages/pulse/src/components/reference-controls.tsx.
290. **`FormControlLabel`** — implementation; packages/pulse/src/components/reference-controls.tsx.
291. **`FormLabel`** — shared alias: Label; packages/pulse/src/components/reference-controls.tsx.
292. **`FullscreenWidgetView`** — implementation; packages/pulse/src/components/reference-controls.tsx.
293. **`Highlighter`** — implementation; packages/pulse/src/components/reference-controls.tsx.
294. **`InlineEdit`** — implementation; packages/pulse/src/components/reference-controls.tsx.
295. **`LinearProgressWithLabel`** — implementation; packages/pulse/src/components/reference-controls.tsx.
296. **`Marker`** — implementation; packages/pulse/src/components/reference-controls.tsx.
297. **`Menu`** — shared alias: AdaptiveMenu; packages/pulse/src/components/reference-controls.tsx.
298. **`MenuItem`** — implementation; packages/pulse/src/components/reference-controls.tsx.
299. **`ModalFloatingPanel`** — shared alias: Popper; packages/pulse/src/components/reference-controls.tsx.
300. **`PhoneNumber`** — shared alias: PhoneNumberInput; packages/pulse/src/components/reference-controls.tsx.
301. **`Progressbar`** — shared alias: LinearProgress; packages/pulse/src/components/reference-controls.tsx.
302. **`ThemeProvider`** — implementation; packages/pulse/src/components/reference-controls.tsx.
303. **`PulseNativeThemeProvider`** — shared alias: ThemeProvider; packages/pulse/src/components/reference-controls.tsx.
304. **`Radio`** — shared alias: RadioButton; packages/pulse/src/components/reference-controls.tsx.
305. **`Region`** — shared alias: Box; packages/pulse/src/components/reference-controls.tsx.
306. **`Search`** — shared alias: SearchInput; packages/pulse/src/components/reference-controls.tsx.
307. **`SelectWithActionButton`** — implementation; packages/pulse/src/components/reference-controls.tsx.
308. **`SliderWithLabel`** — implementation; packages/pulse/src/components/reference-controls.tsx.
309. **`StyledButtonGroup`** — implementation; packages/pulse/src/components/reference-controls.tsx.
310. **`Tab`** — implementation; packages/pulse/src/components/reference-controls.tsx.
311. **`TallyCounter`** — shared alias: Counter; packages/pulse/src/components/reference-controls.tsx.
312. **`TextField`** — implementation; packages/pulse/src/components/reference-controls.tsx.
313. **`Textbox`** — shared alias: TextField; packages/pulse/src/components/reference-controls.tsx.
314. **`Typography`** — shared alias: Text; packages/pulse/src/components/reference-controls.tsx.
315. **`WrapperLabel`** — shared alias: FormControl; packages/pulse/src/components/reference-controls.tsx.
316. **`ZoomControl`** — implementation; packages/pulse/src/components/reference-controls.tsx.
317. **`ZoomSelect`** — implementation; packages/pulse/src/components/reference-controls.tsx.
318. **`CustomRowExpandByCell`** — implementation; packages/pulse/src/components/reference-data.tsx.
319. **`DataGrid`** — implementation; packages/pulse/src/components/reference-data.tsx.
320. **`DataGridToolbar`** — implementation; packages/pulse/src/components/reference-data.tsx.
321. **`DataGridWidget`** — shared alias: DataGrid; packages/pulse/src/components/reference-data.tsx.
322. **`EventCard`** — implementation; packages/pulse/src/components/reference-data.tsx.
323. **`FeatureIntro`** — implementation; packages/pulse/src/components/reference-data.tsx.
324. **`Footer`** — implementation; packages/pulse/src/components/reference-data.tsx.
325. **`Header`** — implementation; packages/pulse/src/components/reference-data.tsx.
326. **`SideNav`** — implementation; packages/pulse/src/components/reference-data.tsx.
327. **`LeftNav`** — shared alias: SideNav; packages/pulse/src/components/reference-data.tsx.
328. **`MRTGrid`** — shared alias: DataGrid; packages/pulse/src/components/reference-data.tsx.
329. **`Pagination`** — implementation; packages/pulse/src/components/reference-data.tsx.
330. **`SelectWithCRUD`** — implementation; packages/pulse/src/components/reference-data.tsx.
331. **`SelectWithDataGrid`** — implementation; packages/pulse/src/components/reference-data.tsx.
332. **`Status`** — implementation; packages/pulse/src/components/reference-data.tsx.
333. **`StatusFilterBar`** — implementation; packages/pulse/src/components/reference-data.tsx.
334. **`Table`** — shared alias: DataGrid; packages/pulse/src/components/reference-data.tsx.
335. **`TransferList`** — implementation; packages/pulse/src/components/reference-data.tsx.
336. **`TreeView`** — implementation; packages/pulse/src/components/reference-data.tsx.
337. **`VersionCard`** — implementation; packages/pulse/src/components/reference-data.tsx.
338. **`AttachmentPreviewModal`** — implementation; packages/pulse/src/components/reference-workflows.tsx.
339. **`Attachments`** — implementation; packages/pulse/src/components/reference-workflows.tsx.
340. **`DocumentRenderer`** — implementation; packages/pulse/src/components/reference-workflows.tsx.
341. **`ElectronicSignature`** — implementation; packages/pulse/src/components/reference-workflows.tsx.
342. **`ElectonicSignature`** — shared alias: ElectronicSignature; packages/pulse/src/components/reference-workflows.tsx.
343. **`EmptyRecord`** — shared alias: EmptyState; packages/pulse/src/components/reference-workflows.tsx.
344. **`EvidenceAndAttachments`** — implementation; packages/pulse/src/components/reference-workflows.tsx.
345. **`EvidenceUpload`** — implementation; packages/pulse/src/components/reference-workflows.tsx.
346. **`EvidenceUploadBar`** — shared alias: EvidenceUpload; packages/pulse/src/components/reference-workflows.tsx.
347. **`Flyout`** — implementation; packages/pulse/src/components/reference-workflows.tsx.
348. **`FlyoutErrorBoundary`** — shared alias: ErrorBoundary; packages/pulse/src/components/reference-workflows.tsx.
349. **`Login`** — implementation; packages/pulse/src/components/reference-workflows.tsx.
350. **`RichTextEditor`** — implementation; packages/pulse/src/components/reference-workflows.tsx.
351. **`SmartCapture`** — implementation; packages/pulse/src/components/reference-workflows.tsx.
352. **`TaskList`** — implementation; packages/pulse/src/components/reference-workflows.tsx.
353. **`UploadFileList`** — shared alias: AttachmentList; packages/pulse/src/components/reference-workflows.tsx.
354. **`AdornmentButton`** — shared alias: IconButton; packages/pulse/src/components/reference-patterns.tsx.
355. **`AIFormBuilder`** — implementation; packages/pulse/src/components/reference-patterns.tsx.
356. **`AuditTrailComparison`** — implementation; packages/pulse/src/components/reference-patterns.tsx.
357. **`AvatarSplitGroup`** — implementation; packages/pulse/src/components/reference-patterns.tsx.
358. **`BreadcrumbLegendsPanel`** — implementation; packages/pulse/src/components/reference-patterns.tsx.
359. **`Canvas`** — implementation; packages/pulse/src/components/reference-patterns.tsx.
360. **`CollapsibleToggleSidePanel`** — implementation; packages/pulse/src/components/reference-patterns.tsx.
361. **`Configuration`** — implementation; packages/pulse/src/components/reference-patterns.tsx.
362. **`Create`** — implementation; packages/pulse/src/components/reference-patterns.tsx.
363. **`CRUD`** — implementation; packages/pulse/src/components/reference-patterns.tsx.
364. **`Dashboard`** — implementation; packages/pulse/src/components/reference-patterns.tsx.
365. **`DataGridComparison`** — implementation; packages/pulse/src/components/reference-patterns.tsx.
366. **`DatahubDashboard`** — implementation; packages/pulse/src/components/reference-patterns.tsx.
367. **`DatahubDahboard`** — shared alias: DatahubDashboard; packages/pulse/src/components/reference-patterns.tsx.
368. **`DraggableListItem`** — shared alias: DraggableItem; packages/pulse/src/components/reference-patterns.tsx.
369. **`Edit`** — implementation; packages/pulse/src/components/reference-patterns.tsx.
370. **`FormPage`** — implementation; packages/pulse/src/components/reference-patterns.tsx.
371. **`ElectronicDataCapture`** — shared alias: FormPage; packages/pulse/src/components/reference-patterns.tsx.
372. **`EntityDashboard`** — implementation; packages/pulse/src/components/reference-patterns.tsx.
373. **`EvidenceFlyout`** — implementation; packages/pulse/src/components/reference-patterns.tsx.
374. **`FooterActionsPanel`** — implementation; packages/pulse/src/components/reference-patterns.tsx.
375. **`FreeflowDashboard`** — implementation; packages/pulse/src/components/reference-patterns.tsx.
376. **`HeaderActionsPanel`** — implementation; packages/pulse/src/components/reference-patterns.tsx.
377. **`HighLighter`** — shared alias: Highlighter; packages/pulse/src/components/reference-patterns.tsx.
378. **`Inventory`** — shared alias: DataGrid; packages/pulse/src/components/reference-patterns.tsx.
379. **`ListingPage`** — shared alias: DataGrid; packages/pulse/src/components/reference-patterns.tsx.
380. **`MetaData`** — implementation; packages/pulse/src/components/reference-patterns.tsx.
381. **`NavigationBar`** — shared alias: BottomNavigation; packages/pulse/src/components/reference-patterns.tsx.
382. **`PageBodyContentPanel`** — implementation; packages/pulse/src/components/reference-patterns.tsx.
383. **`PageNotFound`** — implementation; packages/pulse/src/components/reference-patterns.tsx.
384. **`Profile`** — implementation; packages/pulse/src/components/reference-patterns.tsx.
385. **`ProgressbarWithLabel`** — shared alias: LinearProgressWithLabel; packages/pulse/src/components/reference-patterns.tsx.
386. **`RolesAndUser`** — implementation; packages/pulse/src/components/reference-patterns.tsx.
387. **`Section`** — implementation; packages/pulse/src/components/reference-patterns.tsx.
388. **`SidePanel`** — implementation; packages/pulse/src/components/reference-patterns.tsx.
389. **`StatusFilterTogglePanel`** — shared alias: StatusFilterBar; packages/pulse/src/components/reference-patterns.tsx.
390. **`StepperHeaderPanel`** — implementation; packages/pulse/src/components/reference-patterns.tsx.
391. **`SuggestionGroup`** — implementation; packages/pulse/src/components/reference-patterns.tsx.
392. **`SuggestionItem`** — implementation; packages/pulse/src/components/reference-patterns.tsx.
393. **`TabsStatusFilterPanel`** — implementation; packages/pulse/src/components/reference-patterns.tsx.
394. **`Taxonomy`** — shared alias: TreeView; packages/pulse/src/components/reference-patterns.tsx.
395. **`TransferTasks`** — shared alias: TransferList; packages/pulse/src/components/reference-patterns.tsx.
396. **`Workflow`** — implementation; packages/pulse/src/components/reference-patterns.tsx.
397. **`WorkspaceCard`** — implementation; packages/pulse/src/components/reference-patterns.tsx.

### H — Remaining ride domain components

398. **`CostSharingCard`** — implementation; packages/ride-components/src/rides.tsx.
399. **`DriverPassengerModeSelector`** — implementation; packages/ride-components/src/rides.tsx.
400. **`DriverProfileCard`** — implementation; packages/ride-components/src/rides.tsx.
401. **`DriverRatingCard`** — implementation; packages/ride-components/src/rides.tsx.
402. **`DropOffPointCard`** — implementation; packages/ride-components/src/rides.tsx.
403. **`EstimatedSavingsCard`** — implementation; packages/ride-components/src/rides.tsx.
404. **`ExpenseSplitCard`** — implementation; packages/ride-components/src/rides.tsx.
405. **`PassengerList`** — implementation; packages/ride-components/src/rides.tsx.
406. **`PassengerProfileCard`** — implementation; packages/ride-components/src/rides.tsx.
407. **`PassengerRatingCard`** — implementation; packages/ride-components/src/rides.tsx.
408. **`PassengerRequestCard`** — implementation; packages/ride-components/src/rides.tsx.
409. **`PaymentMethodCard`** — implementation; packages/ride-components/src/rides.tsx.
410. **`PaymentStatus`** — implementation; packages/ride-components/src/rides.tsx.
411. **`PaymentSummary`** — implementation; packages/ride-components/src/rides.tsx.
412. **`PerSeatCost`** — implementation; packages/ride-components/src/rides.tsx.
413. **`PickupPointCard`** — implementation; packages/ride-components/src/rides.tsx.
414. **`ProfileCompletionCard`** — implementation; packages/ride-components/src/rides.tsx.
415. **`RecurringRideCalendar`** — shared alias: WeekdaySelector; packages/ride-components/src/rides.tsx.
416. **`RideCancellationSheet`** — implementation; packages/ride-components/src/rides.tsx.
417. **`RideCompletionCard`** — implementation; packages/ride-components/src/rides.tsx.
418. **`RideCostBreakdown`** — implementation; packages/ride-components/src/rides.tsx.
419. **`RideCostEstimator`** — implementation; packages/ride-components/src/rides.tsx.
420. **`RideCostHistory`** — implementation; packages/ride-components/src/rides.tsx.
421. **`RideCreationStepper`** — implementation; packages/ride-components/src/rides.tsx.
422. **`RideEditSheet`** — implementation; packages/ride-components/src/rides.tsx.
423. **`RideManagementCard`** — implementation; packages/ride-components/src/rides.tsx.
424. **`RidePreferenceSelector`** — implementation; packages/ride-components/src/rides.tsx.
425. **`RideReceipt`** — implementation; packages/ride-components/src/rides.tsx.
426. **`RideRequestCard`** — implementation; packages/ride-components/src/rides.tsx.
427. **`RideScheduleSelector`** — implementation; packages/ride-components/src/rides.tsx.
428. **`RideSearchEmptyState`** — implementation; packages/ride-components/src/rides.tsx.
429. **`RideStatusTracker`** — implementation; packages/ride-components/src/rides.tsx.
430. **`RouteComparisonCard`** — implementation; packages/ride-components/src/rides.tsx.
431. **`RouteMatchIndicator`** — implementation; packages/ride-components/src/rides.tsx.
432. **`RouteSelectionCard`** — implementation; packages/ride-components/src/rides.tsx.
433. **`SavedRouteCard`** — implementation; packages/ride-components/src/rides.tsx.
434. **`SeatLayout`** — implementation; packages/ride-components/src/rides.tsx.
435. **`UserAvailabilityIndicator`** — implementation; packages/ride-components/src/rides.tsx.
436. **`UserPreferenceBadge`** — implementation; packages/ride-components/src/rides.tsx.
437. **`VehicleCard`** — implementation; packages/ride-components/src/rides.tsx.
438. **`VehicleInformationCard`** — implementation; packages/ride-components/src/rides.tsx.
439. **`VehicleInsuranceCard`** — implementation; packages/ride-components/src/rides.tsx.
440. **`VehicleSelector`** — implementation; packages/ride-components/src/rides.tsx.
441. **`VehicleTypeSelector`** — implementation; packages/ride-components/src/rides.tsx.
442. **`VehicleVerificationStatus`** — implementation; packages/ride-components/src/rides.tsx.
443. **`VerifiedProfileBadge`** — implementation; packages/ride-components/src/rides.tsx.
444. **`BlockUserConfirmation`** — implementation; packages/ride-components/src/coordination.tsx.
445. **`ChangePickupPINSheet`** — implementation; packages/ride-components/src/coordination.tsx.
446. **`ChatBubble`** — implementation; packages/ride-components/src/coordination.tsx.
447. **`ChatComposer`** — implementation; packages/ride-components/src/coordination.tsx.
448. **`CommentCard`** — implementation; packages/ride-components/src/coordination.tsx.
449. **`CommutePreferenceCard`** — implementation; packages/ride-components/src/coordination.tsx.
450. **`RecurringRideCard`** — implementation; packages/ride-components/src/coordination.tsx.
451. **`CommuteScheduleCard`** — shared alias: RecurringRideCard; packages/ride-components/src/coordination.tsx.
452. **`ContactActionSheet`** — implementation; packages/ride-components/src/coordination.tsx.
453. **`ConversationListItem`** — implementation; packages/ride-components/src/coordination.tsx.
454. **`EmergencyActionButton`** — implementation; packages/ride-components/src/coordination.tsx.
455. **`TrustedContactCard`** — implementation; packages/ride-components/src/coordination.tsx.
456. **`GroupMemberCard`** — shared alias: TrustedContactCard; packages/ride-components/src/coordination.tsx.
457. **`MentionInput`** — implementation; packages/ride-components/src/coordination.tsx.
458. **`MessageAttachment`** — shared alias: AttachmentCard; packages/ride-components/src/coordination.tsx.
459. **`MessageStatus`** — implementation; packages/ride-components/src/coordination.tsx.
460. **`NotificationCard`** — implementation; packages/ride-components/src/coordination.tsx.
461. **`NotificationGroup`** — implementation; packages/ride-components/src/coordination.tsx.
462. **`PickupPINDisplay`** — implementation; packages/ride-components/src/coordination.tsx.
463. **`PickupPINInput`** — implementation; packages/ride-components/src/coordination.tsx.
464. **`PrivateRideGroupCard`** — implementation; packages/ride-components/src/coordination.tsx.
465. **`QuickMessageSelector`** — implementation; packages/ride-components/src/coordination.tsx.
466. **`ReportUserSheet`** — implementation; packages/ride-components/src/coordination.tsx.
467. **`RideActivityTimeline`** — shared alias: Timeline; packages/ride-components/src/coordination.tsx.
468. **`RideAvailabilityIndicator`** — implementation; packages/ride-components/src/coordination.tsx.
469. **`RideFilterSheet`** — shared alias: FilterSheet; packages/ride-components/src/coordination.tsx.
470. **`RideFrequencySelector`** — shared alias: WeekdaySelector; packages/ride-components/src/coordination.tsx.
471. **`RideSafetyStatus`** — implementation; packages/ride-components/src/coordination.tsx.
472. **`RideSearchBar`** — implementation; packages/ride-components/src/coordination.tsx.
473. **`SafetyInformationCard`** — implementation; packages/ride-components/src/coordination.tsx.
474. **`ShareRideSheet`** — implementation; packages/ride-components/src/coordination.tsx.
475. **`SystemMessage`** — implementation; packages/ride-components/src/coordination.tsx.
476. **`UnreadMessageIndicator`** — implementation; packages/ride-components/src/coordination.tsx.
477. **`VehicleDocumentCard`** — shared alias: AttachmentCard; packages/ride-components/src/coordination.tsx.
478. **`VehiclePhotoGallery`** — shared alias: ImageGallery; packages/ride-components/src/coordination.tsx.
479. **`VerificationStatusCard`** — implementation; packages/ride-components/src/coordination.tsx.
480. **`WeeklyRideSelector`** — shared alias: WeekdaySelector; packages/ride-components/src/coordination.tsx.

### I — Charts and analytics

481. **`AreaChart`** — implementation; packages/charts/src/charts.tsx.
482. **`BarChart`** — implementation; packages/charts/src/charts.tsx.
483. **`ChartLegend`** — implementation; packages/charts/src/charts.tsx.
484. **`ChartTooltip`** — implementation; packages/charts/src/charts.tsx.
485. **`ProgressRing`** — implementation; packages/charts/src/charts.tsx.
486. **`CircularProgress`** — shared alias: ProgressRing; packages/charts/src/charts.tsx.
487. **`DonutChart`** — implementation; packages/charts/src/charts.tsx.
488. **`HorizontalBarChart`** — implementation; packages/charts/src/charts.tsx.
489. **`LineChart`** — implementation; packages/charts/src/charts.tsx.
490. **`Sparkline`** — shared alias: LineChart; packages/charts/src/charts.tsx.
491. **`StackedBarChart`** — implementation; packages/charts/src/charts.tsx.
492. **`TrendIndicator`** — implementation; packages/charts/src/charts.tsx.
493. **`BoxPlot`** — implementation; packages/charts/src/reference-charts.tsx.
494. **`ChartCard`** — implementation; packages/charts/src/reference-charts.tsx.
495. **`ChartStatusCard`** — implementation; packages/charts/src/reference-charts.tsx.
496. **`GanttChart`** — implementation; packages/charts/src/reference-charts.tsx.
497. **`GaugeChart`** — implementation; packages/charts/src/reference-charts.tsx.
498. **`HeatMap`** — implementation; packages/charts/src/reference-charts.tsx.
499. **`Histogram`** — implementation; packages/charts/src/reference-charts.tsx.
500. **`PieChart`** — implementation; packages/charts/src/reference-charts.tsx.
501. **`RadarChart`** — implementation; packages/charts/src/reference-charts.tsx.
502. **`ScatterChart`** — implementation; packages/charts/src/reference-charts.tsx.
503. **`ScorePlot`** — implementation; packages/charts/src/reference-charts.tsx.

### J — Remaining screen templates

504. **`AppearanceSettingsScreen`** — implementation; packages/ride-components/src/templates.tsx.
505. **`BookingConfirmationScreen`** — implementation; packages/ride-components/src/templates.tsx.
506. **`ChatScreen`** — implementation; packages/ride-components/src/templates.tsx.
507. **`CostSharingScreen`** — implementation; packages/ride-components/src/templates.tsx.
508. **`DriverDashboardScreen`** — implementation; packages/ride-components/src/templates.tsx.
509. **`ErrorScreen`** — implementation; packages/ride-components/src/templates.tsx.
510. **`RideDiscoveryScreen`** — implementation; packages/ride-components/src/templates.tsx.
511. **`HomeScreen`** — shared alias: RideDiscoveryScreen; packages/ride-components/src/templates.tsx.
512. **`LoginScreen`** — implementation; packages/ride-components/src/templates.tsx.
513. **`NotificationCenterScreen`** — implementation; packages/ride-components/src/templates.tsx.
514. **`OfflineScreen`** — implementation; packages/ride-components/src/templates.tsx.
515. **`OnboardingScreen`** — implementation; packages/ride-components/src/templates.tsx.
516. **`OTPVerificationScreen`** — implementation; packages/ride-components/src/templates.tsx.
517. **`PassengerDashboardScreen`** — implementation; packages/ride-components/src/templates.tsx.
518. **`PhoneVerificationScreen`** — implementation; packages/ride-components/src/templates.tsx.
519. **`ProfileScreen`** — implementation; packages/ride-components/src/templates.tsx.
520. **`RecurringRideManagementScreen`** — implementation; packages/ride-components/src/templates.tsx.
521. **`RideCreationScreen`** — implementation; packages/ride-components/src/templates.tsx.
522. **`RideHistoryScreen`** — implementation; packages/ride-components/src/templates.tsx.
523. **`RideRequestScreen`** — implementation; packages/ride-components/src/templates.tsx.
524. **`RideSearchResultsScreen`** — implementation; packages/ride-components/src/templates.tsx.
525. **`RouteSelectionScreen`** — implementation; packages/ride-components/src/templates.tsx.
526. **`SafetyCenterScreen`** — implementation; packages/ride-components/src/templates.tsx.
527. **`SettingsScreen`** — implementation; packages/ride-components/src/templates.tsx.
528. **`SplashScreen`** — implementation; packages/ride-components/src/templates.tsx.
529. **`TemplateShell`** — implementation; packages/ride-components/src/templates.tsx.
530. **`UpcomingRidesScreen`** — implementation; packages/ride-components/src/templates.tsx.
531. **`VehicleManagementScreen`** — implementation; packages/ride-components/src/templates.tsx.
532. **`VerificationScreen`** — implementation; packages/ride-components/src/templates.tsx.

## Gate for every cycle

- Review existing public props, variants, events and callers; retain contracts or document approved migration.
- Implement only the approved component plus necessary direct shared dependencies (no unrelated component migration); add typed EN/HI copy, accessible states and motion policy.
- Dedicated story with isolated controls, variant-specific code and reset; check 320×568, 390×844, 430×932, 768×1024, 1280×800 and fluid.
- Browser layout/contrast/accessibility and interaction tests, relevant native tests, reduced motion, long content, RTL stress and regression; label hardware and screen-reader checks not run.
- Report passing and failing checks, known limitations, changed files, and a reproducible checkpoint. Stop for explicit approval.
