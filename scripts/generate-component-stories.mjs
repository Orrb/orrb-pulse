import prettier from "prettier";
import ts from "typescript";
import fs from "node:fs";
import path from "node:path";
import { componentSummary } from "./component-copy.mjs";
import { storyTitle, legacyTitle, storySlug } from "./story-categories.mjs";
import {
  PHOTO,
  aliasOptions,
  atomControl,
  atomExamples,
  atomFixtures,
  atomGuidance,
} from "./atom-stories.mjs";
import { formatUsage } from "../apps/playground/story-fixtures/usage-format.mjs";
const records = JSON.parse(
  fs.readFileSync("docs/component-index.json", "utf8"),
);
const config = ts.readConfigFile("tsconfig.base.json", ts.sys.readFile);
const parsed = ts.parseJsonConfigFileContent(
  config.config,
  ts.sys,
  process.cwd(),
  { noEmit: true, skipLibCheck: true },
  "tsconfig.base.json",
);
const program = ts.createProgram(
  [...new Set(records.map((r) => r.file))],
  parsed.options,
);
const checker = program.getTypeChecker();
const names = {
  title: "Your upcoming commute",
  label: "Book ride",
  name: "Ananya Rao",
  message: "Your ride is ready",
  description: "Pickup near the main entrance",
  detail: "Adyar · 8:15 AM",
  subtitle: "Daily commute",
  origin: "Adyar",
  destination: "Porur",
  departure: "Tomorrow · 8:15 AM",
  address: "Chennai, India",
  phone: "+919876543210",
  email: "sample@example.invalid",
  id: "example-1",
  key: "example",
  status: "Confirmed",
  currencyCode: "INR",
  locale: "en-IN",
  uri: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAACklEQVR42mNgAAAAAgABSK+kcQAAAABJRU5ErkJggg==",
  date: "2027-01-04",
  placeholder: "Enter value",
  text: "Your ride is ready",
  actionLabel: "Continue",
  content: "Example",
  value: "sample",
  selected: "sample",
  from: "Adyar",
  to: "Porur",
  format: "png",
  vehicle: "Hyundai i20",
};
const numeric = {
  value: 50,
  amount: 85,
  price: 85,
  pricePerSeat: 85,
  percent: 85,
  rating: 4.5,
  count: 3,
  seats: 3,
  total: 170,
  km: 18,
  distanceKm: 18,
  minutes: 42,
  durationMinutes: 42,
  width: 260,
  height: 200,
  max: 100,
  min: 0,
  index: 0,
  step: 1,
  imageWidth: 1,
  imageHeight: 1,
  initialScale: 1,
  minScale: 1,
  maxScale: 4,
  aspectRatio: 1,
  duration: 30,
  latitude: 13.0,
  longitude: 80.25,
  x: 0,
  y: 0,
};
const booleans = {
  visible: true,
  open: true,
  selected: true,
  checked: true,
  enabled: true,
  verified: true,
  online: true,
  available: true,
  expanded: true,
  disabled: false,
  loading: false,
  autoPlay: false,
  loop: false,
  muted: true,
};
const q = JSON.stringify;
const renderNames =
  /^(render|component|children|content|icon|trailing|leading|header|footer|empty|fallback|accessory)/i;
function getFixture(type, name, depth = 0) {
  if (!type || depth > 5) return "undefined";
  const display = checker.typeToString(type);
  if (name === "source") return "sampleImage";
  if (
    name === "children" ||
    display === "ReactNode" ||
    display === "React.ReactNode" ||
    display === "ReactElement" ||
    display === "JSX.Element"
  )
    return "exampleNode";
  if (type.isUnion()) {
    const variants = type.types.filter(
      (t) =>
        !(
          t.flags &
          (ts.TypeFlags.Undefined |
            ts.TypeFlags.Null |
            ts.TypeFlags.Never |
            ts.TypeFlags.Void)
        ),
    );
    const chosen =
      variants.find((t) => t.isStringLiteral() && t.value === names[name]) ??
      variants.find((t) => t.isStringLiteral() && t.value === "primary") ??
      variants.find((t) => t.flags & ts.TypeFlags.String) ??
      variants.find((t) => t.flags & ts.TypeFlags.Number) ??
      variants[0];
    return getFixture(chosen, name, depth + 1);
  }
  if (type.flags & ts.TypeFlags.StringLiteral) return q(type.value);
  if (type.flags & ts.TypeFlags.NumberLiteral) return String(type.value);
  if (type.flags & ts.TypeFlags.BooleanLiteral)
    return type.intrinsicName === "true" ? "true" : "false";
  if (type.flags & ts.TypeFlags.StringLike)
    return q(
      names[name] ??
        (name === "color"
          ? "#38A169"
          : "Example " + name.replace(/([A-Z])/g, " $1").toLowerCase()),
    );
  if (type.flags & ts.TypeFlags.NumberLike) return String(numeric[name] ?? 1);
  if (type.flags & ts.TypeFlags.BooleanLike)
    return String(booleans[name] ?? false);
  if (
    type.flags &
    (ts.TypeFlags.Any | ts.TypeFlags.Unknown | ts.TypeFlags.TypeParameter)
  )
    return name.toLowerCase().includes("render")
      ? "() => exampleNode"
      : q(names[name] ?? "example");
  if (display === "Date") return 'new Date("2027-01-04T08:15:00")';
  if (display === "ImageSourcePropType" || display === "VideoSource")
    return "sampleImage";
  if (name === "uri") return "sampleImage.uri";
  const sigs = type.getCallSignatures();
  if (sigs.length) {
    if (renderNames.test(name)) return "() => exampleNode";
    if (name === "keyExtractor" || name === "getItemKey")
      return "(_item: unknown, index?: number) => String(index ?? 0)";
    if (name === "getItemCount") return "() => 1";
    if (name === "getItem") return "() => ({id:'sample'})";
    return "() => undefined";
  }
  if (
    checker.isArrayType(type) ||
    checker.isTupleType(type) ||
    /^ReadonlyArray</.test(display)
  ) {
    const args = checker.getTypeArguments(type);
    const item =
      args[0] ?? checker.getIndexTypeOfType(type, ts.IndexKind.Number);
    return (
      "[" +
      getFixture(
        item,
        name === "data" ? "value" : name === "items" ? "item" : name,
        depth + 1,
      ) +
      "]"
    );
  }
  if (type.flags & ts.TypeFlags.Object || type.isIntersection()) {
    let props = checker.getPropertiesOfType(type);
    const fields = [];
    for (const p of props) {
      const key = p.getName();
      if (
        key.startsWith("__") ||
        key === "ref" ||
        key === "key" ||
        key === "prototype"
      )
        continue;
      const optional = !!(p.flags & ts.SymbolFlags.Optional);
      const pType = checker.getTypeOfSymbolAtLocation(
        p,
        p.valueDeclaration ??
          p.declarations?.[0] ??
          program.getSourceFiles()[0],
      );
      if (
        optional &&
        !(
          depth < 2 &&
          [
            "children",
            "onPress",
            "onChange",
            "onAction",
            "onView",
            "onDismiss",
            "label",
            "title",
            "description",
            "detail",
            "source",
            "imageWidth",
            "imageHeight",
            "visible",
            "open",
            "status",
            "selected",
            "checked",
            "value",
            "name",
            "error",
            "rating",
            "verified",
            "departure",
            "type",
            "tone",
            "count",
          ].includes(key)
        )
      )
        continue;
      fields.push(q(key) + ":" + getFixture(pType, key, depth + 1));
      if (fields.length > 30) break;
    }
    return "{" + fields.join(",") + "}";
  }
  return "undefined";
}
const rideFixture =
  '{id:"demo",origin:"Adyar",destination:"Porur",departure:"Tomorrow · 8:15 AM",distanceKm:18,durationMinutes:40,seats:3,pricePerSeat:85,driver:{name:"Ananya",rating:4.8,verified:true},vehicle:"Hyundai i20",status:"Confirmed",matchPercent:94}';
const offerFixture =
  "{ride:" + rideFixture + ",onView:()=>undefined,onRequest:()=>undefined}";
const offerListFixture = "{rides:[" + rideFixture + "],onView:()=>undefined}";
const navigationFixture =
  '{items:[{label:"Home",value:"home"},{label:"Rides",value:"rides"}],value:"home",onChange:()=>undefined}';
const galleryFixture =
  '{images:[{id:"sample",source:sampleImage,label:"Sample photo"}],onSelect:()=>undefined}';
const overlayBase = 'open:true,onClose:()=>undefined,title:"Example sheet"';
const profileFixture =
  '{name:"Ananya Rao",rating:4.8,verified:true,detail:"ORRB member",onView:()=>undefined}';
const fareFixture =
  '{lines:[{label:"Fuel",amount:70},{label:"Tolls",amount:15}],total:85}';
const gridFixture =
  '{columns:[{key:"route",label:"Route"},{key:"seats",label:"Seats"}],rows:[{id:"am",route:"Cyber Towers",seats:2},{id:"pm",route:"Gachibowli",seats:3}]}';
const menuItems =
  '[{label:"Morning commute",value:"morning"},{label:"Evening commute",value:"evening"}]';
const menuFixture =
  "{options:" +
  menuItems +
  ',value:"morning",onChange:()=>undefined,searchable:true}';
const chartData =
  '{data:[{label:"Mon",value:60},{label:"Tue",value:85},{label:"Wed",value:72},{label:"Thu",value:96},{label:"Fri",value:89}]}';
const fileFixture =
  '{name:"Journey notes.txt",uri:"https://example.invalid/notes.txt",mimeType:"text/plain"}';
const reviewedTextNames = [
  "Text",
  "NumericText",
  "CurrencyText",
  "Heading",
  "Caption",
  "Label",
];
const typographyGuidance = {
  RideTimeFareHeader: {
    overview: "Time and contribution summary with tabular fare and duration.",
    usage:
      "Pass caller-supplied departure/arrival and quoted per-seat amount. Invalid monetary values display unavailable.",
    accessibility:
      "Time and fare remain readable and wrap on compact viewports.",
  },
  RideDriverVehicleSummary: {
    overview: "Shared driver and vehicle identity summary.",
    usage:
      "Pass authorized profile fields and backend verification status; do not transmit an unmasked registration.",
    accessibility:
      "Decorative vector icons and meaningful verification labels.",
  },
  CoRiderPrivacyPanel: {
    overview: "Availability and consent-aware travel preference disclosure.",
    usage:
      "Supply optedIn=true only with explicit co-rider consent. Never pass private identity information.",
    accessibility:
      "Labelled checkbox reveals opted-in note; respects reduced motion.",
  },
  DriverReliabilityStats: {
    overview: "Three equally spaced reliability metrics.",
    usage:
      "Use actual completed rides, on-time percentage and cancellations. Invalid data displays a dash.",
    accessibility: "Status is text-first, not color alone.",
  },
  VerifiedIdentityLedger: {
    overview:
      "Typed verification evidence with optional inspection disclosure.",
    usage:
      "Supply backend-authorized evidence and status; summary is informational only.",
    accessibility: "Labelled inspect button and explicit verification state.",
  },
  MaskedRegistrationCopy: {
    overview: "Pre-booking masked plate display and copy feedback.",
    usage:
      "Pass an already masked plate. Unexpected input is conservatively masked; clipboard receives the displayed value only.",
    accessibility: "Copy announces success or failure independently of color.",
  },
  PassengerSeatSelector: {
    overview: "Bounded seat selection using a counter or gliding segments.",
    usage:
      "Use value/onChange and max from current inventory; zero availability disables selection.",
    accessibility: "Minimum 48-point controls, explicit seat labels.",
  },
  KeyValueList: {
    overview: "Aligned label/value rows for mobile metadata.",
    usage:
      "Choose inline or stacked layout and optional dividers. Supply stable ids for reordered rows.",
    accessibility: "Long labels wrap and values stay in reading order.",
  },
  FareBreakdown: {
    overview: "Transparent quoted contribution and line items.",
    usage:
      "Supply numeric lines and total; showMismatch flags inconsistent amounts. Backend remains source of truth.",
    accessibility: "Tabular numbers and explicit mismatch warning.",
  },
  RidePolicyLinks: {
    overview: "Policy information and optional action.",
    usage:
      "Supply authorized cancellation/refund policy and callback. No artificial urgency.",
    accessibility: "Accessible text action and readable policy.",
  },
  RideOfferCard: {
    overview:
      "Shared mobile ride card in compact, expandable, detailed and active modes.",
    usage:
      "Supply ride, callbacks and explicit consent and verification where available. Inconsistent or missing fares block booking. Select counter or segmented seat controls.",
    accessibility:
      "Disclosure, copy and booking actions have labels; all motion respects accessibility settings.",
  },
  RideMatchCard: {
    overview: "Route-match composition of RideOfferCard.",
    usage:
      "Provide the same ride and actions as RideOfferCard; route percentage is caller data.",
    accessibility: "Shared accessible card behavior.",
  },
  NearbyRideCard: {
    overview: "Nearby ride with optional pickup distance.",
    usage: "Supply nonnegative pickupDistanceKm and shared ride props.",
    accessibility: "Distance is textual; shared card behavior.",
  },
  RecommendedRideCard: {
    overview: "Recommended ride with textual reason.",
    usage: "Supply a truthful recommendation reason and shared ride props.",
    accessibility: "Recommendations are not presented as safety verification.",
  },
  UpcomingRideCard: {
    overview: "Upcoming ride with management action.",
    usage: "Pass onRequest for management and optional requestLabel.",
    accessibility: "Shared card behavior.",
  },
  RideSummaryCard: {
    overview: "Read-only consistent ride summary.",
    usage:
      "Use compact, detailed or active variant. Booking controls are suppressed.",
    accessibility: "Labels, values and route stops retain reading order.",
  },
  RideDetailsScreen: {
    overview:
      "Mobile ride details and booking screen using shared ride compositions.",
    usage:
      "Pass requested ride, optional onBookSeats, policy callbacks and loading state.",
    accessibility: "Scrollable safe-area screen with explicit booking actions.",
  },
  ActiveRideScreen: {
    overview: "Active ride route, timeline and optional pickup PIN.",
    usage:
      "Pass live trip state and authorized PIN, with showPickupPin=false to conceal it when not needed.",
    accessibility:
      "Immediate emergency action remains available; no hold delay.",
  },

  BottomSheet: {
    overview:
      "Safe-area-aware mobile sheet with fixed heading/footer, scrollable body and native modal transitions.",
    usage:
      "Drive open and onClose from application state. Control maxHeightRatio (0.25–1), maxWidth, handle visibility, backdrop dismissal and animation. System reduced motion disables modal animation.",
    accessibility:
      "Supply a meaningful title and a reachable dismissal or completion action. The handle is decorative, not a drag gesture. Check native keyboard and focus on physical devices.",
  },
  CopyButton: {
    overview: "Clipboard action with pending, success and retry feedback.",
    usage:
      "Supply only the exact value permitted to be copied (use masked registration before booking). Success is shown only if the clipboard API succeeds. Configure feedbackMs, copiedLabel and errorLabel.",
    accessibility:
      "The action remains labelled and announces status changes; clipboard permissions can be denied. No sensitive value is logged.",
  },
  Skeleton: {
    overview:
      "Reserved placeholder and reduced-motion-aware content handoff without continuous shimmer.",
    usage:
      "Provide height, width and radius; use loading with children to hand off to content. Set reserveSpace for an unloaded standalone placeholder.",
    accessibility:
      "Decorative placeholder is hidden unless explicitly labelled; busy state is exposed for a content handoff.",
  },
  HoldToConfirmButton: {
    overview:
      "Deliberate press-and-hold confirmation with elapsed linear progress and semantic colors.",
    usage:
      "Hold duration 400–10,000 ms; onPress fires once per hold. Releasing early resets progress. Customize holdingLabel, haptic and onHoldChange.",
    accessibility:
      "Keyboard and screen-reader activation is an alternative; reduced motion retains deliberate pointer hold duration. Use only for destructive or consequential actions.",
  },
  RatingInput: {
    overview:
      "Accessible star rating with vector liquid fill and restrained settle.",
    usage:
      "Use controlled value/onChange or defaultValue. Set max 1–20, size, allowClear or disabled. Web arrow keys and Home/End select a star.",
    accessibility:
      "Radio roles and labels; each target is at least 48 points. Selection is not indicated by color alone.",
  },
  SearchInput: {
    overview:
      "Compact-to-expanded search with vector icons, clear action and focused underline.",
    usage:
      "Set expandable; optionally control expanded/onExpandedChange, defaultExpanded and collapseOnBlur. Value and native TextInput callbacks are preserved. onClear fires on deliberate clearing.",
    accessibility:
      "Use a meaningful accessible label and clearLabel; editable=false blocks changes. Native keyboard remains platform-driven.",
  },
  ContextMenu: {
    overview:
      "Anchored disclosure menu with shared measured height animation and optional controlled open state.",
    usage:
      "Supply uniquely identified actions, optional icons, onOpenChange and closeOnSelect. Destructive actions use hold confirmation; empty menus disable the trigger.",
    accessibility:
      "Trigger exposes expanded state; all actions are labelled, disabled options are unavailable. This is an inline disclosure, not a desktop popover.",
  },
  RouteSummary: {
    overview:
      "Mobile vertical pickup/drop-off route timeline with tabular distance and ETA.",
    usage:
      "Provide origin, destination, km and minutes; optional notes and walking estimates. Compact hides supplemental detail. Invalid measurements show unavailable values.",
    accessibility:
      "Source reading order is preserved; markers are decorative; long locations wrap instead of clipping.",
  },
  SeatAvailabilityIndicator: {
    overview: "Availability status with optional booked and total counts.",
    usage:
      "Supply available seats, optionally bookedSeats, capacity and lowAvailabilityThreshold. Invalid availability is shown as unknown rather than green.",
    accessibility:
      "Text conveys availability independently of color; badges are noninteractive.",
  },
  IdentityVerificationStatus: {
    overview:
      "Identity verification lifecycle badge with explicit status overriding legacy verified boolean.",
    usage:
      "Map backend verified, pending, unverified, expired or rejected status; label and variant are presentation options only.",
    accessibility:
      "Verification is a text status, not inferred from color or identity image. Never use the badge as an authorization decision.",
  },
  OrganizationVerificationBadge: {
    overview:
      "Organization verification lifecycle badge with flexible name and explicit status.",
    usage:
      "Supply name and status from authorized backend data. Legacy name-only calls continue to show verified; new integrations should explicitly pass status.",
    accessibility:
      "Text distinguishes pending, expired and rejected from verified. Long names wrap and do not imply organization membership without verified data.",
  },

  MotionPressable: {
    overview: "Shared interruption-safe press opacity on native and web.",
    usage:
      "Provide an accessible role/name, onPress and a 48-point target. Set feedback to none to use only caller styling; pressOpacity is relative.",
    accessibility:
      "Disabled blocks activation; system and workbench reduced motion disable interpolation. Use the native keyboard and screen-reader roles.",
  },
  MotionCollapse: {
    overview:
      "Measured height and opacity disclosure that preserves natural content layout.",
    usage:
      "Drive open from parent state; keepMounted retains child state, duration 0 is instant. Use a separate labelled disclosure trigger.",
    accessibility:
      "Closed content is hidden from assistive technology and pointer interaction; keep focus on the trigger when closing.",
  },
  MotionEntrance: {
    overview: "Subtle keyed content fade without decorative bounce.",
    usage:
      "Change transitionKey on meaningful content transitions; animateOnMount=false leaves initial content visible.",
    accessibility:
      "Reduced motion bypasses animation. Do not use an entrance fade to convey essential state.",
  },
  Button: {
    overview:
      "Mobile action control with shared press feedback, busy state and determinate progress.",
    usage:
      "Use a descriptive label, size, variant and onPress. Supply progress in 0–1 only while loading; loading prevents repeated submission.",
    accessibility:
      "48-point minimum target, semantic button role and disabled/busy state. Semantic destructive color is distinct from brand color.",
  },
  IconButton: {
    overview:
      "Icon-only action using the shared Button behavior and accessible naming.",
    usage:
      "Supply label and vector icon. Size adjusts optical dimensions; progress and loading prevent additional activation.",
    accessibility:
      "Always supply meaningful label. Icons are decorative inside the action. 48-point minimum target.",
  },
  Divider: {
    overview: "Decorative horizontal or vertical semantic hairline.",
    usage:
      "Use orientation, thickness, inset and strong when needed. Vertical dividers need a bounded parent height or explicit style.",
    accessibility:
      "Decorative divider has no focus or accessible content; use semantic headings for meaningful sections.",
  },
  Badge: {
    overview: "Compact label, count, dot or outlined status marker.",
    usage:
      "Choose tone or custom color; max caps displayed counts, showZero and invisible control visibility. Keep dot meaning available through accessibilityLabel.",
    accessibility:
      "Contrast-aware text; avoid reliance on color alone. Badges are noninteractive.",
  },
  Avatar: {
    overview:
      "Initials or image identity primitive with status, verification and optional badge.",
    usage:
      "Supply name, optional source/src, size and badge props. Image errors fall back to initials; onPress enables an action.",
    accessibility:
      "Use explicit accessibilityLabel for identity or context; interactive avatars preserve touch targets. Do not infer verification from an image.",
  },
  RatingDisplay: {
    overview:
      "Static tabular rating and optional ride count using a vector star.",
    usage:
      "Pass finite value and positive max; precision 0–3, showMax and locale configure display. Invalid ratings show a dash.",
    accessibility:
      "Provide an accessible rating meaning and count; the star is decorative.",
  },
  Checkbox: {
    overview:
      "Touch-friendly binary or mixed choice with optional secondary copy.",
    usage:
      "Use checked/onChange for controlled state or defaultChecked for local state. Clear indeterminate in the parent after selection; labelPlacement and size change layout.",
    accessibility:
      "Native/web checkbox role and mixed state; label wraps; reduced motion bypasses squash.",
  },
  Switch: {
    overview:
      "Binary preference control with restrained Toggle Squash and animated thumb.",
    usage:
      "Use checked/onChange or defaultChecked. Size changes track, not the minimum touch area. Label placement is configurable.",
    accessibility:
      "Switch role, checked and disabled state; meaningful visible label and description. Reduced motion snaps to the new state.",
  },
  SegmentedControl: {
    overview:
      "Measured Gliding Tab selection with equal-width mobile segments and scrollable option sets.",
    usage:
      "Provide unique option values with labels. Control value or use defaultValue. More than four options scroll by default; disabled options cannot be selected.",
    accessibility:
      "Tab roles and selection state, accessible names and keyboard navigation on web. Let long translated labels wrap; use scrollable when necessary.",
  },

  Text: {
    overview:
      "Semantic mobile text with a shared line-height scale, tone, weight, alignment, tracking, tabular figures and native text scaling.",
    usage:
      "Prefer variants and semantic tones; explicit color and native style override the defaults. Use numberOfLines only where truncation is acceptable, and let translated text wrap.",
    accessibility:
      "Keep native font scaling enabled, avoid truncating essential information, and ensure foreground contrast. Caller text is localized by the application.",
  },
  NumericText: {
    overview:
      "Tabular text for times, counts, decimal values and percentages; optional locale-aware formatting.",
    usage:
      "Pass children for preformatted content, or value for a numeric value. Percent uses a ratio (0.98 = 98%). Locale defaults to theme; invalid values render fallback. Explicit native style is last.",
    accessibility:
      "Use meaningful labels for ambiguous metrics; keep numeric columns aligned and preserve scaling. Do not turn missing values into zero.",
  },
  CurrencyText: {
    overview:
      "Locale-aware currency amount with tabular figures, grouping, fraction digits, currency display and safe fallback.",
    usage:
      "Supply amount as a number in major currency units. Currency defaults to INR, locale to theme. Use digits carefully for the actual charged amount. children is accepted for compatibility but ignored.",
    accessibility:
      "Include the currency and meaning of the amount in nearby or accessible copy; allow larger values to wrap. Missing/invalid amounts show a fallback, not zero.",
  },
  Heading: {
    overview:
      "Semantic native header with configurable web heading level and inherited typography controls.",
    usage:
      "Use level for document hierarchy on web (1–6); choose visual variant independently. Default is heading/700 with native header role.",
    accessibility:
      "Keep heading levels in logical order; native assistive technology receives the header role. Do not choose heading levels solely for visual size.",
  },
  Caption: {
    overview:
      "Compact supporting text using caption typography and muted foreground by default.",
    usage:
      "Use for duration, distance and supplemental metadata. Meaningful tone or explicit color overrides muted; avoid using small captions for primary instructions.",
    accessibility:
      "Keep readable contrast and font scaling. Do not truncate essential instructions or communicate only with color.",
  },
  Label: {
    overview: "Semibold small text for field labels and short ride metadata.",
    usage:
      "Default small/600; provide meaningful visible labels and let long Hindi/English strings wrap. This visual text does not itself associate a label to a field.",
    accessibility:
      "Provide the input with its own accessibilityLabel or platform label association. Static labels do not add a touch target.",
  },
  Icon: {
    overview:
      "Crisp 24-unit vector glyphs with semantic color, optical sizing, stroke control, and explicit RTL mirroring.",
    usage:
      "Choose a named glyph; sizes 16/22/28 and stroke 1.75 are recommended. Use mirror=auto for native RTL directional icons or always to inspect the reversed glyph. Put actions in IconButton, not Icon.",
    accessibility:
      "Omit label for decorative glyphs inside labelled controls. Add label only for a standalone meaningful image. Icons do not intercept taps or constitute a touch target.",
  },
};
const overrides = {
  AttachmentPreview:
    '{file:{uri:sampleImage.uri,name:"Reference photo",mimeType:"image/png"}}',
  EvidenceEditor:
    '{file:{uri:sampleImage.uri,name:"Inspection photo",mimeType:"image/png"},defaultNote:"Verified on site",onSave:()=>undefined}',
  EvidenceUploadV2:
    '{defaultFiles:[{uri:sampleImage.uri,name:"Inspection photo",mimeType:"image/png"}]}',
  EvidencePanel:
    '{defaultFiles:[{uri:sampleImage.uri,name:"Inspection photo",mimeType:"image/png"}]}',
  EvidenceUploadToolbar: "{onPick:()=>undefined,onError:()=>undefined}",
  CaptureEmptyState: "{onAction:()=>undefined}",
  AudioPlayer:
    '{title:"Voice note",duration:84,position:24,playing:false,onPlay:()=>undefined,onPause:()=>undefined,onSeek:()=>undefined}',
  AudioModal:
    '{open:true,onClose:()=>undefined,title:"Voice note",duration:84,position:24,playing:false,onPlay:()=>undefined,onPause:()=>undefined,onSeek:()=>undefined}',
  AudioOptions: "{}",
  VideoOptions: "{}",
  ScreenshotOptions: "{}",
  DeviceSettingsMenu:
    '{devices:[{value:"built-in",label:"Built-in microphone"},{value:"headset",label:"Headset"}]}',
  CameraToolbarActions: "{onCapture:()=>undefined,onCancel:()=>undefined}",
  ScreenshotToolbarActions: "{onCapture:()=>undefined,onCancel:()=>undefined}",
  SnapshotModal:
    "{open:true,onClose:()=>undefined,onCapture:()=>undefined,onError:()=>undefined}",
  ToolPicker: "{}",
  AnnotationOptionsPanel:
    '{label:"Review point",tool:"note",onLabelChange:()=>undefined,onToolChange:()=>undefined}',
  ZoomControls: "{}",
  EditActions:
    "{canUndo:true,canRedo:false,onUndo:()=>undefined,onRedo:()=>undefined,onSave:()=>undefined}",
  MarkupTimeline:
    '{events:[{id:"1",label:"Added inspection marker",timestamp:"Today \u00b7 10:24 AM"},{id:"2",label:"Updated note",timestamp:"Today \u00b7 10:26 AM"}]}',
  ExpandCollapseSection:
    '{title:"Inspection details",description:"Optional context",defaultOpen:true,children:exampleNode}',
  KPI: '{title:"Completed tasks",value:"42",detail:"This month",trend:12}',
  LinkModal:
    '{open:true,onClose:()=>undefined,onSave:()=>undefined,defaultUrl:"https://example.com"}',
  RequestAccess: '{resource:"the maintenance report",onRequest:()=>undefined}',
  RowTools:
    '{actions:[{id:"edit",label:"Edit"},{id:"archive",label:"Archive"},{id:"delete",label:"Delete",destructive:true}],onAction:()=>undefined}',
  TaskSwitcher:
    '{tasks:[{id:"1",title:"Review inspection",detail:"Due today"},{id:"2",title:"Approve schedule",detail:"Due tomorrow"}]}',
  TreeViewNodeTooltip:
    '{title:"Inspection reports",description:"3 records",path:["Quality","Site A"]}',
  TaskListItem:
    '{item:{id:"1",title:"Review inspection",done:false},onChange:()=>undefined}',
  CommandPalette:
    '{commands:[{id:"1",title:"Create ride",detail:"New commute"},{id:"2",title:"Open settings"},{id:"3",title:"View reports"}],onSelect:()=>undefined}',
  TagInput: '{defaultValue:["Daily commute","Shared ride"],maxTags:5}',
  BatchActionBar:
    '{count:3,actions:[{id:"archive",label:"Archive"},{id:"export",label:"Export"}],onAction:()=>undefined,onClear:()=>undefined}',
  ErrorSummary:
    '{errors:[{id:"1",message:"Pickup address is required"},{id:"2",message:"Choose a departure time"}],onSelect:()=>undefined}',
  FilterBar:
    '{options:[{value:"all",label:"All"},{value:"active",label:"Active"},{value:"done",label:"Completed"}]}',
  AsyncState: '{status:"ready",children:exampleNode}',
  CopyableField: '{label:"Booking reference",value:"ORRB-1024"}',
  GanttChartV2:
    '{tasks:[{id:"1",title:"Discovery",start:0,end:4,progress:100},{id:"2",title:"Implementation",start:3,end:10,progress:60},{id:"3",title:"Review",start:8,end:12,progress:20}],title:"Delivery plan",onSelect:()=>undefined}',
  AttachmentModal:
    '{open:true,onClose:()=>undefined,defaultFiles:[{uri:sampleImage.uri,name:"Inspection photo",mimeType:"image/png"}]}',
  UploadAttachmentModal:
    '{open:true,onClose:()=>undefined,defaultFiles:[{uri:sampleImage.uri,name:"Inspection photo",mimeType:"image/png"}]}',
  EvidenceModal:
    '{open:true,onClose:()=>undefined,defaultFiles:[{uri:sampleImage.uri,name:"Inspection photo",mimeType:"image/png"}]}',
  EvidenceFloatingPanel:
    '{open:true,onClose:()=>undefined,defaultFiles:[{uri:sampleImage.uri,name:"Inspection photo",mimeType:"image/png"}]}',
  AudioCaptureModal:
    "{open:true,onClose:()=>undefined,onCapture:()=>undefined,onStop:()=>undefined}",
  VideoModal:
    "{open:true,onClose:()=>undefined,onCapture:()=>undefined,onStop:()=>undefined}",
  ScreenshotModal:
    "{open:true,onClose:()=>undefined,onCapture:()=>undefined,onStop:()=>undefined}",
  MarkupPanel:
    '{markers:[{id:"1",x:0.35,y:0.4,tool:"note",label:"Review point"}],selected:"1",onSelect:()=>undefined,onRemove:()=>undefined}',
  MarkupStage:
    '{markers:[{id:"1",x:0.35,y:0.4,tool:"note",label:"Review point"}],selected:"1",onSelect:()=>undefined,onAdd:()=>undefined}',
  ImageAnnotator:
    '{defaultMarkers:[{id:"1",x:0.35,y:0.4,tool:"note",label:"Review point"}]}',
  Accordion:
    '{title:"Ride details",description:"Pickup and departure information",children:exampleNode,onOpenChange:()=>undefined}',

  RideTimeFareHeader:
    '{departure:"6:30 PM",arrival:"7:05 PM",minutes:35,km:8.4,pricePerSeat:120}',
  RideDriverVehicleSummary:
    '{driver:{name:"Arjun R.",rating:4.8,verified:true},vehicle:"Hyundai i20",vehicleDetails:{color:"White",airConditioning:true},completed:126}',
  CoRiderPrivacyPanel:
    '{seats:2,bookedSeats:1,comfortNote:"Quiet commute preferred.",optedIn:true}',
  DriverReliabilityStats: "{completed:126,onTimePercent:98,cancellations:0}",
  VerifiedIdentityLedger:
    '{summary:"Demo: employer and driving licence checks recorded.",evidence:[{id:"license",label:"Driving licence",status:"verified"},{id:"induction",label:"Safety induction",status:"pending"}]}',
  MaskedRegistrationCopy: '{registration:"TS 09 •• 4821"}',
  PassengerSeatSelector: "{value:1,max:2,onChange:()=>undefined}",
  KeyValueList:
    '{items:[{id:"base",label:"Base share",value:"₹110"},{id:"fee",label:"Platform & safety fee",value:"₹10"}]}',
  FareBreakdown: fareFixture,
  RidePolicyLinks:
    '{policy:"Demo cancellation policy: review before confirming.",onPolicyPress:()=>undefined}',
  RideMatchCard: offerFixture,
  UpcomingRideCard: offerFixture,
  RideSummaryCard: "{ride:" + rideFixture + "}",
  RideDetailsScreen:
    "{ride:{..." +
    rideFixture +
    ",baseContribution:75,feePerSeat:10},onBookSeats:()=>undefined}",

  BottomSheet:
    '{open:true,title:"Ride details",children:boxPreviewNode,onClose:()=>undefined}',
  CopyButton: '{value:"TS 09 •• 4821",onCopied:()=>undefined}',
  ContextMenu:
    '{label:"Ride actions",actions:[{id:"save",label:"Save ride",onPress:()=>undefined},{id:"delete",label:"Delete saved ride",destructive:true,onPress:()=>undefined}],onOpenChange:()=>undefined}',
  RouteSummary:
    '{origin:"Cyber Towers · Gate 2",destination:"Gachibowli · Main gate",km:8.4,minutes:35}',
  SeatAvailabilityIndicator: "{seats:2}",
  IdentityVerificationStatus: "{verified:true}",
  OrganizationVerificationBadge: '{name:"ORRB Corporate",status:"verified"}',

  MotionPressable:
    "{children:exampleNode,onPress:()=>undefined,style:{padding:12,minHeight:48}}",
  MotionCollapse: "{open:true,children:boxPreviewNode}",
  MotionEntrance: '{children:boxPreviewNode,transitionKey:"ride"}',
  Divider: '{orientation:"horizontal"}',
  IconButton: '{label:"Copy plate",icon:copyIconNode}',
  Checkbox:
    '{label:"Show co-rider comfort note",description:"Only opted-in information",defaultChecked:false,onChange:()=>undefined}',
  Switch:
    '{label:"Ride reminders",description:"Notify me before pickup",defaultChecked:false,onChange:()=>undefined}',
  SegmentedControl:
    '{options:[{label:"Collapsed",value:"collapsed"},{label:"Expanded",value:"expanded"},{label:"Active trip",value:"active"}],value:"expanded",onChange:()=>undefined}',

  Text: '{children:"Your morning commute"}',
  NumericText: '{children:"6:30 PM"}',
  CurrencyText: "{amount:120}",
  Heading: '{children:"Your next ride"}',
  Caption: '{children:"400 m · 4 min walk"}',
  Label: '{children:"Pickup location"}',
  Icon: '{name:"search"}',
  Surface: "{children:boxPreviewNode,gap:8}",
  HStack: '{children:boxPreviewNode,padding:12,background:"muted",radius:12}',
  Stack: '{children:boxPreviewNode,padding:12,background:"muted",radius:12}',
  Box: '{children:boxPreviewNode,direction:"column",gap:8,padding:12,background:"muted",radius:12}',
  PulseThemeProvider:
    '{children:themePreviewNode,themeFamily:"obsidian",colorMode:"dark",surface:"fill",transition:"fade"}',
  AdornmentButton: '{label:"Search",icon:exampleNode}',
  SuggestionItem: '{label:"Cyber Towers",value:"cyber",description:"Gate 2"}',
  SuggestionGroup:
    '{title:"Pickup suggestions",options:' +
    menuItems +
    ",onSelect:()=>undefined}",
  AvatarSplitGroup: '{people:[{name:"Ananya Rao"},{name:"Arjun R."}]}',
  DraggableListItem:
    "{children:exampleNode,bounds:{minX:-40,maxX:40,minY:-30,maxY:30},style:{height:120}}",
  NavigationBar: navigationFixture,
  SidePanel: "{" + overlayBase + ",children:exampleNode}",
  WorkspaceCard:
    '{title:"Office commute",description:"Manage your regular rides",status:"Active",onOpen:()=>undefined}',
  BreadcrumbLegendsPanel:
    '{items:[{id:"home",label:"Home"},{id:"rides",label:"Rides"}],legend:[{label:"Confirmed",tone:"success"}]}',
  FooterActionsPanel:
    '{primaryLabel:"Book Ride",secondaryLabel:"Cancel",onPrimary:()=>undefined,onSecondary:()=>undefined}',
  HeaderActionsPanel:
    '{title:"Upcoming rides",actions:[{label:"Add",onPress:()=>undefined}]}',
  StepperHeaderPanel:
    '{title:"Booking",steps:["Select ride","Review fare","Confirm"],current:1}',
  TabsStatusFilterPanel:
    "{tabs:" +
    menuItems +
    ',value:"morning",onChange:()=>undefined,filters:[{id:"active",label:"Active",count:2}]}',
  FormPage:
    '{title:"Ride preferences",fields:[{key:"pickup",label:"Pickup",required:true},{key:"note",label:"Note",multiline:true}],defaultValues:{pickup:"Cyber Towers"},onSubmit:()=>undefined}',
  Create:
    '{title:"Create ride",fields:[{key:"pickup",label:"Pickup",required:true},{key:"destination",label:"Destination",required:true}],onSubmit:()=>undefined}',
  Edit: '{title:"Edit ride",fields:[{key:"pickup",label:"Pickup",required:true}],defaultValues:{pickup:"Cyber Towers"},onSubmit:()=>undefined}',
  ElectronicDataCapture:
    '{title:"Ride notes",fields:[{key:"pickup",label:"Pickup notes",required:true}],onSubmit:()=>undefined}',
  Configuration:
    '{title:"Ride preferences",items:[{id:"notify",label:"Trip reminders",enabled:true},{id:"location",label:"Share location",enabled:false}],onChange:()=>undefined}',
  CRUD:
    "{..." +
    gridFixture +
    ',title:"Saved routes",onAdd:()=>undefined,onEdit:()=>undefined,onDelete:()=>undefined}',
  AuditTrailComparison:
    '{changes:[{id:"1",label:"Pickup location",before:"Gate 1",after:"Gate 2",changedBy:"Driver",changedAt:"Today"}]}',
  DataGridComparison:
    '{columns:[{key:"seats",label:"Seats"}],before:[{id:"Ride 1",seats:3}],after:[{id:"Ride 1",seats:2}]}',
  Dashboard:
    '{title:"Commute dashboard",widgets:[{id:"1",title:"This week",content:exampleNode}]}',
  FreeflowDashboard:
    '{title:"Your dashboard",widgets:[{id:"1",title:"Upcoming rides",content:exampleNode},{id:"2",title:"Saved routes",content:exampleNode}],onChange:()=>undefined}',
  EntityDashboard:
    '{title:"Morning commute",details:[{label:"Pickup",value:"Cyber Towers"},{label:"Destination",value:"Gachibowli"}]}',
  DatahubDashboard:
    '{sources:[{id:"1",name:"Ride history",status:"connected",records:126},{id:"2",name:"Saved routes",status:"syncing",records:3}]}',
  DatahubDahboard:
    '{sources:[{id:"1",name:"Ride history",status:"connected",records:126}]}',
  Inventory: gridFixture,
  ListingPage: gridFixture,
  Taxonomy:
    '{items:[{id:"1",label:"Saved rides",children:[{id:"2",label:"Office"}]}],defaultExpandedItems:["1"]}',
  TransferTasks: "{options:" + menuItems + ',defaultValue:["evening"]}',
  Workflow:
    '{steps:["Review","Confirm","Complete"],current:0,onChange:()=>undefined,children:exampleNode}',
  RolesAndUser:
    '{users:[{id:"1",name:"Ananya Rao",role:"passenger"}],roles:[{label:"Passenger",value:"passenger"},{label:"Driver",value:"driver"}],onChange:()=>undefined}',
  AIFormBuilder:
    '{fields:[{key:"pickup",label:"Pickup",required:true}],onGenerate:async()=>[{key:"destination",label:"Destination",required:true}],onChange:()=>undefined}',
  Profile:
    '{name:"Ananya Rao",subtitle:"ORRB member",details:[{label:"Preferred pickup",value:"Cyber Towers"}],onEdit:()=>undefined}',
  EvidenceFlyout:
    "{open:true,onClose:()=>undefined,files:[],onChange:()=>undefined}",
  ReferenceIcon: '{name:"AccountSetting02Icon",size:28}',
  IconCatalogue: "{pageSize:24}",
  Button: '{children:"Book Ride",variant:"primary"}',
  SearchInput: '{placeholder:"Search rides",onChangeText:()=>undefined}',
  RatingInput: "{value:3,onChange:()=>undefined}",
  RatingDisplay: "{value:4.8,count:126}",
  HoldToConfirmButton:
    '{label:"Hold to delete",destructive:true,onPress:()=>undefined}',
  Skeleton: "{height:72,loading:true,children:exampleNode}",
  AdaptiveMenu: menuFixture,
  Menu: menuFixture,
  MenuItem: '{label:"Morning commute",value:"morning",description:"8:15 AM"}',
  FormControl: '{label:"Pickup location",children:exampleNode,required:true}',
  WrapperLabel: '{label:"Pickup location",children:exampleNode,required:true}',
  FormControlLabel: '{label:"Share ride location",control:exampleNode}',
  InlineEdit: '{defaultValue:"Cyber Towers · Gate 2"}',
  Arrow: "{}",
  ExpandCollapse:
    '{label:"Ride details",children:exampleNode,defaultOpen:true}',
  Breadcrumbs:
    '{items:[{id:"home",label:"Home"},{id:"rides",label:"Rides"},{id:"details",label:"Details"}],onSelect:()=>undefined}',
  CustomTabPanel: "{value:0,index:0,children:exampleNode}",
  CodeSnippet: JSON.stringify({
    code: '<Button variant="primary">Book Ride</Button>',
  }),
  ColorSelector: '{defaultValue:"#167A70"}',
  ZoomControl: "{defaultValue:100}",
  ZoomSelect: "{value:100,onChange:()=>undefined}",
  CanvasActions: "{onSearch:()=>undefined,onFullscreen:()=>undefined}",
  Popper: "{" + overlayBase + ",children:exampleNode}",
  Drawer: "{" + overlayBase + ",children:exampleNode}",
  ModalFloatingPanel: "{" + overlayBase + ",children:exampleNode}",
  FullscreenWidgetView: "{" + overlayBase + ",children:exampleNode}",
  Flyout: "{" + overlayBase + ",children:exampleNode}",
  TreeView:
    '{items:[{id:"routes",label:"Saved routes",children:[{id:"morning",label:"Morning ride"},{id:"evening",label:"Evening ride"}]},{id:"work",label:"Office locations"}],defaultExpandedItems:["routes"]}',
  TransferList: "{options:" + menuItems + ',defaultValue:["evening"]}',
  Pagination: "{totalCount:28,pageSize:10}",
  DataGrid: gridFixture,
  Table: gridFixture,
  MRTGrid: gridFixture,
  DataGridWidget: gridFixture,
  SelectWithDataGrid:
    "{..." + gridFixture + ",value:[],onChange:()=>undefined}",
  DataGridToolbar:
    '{query:"",onSearch:()=>undefined,onAdd:()=>undefined,onExport:()=>undefined}',
  SelectWithCRUD:
    "{options:" +
    menuItems +
    ',label:"Commute",value:"morning",onChange:()=>undefined,onAddNew:()=>undefined,onEdit:()=>undefined,onDelete:()=>undefined}',
  SideNav: navigationFixture,
  LeftNav: navigationFixture,
  StatusFilterBar:
    '{items:[{id:"active",label:"Active",count:3},{id:"completed",label:"Completed",count:8}]}',
  FeatureIntro:
    '{open:true,steps:[{title:"Find a ride",description:"Search your usual commute."},{title:"Book a seat",description:"Review the fare before booking."}],onClose:()=>undefined}',
  EventCard:
    '{title:"Office carpool meetup",description:"Meet your fellow commuters",date:"Tomorrow · 8:15 AM",status:"Scheduled",avatars:[{name:"Ananya Rao"},{name:"Arjun R."}]}',
  VersionCard:
    '{version:"0.4.0",title:"Pulse",description:"Mobile experience updates",current:true}',
  RichTextEditor:
    '{defaultValue:[{type:"heading",text:"Pickup instructions"},{type:"paragraph",text:"Meet near the security booth."}]}',
  Attachments: "{files:[" + fileFixture + "],onChange:()=>undefined}",
  UploadFileList: "{files:[" + fileFixture + "]}",
  DocumentRenderer:
    "{file:" + fileFixture + ',text:"Meet near the security booth."}',
  AttachmentPreviewModal:
    "{open:true,onClose:()=>undefined,file:" +
    fileFixture +
    ',text:"Meet near the security booth."}',
  EvidenceUpload: "{files:[],onChange:()=>undefined}",
  EvidenceUploadBar: "{files:[],onChange:()=>undefined}",
  EvidenceAndAttachments:
    "{evidence:[],attachments:[],onEvidenceChange:()=>undefined,onAttachmentsChange:()=>undefined}",
  Login: "{onSubmit:async()=>undefined}",
  ElectronicSignature: '{signer:"Ananya Rao",onVerify:async()=>false}',
  ElectonicSignature: '{signer:"Ananya Rao",onVerify:async()=>false}',
  TaskList:
    '{items:[{id:"1",title:"Confirm pickup",done:false},{id:"2",title:"Review ride fare",done:true}]}',
  PieChart: chartData,
  RadarChart: chartData,
  ScorePlot: chartData,
  GaugeChart: '{value:98,label:"On-time percentage"}',
  ScatterChart:
    '{data:[{x:7,y:19,label:"Mon"},{x:12,y:26,label:"Tue"},{x:19,y:42,label:"Wed"},{x:25,y:52,label:"Thu"}]}',
  HeatMap:
    '{data:[{row:"Morning",column:"Mon",value:8},{row:"Morning",column:"Tue",value:13},{row:"Evening",column:"Mon",value:5},{row:"Evening",column:"Tue",value:9}]}',
  BoxPlot:
    '{data:[{label:"Mon",min:15,q1:20,median:25,q3:32,max:42},{label:"Tue",min:12,q1:18,median:28,q3:34,max:46}]}',
  Histogram: "{values:[18,20,22,23,24,25,25,27,29,30,35,42],bins:5}",
  GanttChart:
    '{tasks:[{id:"pickup",label:"Pickup",start:0,end:1,progress:100},{id:"trip",label:"Commute",start:1,end:5,progress:70},{id:"drop",label:"Drop-off",start:5,end:6,progress:0}]}',
  ChartCard:
    '{title:"Commute trends",subtitle:"This week",children:exampleNode}',
  ChartStatusCard:
    '{title:"On time",value:"98%",change:2,description:"Compared with last week"}',

  ReorderableList:
    '{items:[{id:"ride-1",label:"Morning ride"},{id:"ride-2",label:"Evening ride"}],onChange:()=>undefined,renderItem:()=>exampleNode}',
  // Complex platform components use explicit, small, deterministic native-safe fixtures.
  ActionSheet:
    "{" + overlayBase + ',actions:[{label:"Continue",onPress:()=>undefined}]}',
  Avatar: '{name:"Ananya Rao"}',
  Badge: '{label:"Verified",tone:"success"}',
  AvatarGroup: '{people:[{name:"Ananya Rao"},{name:"Ravi Kumar"}]}',
  BottomNavigation: navigationFixture,
  FloatingTabBar: navigationFixture,
  NavigationRail: navigationFixture,
  FilterSheet:
    "{" +
    overlayBase +
    ',options:[{label:"Morning",value:"morning"}],value:["morning"],onChange:()=>undefined}',
  RideFilterSheet:
    "{" +
    overlayBase +
    ',options:[{label:"Morning",value:"morning"}],value:["morning"],onChange:()=>undefined}',
  SelectionSheet:
    "{" +
    overlayBase +
    ',options:[{label:"Morning",value:"morning"}],value:"morning",onChange:()=>undefined}',
  LocationPicker:
    "{" +
    overlayBase +
    ',query:"Adyar",results:[{id:"1",label:"Adyar",address:"Chennai"}],onChange:()=>undefined,onSelect:()=>undefined}',
  ImageGallery: galleryFixture,
  PhotoGallery: galleryFixture,
  VehiclePhotoGallery: galleryFixture,
  SectionList:
    '{sections:[{title:"Rides",data:[{id:"ride",label:"Morning ride"}]}],renderItem:()=>exampleNode,keyExtractor:(_item:unknown,index:number)=>String(index)}',
  ActiveRideScreen:
    "{ride:" +
    rideFixture +
    ',steps:[{id:"1",title:"Pickup",description:"Adyar",status:"complete"}],pin:"1234",onEmergency:()=>undefined}',
  DriverDashboardScreen: offerListFixture,
  PassengerDashboardScreen: offerListFixture,
  RideOfferCard:
    "{ride:{..." +
    rideFixture +
    ',origin:"Cyber Towers · Gate 2",destination:"Gachibowli · Main gate",departure:"6:30 PM",arrival:"7:05 PM",durationMinutes:35,status:undefined,pricePerSeat:120,seats:2,bookedSeats:1,pickup:{walkingMeters:400,walkingMinutes:4,instructions:"Meet near the security booth."},driver:{name:"Arjun R.",rating:4.8,verified:true},driverStats:{completed:126,onTimePercent:98,cancellations:0},vehicleDetails:{color:"White",airConditioning:true,maskedRegistration:"TS 09 •• 4821"},baseContribution:110,feePerSeat:10,organizationVerified:true,verificationSummary:"Demo: employer and driving licence checks recorded.",comfortNote:"Quiet commute preferred."},variant:"compact",onBookSeats:()=>undefined,bookingPolicy:"Demo cancellation policy: review before confirming."}',
  NearbyRideCard: offerFixture,
  RecommendedRideCard: offerFixture,
  RideManagementCard: offerFixture,
  PassengerProfileCard: profileFixture,
  PassengerRequestCard:
    '{name:"Ananya",origin:"Adyar",destination:"Porur",departure:"Tomorrow",seats:1,onAccept:()=>undefined,onDecline:()=>undefined}',
  ProfileScreen: "{profile:" + profileFixture + ",onEdit:()=>undefined}",
  PaymentSummary: fareFixture,
  RideReceipt: fareFixture,
  RideCostBreakdown: fareFixture,
  RouteSelectionCard:
    '{routes:[{id:"1",origin:"Adyar",destination:"Porur",km:18,minutes:40}],value:"1",onChange:()=>undefined}',
  DraggableItem:
    "{children:exampleNode,bounds:{minX:-40,maxX:40,minY:-30,maxY:30},style:{height:120},onPositionChange:()=>undefined}",
  PinchToZoom:
    "{source:{uri:mediaSampleUri},height:160,onScaleChange:()=>undefined}",
  ImageCropper:
    "{uri:mediaSampleUri,imageWidth:640,imageHeight:400,onCrop:()=>undefined}",
  VideoPreview: '{source:null,title:"Video preview"}',
};
Object.assign(overrides, atomFixtures);
const imports =
  'import React from "react";\nimport * as Pulse from "@orrb/pulse";\nimport * as Icons from "@orrb/pulse-icons";\nimport * as Rides from "@orrb/pulse-rides";\nimport * as Charts from "@orrb/pulse-charts";\nimport { ThemePreview } from "./theme-preview";\nimport { BoxPreviewContent } from "./box-preview";\nimport { mediaSampleUri } from "./media";\n';
let fixtureOut =
  imports +
  '\nexport const exampleNode = React.createElement(Pulse.Text, null, "Your morning commute");\nexport const copyIconNode = React.createElement(Icons.Icon, {name:"copy"});\nexport const themePreviewNode = React.createElement(ThemePreview);\nexport const boxPreviewNode = React.createElement(BoxPreviewContent);\nexport const sampleImage = {uri:' +
  q(names.uri) +
  "};\nexport type Fixture = {name:string;group:string;component:React.ComponentType<Record<string, unknown>>;props:Record<string, unknown>};\nexport const fixtures: Fixture[] = [\n";
const groups = {};
const metadata = [];
const variantProps = new Set([
  "variant",
  "size",
  "tone",
  "material",
  "shape",
  "appearance",
  "visualStyle",
  "axis",
  "alignment",
  "direction",
  "colorMode",
]);
const stateProps = new Set([
  "disabled",
  "loading",
  "selected",
  "checked",
  "defaultChecked",
  "defaultOpen",
  "open",
  "expanded",
  "readonly",
  "readOnly",
  "error",
  "verified",
  "elevated",
  "glass",
  "readOnly",
  "searchable",
  "multiple",
  "multiSelect",
  "showLegend",
  "showGrid",
  "showValue",
  "current",
  "allowAlpha",
  "expandable",
  "clearable",
  "destructive",
  "showTotal",
  "editable",
]);
const omitApi = /^(ref$|key$)/;
const inheritedApi =
  /^(accessibility(Label|Hint|Role|State|Value|LiveRegion|Actions)$|testID$|style$|onPress$|onChangeText$|onFocus$|onBlur$|placeholder$|editable$|multiline$|keyboardType$|secureTextEntry$|maxLength$|autoComplete$|disabled$|numberOfLines$|selectable$|value$|defaultValue$|children$)/;
function apiFor(props, sf) {
  if (!props) return [];
  const t = checker.getTypeOfSymbolAtLocation(
    props,
    props.valueDeclaration ?? sf,
  );
  return checker
    .getPropertiesOfType(t)
    .filter((p) => {
      const d = p.valueDeclaration ?? p.declarations?.[0];
      return (
        d &&
        (!d.getSourceFile().fileName.includes("node_modules") ||
          inheritedApi.test(p.name) ||
          /^(allowFontScaling|maxFontSizeMultiplier|ellipsizeMode|adjustsFontSizeToFit|minimumFontScale)$/.test(
            p.name,
          )) &&
        !omitApi.test(p.name)
      );
    })
    .map((p) => {
      const d = p.valueDeclaration ?? p.declarations?.[0] ?? sf;
      const pt = checker.getTypeOfSymbolAtLocation(p, d);
      const options = pt.isUnion()
        ? pt.types
            .filter((x) => x.isStringLiteral() || x.isNumberLiteral())
            .map((x) => x.value)
        : [];
      const nonNull = pt.isUnion()
        ? pt.types.filter(
            (x) => !(x.flags & (ts.TypeFlags.Undefined | ts.TypeFlags.Null)),
          )
        : [pt];
      const enumOptions =
        options.length >= 2 && options.length === nonNull.length ? options : [];
      const type = checker.typeToString(pt, d, ts.TypeFormatFlags.NoTruncation);
      return {
        name: p.name,
        type,
        required: !(p.flags & ts.SymbolFlags.Optional),
        description: ts.displayPartsToString(
          p.getDocumentationComment(checker),
        ),
        deprecated: p
          .getJsDocTags(checker)
          .some((tag) => tag.name === "deprecated"),
        options: enumOptions,
        control: enumOptions.length
          ? "select"
          : nonNull.every((x) => x.flags & ts.TypeFlags.BooleanLike)
            ? "boolean"
            : nonNull.every((x) => x.flags & ts.TypeFlags.NumberLike)
              ? "number"
              : nonNull.every((x) => x.flags & ts.TypeFlags.StringLike)
                ? "text"
                : undefined,
      };
    });
}
function describeProperty(p) {
  const known = {
    title: "Heading displayed by the component.",
    label: "Visible label for the component.",
    children: "Content rendered inside the component.",
    disabled: "Prevents user interaction when true.",
    loading: "Displays the loading state when true.",
    variant: "Visual or functional variant.",
    size: "Component size preset.",
    tone: "Semantic colour role.",
    value: "Current value supplied to the component.",
    defaultValue: "Initial value for uncontrolled use.",
    defaultOpen: "Initial expanded or open state.",
    open: "Current open state.",
    style: "Additional native styles.",
    placeholder: "Hint shown when the field is empty.",
    testID: "Identifier for automated tests.",
    accessibilityLabel: "Accessible name announced by assistive technology.",
    onPress: "Called when the user activates the component.",
    onChange: "Called when the value changes.",
    onClose: "Called when the component requests dismissal.",
    onChangeText: "Called with the new text on every edit.",
    onFocus: "Called when the field receives focus.",
    onBlur: "Called when the field loses focus.",
    checked: "Selected state for controlled use.",
    defaultChecked: "Initial selected state for uncontrolled use.",
    selected: "Shows the selected state.",
    description: "Supporting text below the label.",
    fullWidth: "Stretches to the width of the container.",
    haptic: "Plays a light haptic on activation (native only).",
    icon: "Icon element.",
    startIcon: "Icon before the label.",
    endIcon: "Icon after the label.",
    leading: "Content before the input.",
    trailing: "Content after the input.",
    min: "Smallest allowed value.",
    max: "Largest allowed value.",
    step: "Increment between values.",
    labelPlacement: "Side of the control the label sits on.",
    indeterminate: "Shows a partially selected state.",
    editable: "Allows text editing.",
    maxLength: "Maximum number of characters.",
    name: "Name to display.",
    color: "Explicit color; overrides the theme.",
    accessibilityHint: "Extra context announced after the name.",
    numberOfLines: "Truncates text after this many lines.",
  };
  return known[p.name] ?? "";
}
function usageFields(fixture) {
  const f = ts.createSourceFile(
    "fixture.tsx",
    "const props = " + fixture,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  );
  const result = new Map();
  const visit = (node) => {
    if (ts.isParenthesizedExpression(node)) return visit(node.expression);
    if (!ts.isObjectLiteralExpression(node)) return;
    for (const p of node.properties) {
      if (ts.isSpreadAssignment(p)) visit(p.expression);
      else if (ts.isPropertyAssignment(p)) {
        const name = p.name.text ?? p.name.getText(f);
        result.set(name, p.initializer.getText(f));
      }
    }
  };
  visit(f.statements[0].declarationList.declarations[0].initializer);
  return [...result].map(([name, expression]) => ({ name, expression }));
}
/** JSON plus explicit undefined, which stories use to demonstrate uncontrolled props. */
function argsSource(args) {
  return (
    "{" +
    Object.entries(args)
      .map(
        ([key, value]) =>
          q(key) +
          ":" +
          (value === undefined
            ? "undefined"
            : value === PHOTO
              ? "portraitSampleUri"
              : q(value)),
      )
      .join(",") +
    "}"
  );
}
function label(value) {
  const words = String(value)
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .toLowerCase();
  return words.charAt(0).toUpperCase() + words.slice(1);
}
function examplesFor(api) {
  const results = [{ name: "Playground", args: {} }];
  for (const item of api) {
    if (
      variantProps.has(item.name) &&
      item.options.length > 0 &&
      item.options.length <= 20
    )
      for (const val of item.options)
        results.push({
          name: label(item.name) + ": " + label(val),
          args: { [item.name]: val },
        });
    else if (item.name === "size" && item.control === "number") {
      for (const n of [32, 44, 56])
        results.push({ name: "Size " + n, args: { size: n } });
    } else if (stateProps.has(item.name) && item.control === "boolean") {
      const state = item.default !== "true";
      results.push({
        name: label(item.name) + (state ? " on" : " off"),
        args: { [item.name]: state },
      });
    } else if (item.name === "error" && item.control === "text")
      results.push({
        name: "Validation error",
        args: { error: "Choose a valid pickup point" },
      });
  }
  return results;
}

for (const rec of records) {
  const sf = program.getSourceFile(rec.file);
  if (!sf) throw Error(rec.file);
  const symbol = checker.getSymbolAtLocation(sf);
  const exported = checker
    .getExportsOfModule(symbol)
    .find((e) => e.name === rec.name);
  if (!exported) throw Error(rec.name);
  const type = checker.getTypeOfSymbolAtLocation(
    exported,
    exported.valueDeclaration ?? sf,
  );
  const sig = type.getCallSignatures()[0];
  const props = sig?.parameters[0];
  let fixture = props
    ? getFixture(
        checker.getTypeOfSymbolAtLocation(props, props.valueDeclaration ?? sf),
        "props",
      )
    : "{}";
  if (
    fixture === "undefined" ||
    fixture.startsWith('"') ||
    fixture === "exampleNode"
  )
    fixture = "{}";
  fixture = overrides[rec.name] ?? fixture;
  const ns =
    rec.pkg === "icons"
      ? "Icons"
      : rec.pkg === "pulse"
        ? "Pulse"
        : rec.pkg === "ride-components"
          ? "Rides"
          : "Charts";
  const group = storyTitle(rec).split("/").slice(0, -1).join("/");
  const api = apiFor(props, sf);
  for (const property of api) {
    if (
      property.control === "text" &&
      /^(color|backgroundColor|borderColor|accentColor|textColor|fillColor|strokeColor)$/.test(
        property.name,
      )
    )
      property.control = "color";
    if (
      property.control === "select" &&
      property.options.length === 2 &&
      ["orientation", "variant", "direction", "axis"].includes(property.name)
    )
      property.control = "radio";
    property.description ||= describeProperty(property);
    property.control = atomControl(rec.name, property) ?? property.control;
    const aliases = aliasOptions[property.name];
    if (
      aliases &&
      (property.options.includes("sm") || property.options.includes("primary"))
    )
      property.options = property.options.filter((o) => !aliases.includes(o));
  }
  const fieldNames = new Set(api.map((p) => p.name));
  if (
    fieldNames.has("onChangeText") &&
    fieldNames.has("editable") &&
    fieldNames.has("value")
  ) {
    // Single-line HTML inputs are void elements. Native accepts specialized text children,
    // but the cross-platform fixture uses value/defaultValue, never children.
    fixture = fixture.replace(/,?"?children"?:exampleNode,?/g, (match) =>
      match.startsWith(",") && match.endsWith(",") ? "," : "",
    );
    const child = api.find((p) => p.name === "children");
    if (child) {
      child.control = undefined;
      child.description =
        "Native-only styled text children. Use value or defaultValue for cross-platform text inputs.";
    }
  }
  if (["Box", "Stack", "HStack", "Surface"].includes(rec.name)) {
    for (const p of api) {
      if (
        [
          "basis",
          "width",
          "height",
          "minWidth",
          "maxWidth",
          "minHeight",
          "maxHeight",
        ].includes(p.name)
      ) {
        p.control = "dimension";
        p.description =
          (p.description ? p.description + " " : "") +
          "Logical points (number), percentage, or auto; blank uses the native default.";
      }
      if (p.name === "responsive") p.control = "object";
    }
  }
  const parameter = sig?.getDeclaration()?.parameters?.[0];
  if (parameter?.name && ts.isObjectBindingPattern(parameter.name)) {
    for (const el of parameter.name.elements) {
      const name = el.propertyName?.getText() ?? el.name.getText();
      const item = api.find((p) => p.name === name);
      if (item && el.initializer) item.default = el.initializer.getText();
    }
  }
  if (rec.name === "HStack") {
    const density = api.find((p) => p.name === "density");
    if (density) density.default = '"comfortable"';
    const align = api.find((p) => p.name === "align");
    if (align) align.default = '"center"';
  }
  if (reviewedTextNames.includes(rec.name)) {
    const child = api.find((p) => p.name === "children");
    if (child) {
      if (rec.name === "CurrencyText") {
        child.control = undefined;
        child.description =
          "Accepted for backwards compatibility; ignored because amount determines content.";
      } else {
        child.control = "text";
        child.description =
          "Content rendered in the text node. The story uses editable strings; production also supports React nodes.";
      }
    }
    const defaultsByName = {
      Heading: {
        variant: '"heading"',
        weight: '"700"',
        accessibilityRole: '"header"',
      },
      Caption: { variant: '"caption"', muted: "true", weight: '"400"' },
      Label: { variant: '"small"', weight: '"600"' },
      NumericText: { variant: '"body"', weight: '"400"' },
      CurrencyText: { variant: '"body"', weight: '"400"', tabular: "true" },
    };
    for (const [name, value] of Object.entries(
      defaultsByName[rec.name] ?? {},
    )) {
      const p = api.find((item) => item.name === name);
      if (p) p.default = value;
    }
  }
  const controlDefaults = {
    Button: {
      variant: '"primary"',
      size: '"md"',
      loading: "false",
      fullWidth: "false",
      haptic: "false",
    },
    IconButton: {
      variant: '"ghost"',
      size: '"md"',
      loading: "false",
      fullWidth: "false",
      haptic: "false",
    },
    SegmentedControl: { scrollable: "options.length > 4" },
  };
  for (const [name, value] of Object.entries(controlDefaults[rec.name] ?? {})) {
    const p = api.find((item) => item.name === name);
    if (p) p.default = value;
  }
  if (rec.name === "Avatar")
    for (const p of api) {
      if (p.name === "size") {
        p.control = "select";
        p.options = ["xsmall", "small", "medium", "large", "xlarge"];
      }
      if (["customColor", "badgeProps"].includes(p.name)) p.control = "object";
    }
  // TypeScript's union traversal order depends on other declarations. Retain
  // existing deep links for all components sharing RideCardProps.
  if (
    [
      "RideOfferCard",
      "RideMatchCard",
      "NearbyRideCard",
      "RecommendedRideCard",
      "RideManagementCard",
      "UpcomingRideCard",
    ].includes(rec.name)
  ) {
    const variant = api.find((p) => p.name === "variant");
    if (variant)
      variant.options = ["compact", "active", "detailed", "expandable"];
  }
  const examples = examplesFor(api).filter(
    (example) =>
      !reviewedTextNames.includes(rec.name) || !("disabled" in example.args),
  );
  const mediaExamples = {
    DraggableItem: [
      { name: "Horizontal only", args: { axis: "x" } },
      { name: "Vertical only", args: { axis: "y" } },
      { name: "Fine movement", args: { step: 4 } },
    ],
    PinchToZoom: [
      { name: "Double initial zoom", args: { initialScale: 2 } },
      { name: "Fine zoom steps", args: { zoomStep: 0.1 } },
    ],
    ImageCropper: [
      { name: "Square crop", args: { aspectRatio: 1 } },
      { name: "Wide crop", args: { aspectRatio: 16 / 9 } },
      { name: "Transparent PNG", args: { format: "png" } },
    ],
    VideoPreview: [
      { name: "Muted playback", args: { muted: true } },
      { name: "Cover fit", args: { contentFit: "cover" } },
    ],
    Grid: [
      {
        name: "Compact responsive grid",
        args: { columns: 3, compactColumns: 2 },
      },
    ],
    Counter: [{ name: "Limited quantity", args: { min: 1, max: 5, value: 2 } }],
    CarouselPagination: [
      { name: "Long pagination", args: { count: 25, index: 12 } },
    ],
  };
  if (mediaExamples[rec.name]) examples.push(...mediaExamples[rec.name]);

  if (["Text", "Heading", "Caption", "Label"].includes(rec.name)) {
    const hindi = {
      Text: "आपकी सुबह की यात्रा",
      Heading: "आपकी अगली यात्रा",
      Caption: "400 मीटर · 4 मिनट पैदल",
      Label: "पिकअप स्थान",
    };
    examples.push(
      { name: "Hindi content", args: { children: hindi[rec.name] } },
      {
        name: "Long wrapping content",
        args: {
          children:
            "Pickup at Cyber Towers Gate 2 near the main security entrance. Allow extra time when walking from the office.",
        },
      },
      {
        name: "One line ellipsis",
        args: {
          children:
            "Pickup at Cyber Towers Gate 2 near the main security entrance",
          numberOfLines: 1,
          ellipsizeMode: "tail",
        },
      },
      { name: "Centered text", args: { align: "center" } },
      { name: "Right aligned", args: { align: "right" } },
    );
  }
  if (rec.name === "Text") {
    for (const weight of ["300", "400", "500", "600", "700", "800"])
      examples.push({ name: "Weight " + weight, args: { weight } });
    examples.push(
      { name: "Custom metrics", args: { lineHeight: 28, letterSpacing: 0.3 } },
      { name: "Muted text", args: { muted: true } },
      {
        name: "Selectable location",
        args: { children: "Cyber Towers · Gate 2", selectable: true },
      },
      { name: "Tabular time", args: { children: "6:30 PM", tabular: true } },
    );
  }
  if (rec.name === "Heading") {
    for (const level of [1, 2, 3, 4, 5, 6])
      examples.push({ name: "Heading level " + level, args: { level } });
  }
  if (rec.name === "NumericText") {
    examples.push(
      { name: "Indian grouping", args: { value: 123456.78, locale: "en-IN" } },
      { name: "Hindi locale", args: { value: 123456.78, locale: "hi-IN" } },
      { name: "Percent ratio", args: { value: 0.98, format: "percent" } },
      {
        name: "Fixed precision",
        args: {
          value: 12.5,
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        },
      },
      { name: "No grouping", args: { value: 123456, useGrouping: false } },
      { name: "Zero", args: { value: 0 } },
      { name: "Negative", args: { value: -12.5 } },
      { name: "Missing value", args: { value: null } },
      {
        name: "Right aligned tabular count",
        args: { value: 126, align: "right" },
      },
      { name: "Proportional numerals", args: { value: 126, tabular: false } },
    );
  }
  if (rec.name === "CurrencyText") {
    examples.push(
      { name: "Indian grouping", args: { amount: 123456.78, locale: "en-IN" } },
      { name: "Hindi locale", args: { amount: 123456.78, locale: "hi-IN" } },
      { name: "Whole rupee", args: { amount: 120, maximumFractionDigits: 0 } },
      { name: "Currency code", args: { currencyDisplay: "code" } },
      { name: "Narrow symbol", args: { currencyDisplay: "narrowSymbol" } },
      { name: "Currency name", args: { currencyDisplay: "name" } },
      {
        name: "US dollar",
        args: { amount: 12.5, currencyCode: "USD", locale: "en-US" },
      },
      { name: "Zero fare", args: { amount: 0 } },
      { name: "Negative adjustment", args: { amount: -20 } },
      {
        name: "Invalid currency fallback",
        args: { currencyCode: "?", fallback: "—" },
      },
      {
        name: "Right aligned fare",
        args: { amount: 240, align: "right", variant: "title", weight: "700" },
      },
    );
  }
  if (rec.name === "Icon") {
    examples.splice(1);
    for (const name of api.find((p) => p.name === "name")?.options ?? [])
      examples.push({ name: "Glyph " + name, args: { name } });
    for (const size of [16, 22, 28])
      examples.push({ name: "Size " + size, args: { size } });
    examples.push(
      { name: "Muted glyph", args: { muted: true } },
      { name: "Verified state", args: { name: "shield", tone: "success" } },
      { name: "Warning state", args: { name: "shield", tone: "warning" } },
      { name: "Error state", args: { name: "x", tone: "error" } },
      { name: "Informational state", args: { name: "bell", tone: "info" } },
      { name: "Heavier stroke", args: { strokeWidth: 2.5 } },
      { name: "Labeled image", args: { name: "route", label: "Trip route" } },
      {
        name: "Mirrored direction",
        args: { name: "arrow-right", mirror: "always" },
      },
      { name: "Native RTL auto", args: { name: "arrow-left", mirror: "auto" } },
    );
  }
  if (rec.name === "Box") {
    examples.push(
      {
        name: "Horizontal wrap",
        args: {
          direction: "row",
          wrap: "wrap",
          gap: 8,
          justify: "space-between",
        },
      },
      {
        name: "Logical axis spacing",
        args: {
          padding: 0,
          paddingHorizontal: 16,
          paddingVertical: 12,
          rowGap: 12,
          marginHorizontal: 8,
        },
      },
      {
        name: "Independent row and column gaps",
        args: {
          direction: "row",
          wrap: "wrap",
          gap: 0,
          rowGap: 12,
          columnGap: 4,
        },
      },
      {
        name: "Center aligned",
        args: { align: "center", justify: "center", minHeight: 200 },
      },
      { name: "Stretch", args: { align: "stretch", width: "100%" } },
      {
        name: "Bounded width",
        args: { width: "100%", maxWidth: 420, alignSelf: "center" },
      },
      {
        name: "Responsive layout",
        args: {
          responsive: {
            compact: { direction: "column", padding: 8, gap: 4 },
            medium: { direction: "row", wrap: "wrap", padding: 20, gap: 12 },
            expanded: { padding: 32, gap: 16 },
          },
        },
      },
      {
        name: "Surface fill",
        args: { background: "elevated", radius: 20, padding: 16 },
      },
      {
        name: "Transparent layout",
        args: { background: "transparent", radius: 0, padding: 0 },
      },
      {
        name: "Clipped boundary",
        args: { overflow: "hidden", radius: 12, maxHeight: 100 },
      },
    );
  }
  if (rec.name === "Stack") {
    examples.push(
      { name: "Compact density", args: { density: "compact" } },
      { name: "Comfortable density", args: { density: "comfortable" } },
      { name: "Spacious density", args: { density: "spacious" } },
      { name: "Zero spacing", args: { gap: 0 } },
      {
        name: "Explicit gap overrides density",
        args: { density: "spacious", gap: 4 },
      },
      { name: "Center aligned", args: { align: "center" } },
      {
        name: "Responsive density and direction",
        args: {
          responsive: {
            compact: { gap: 4 },
            medium: { direction: "row", wrap: "wrap", gap: 16 },
            expanded: { gap: 24 },
          },
        },
      },
      {
        name: "Bounded vertical group",
        args: { maxWidth: 420, width: "100%", alignSelf: "center" },
      },
    );
  }
  if (rec.name === "HStack") {
    examples.push(
      { name: "Compact density", args: { density: "compact" } },
      { name: "Comfortable density", args: { density: "comfortable" } },
      { name: "Spacious density", args: { density: "spacious" } },
      { name: "Justify space between", args: { justify: "space-between" } },
      {
        name: "Wrap long rows",
        args: { wrap: "wrap", rowGap: 8, columnGap: 4 },
      },
      { name: "Stretch cross axis", args: { align: "stretch" } },
      { name: "Compact collapse", args: { collapseOnCompact: true } },
      {
        name: "Compact override",
        args: {
          collapseOnCompact: true,
          responsive: {
            compact: { align: "center", gap: 4 },
            medium: { gap: 16 },
          },
        },
      },
      { name: "Zero spacing", args: { gap: 0 } },
    );
  }
  if (rec.name === "Surface") {
    for (const example of examples) {
      if ("material" in example.args) example.args.glass = true;
    }
    examples.push(
      { name: "Solid standard", args: { glass: false } },
      {
        name: "Raised surface",
        args: { glass: false, surfaceTone: "elevated" },
      },
      { name: "Muted surface", args: { glass: false, surfaceTone: "muted" } },
      { name: "Legacy elevated flag", args: { glass: false, elevated: true } },
      { name: "Glass inherits theme", args: {} },
      { name: "No border", args: { border: "none" } },
      { name: "Subtle hairline", args: { border: "subtle" } },
      { name: "Strong border", args: { border: "strong" } },
      { name: "Explicit ambient highlight", args: { highlight: true } },
      { name: "No highlight", args: { highlight: false } },
      {
        name: "Zero radius and padding",
        args: { radius: 0, padding: 0, gap: 0 },
      },
      {
        name: "Responsive surface",
        args: {
          responsive: {
            compact: { padding: 8, radius: 12 },
            medium: { padding: 24, radius: 24 },
            expanded: { padding: 32 },
          },
        },
      },
      {
        name: "Horizontal content flow",
        args: { direction: "row", wrap: "wrap", justify: "space-between" },
      },
    );
  }
  if (rec.name === "AdaptiveMenu" || rec.name === "Menu") {
    for (const ex of examples) {
      if (
        ex.args.variant === "group" ||
        ex.args.variant === "accordion" ||
        ex.args.variant === "multilevel"
      ) {
        ex.args.options = [
          {
            title: "Rides",
            value: "rides",
            options: [
              { label: "Morning", value: "morning" },
              { label: "Evening", value: "evening" },
            ],
          },
        ];
      }
    }
    examples.push({
      name: "Multi-select with select all",
      args: { multiple: true, enableSelectAll: true, value: ["morning"] },
    });
  }
  if (rec.name === "PulseThemeProvider") {
    examples.push(
      {
        name: "Obsidian standard light",
        args: {
          themeFamily: "obsidian",
          colorMode: "light",
          visualStyle: "standard",
        },
      },
      {
        name: "Obsidian standard dark",
        args: {
          themeFamily: "obsidian",
          colorMode: "dark",
          visualStyle: "standard",
        },
      },
      {
        name: "Obsidian glass light",
        args: {
          themeFamily: "obsidian",
          colorMode: "light",
          visualStyle: "glass",
        },
      },
      {
        name: "Obsidian glass dark",
        args: {
          themeFamily: "obsidian",
          colorMode: "dark",
          visualStyle: "glass",
        },
      },
      {
        name: "Legacy light",
        args: { themeFamily: "legacy", colorMode: "light" },
      },
      {
        name: "Legacy dark",
        args: { themeFamily: "legacy", colorMode: "dark" },
      },
      { name: "English", args: { locale: "en-IN" } },
      { name: "Hindi", args: { locale: "hi-IN" } },
      { name: "Custom accent", args: { accent: "#295A92" } },
      { name: "Motion off", args: { motion: "off" } },
      { name: "Reduced motion", args: { reducedMotion: true } },
      {
        name: "Glass with opaque fallback",
        args: { visualStyle: "glass", reducedTransparency: true },
      },
      { name: "Instant theme change", args: { transition: "none" } },
      {
        name: "Layout transparent provider",
        args: { surface: "none", transition: "none" },
      },
    );
  }
  const focusedVariants = {
    AudioPlayer: [
      ["Playing", { playing: true }],
      ["Finished", { position: 84 }],
      ["No duration", { duration: 0, position: 0 }],
    ],
    AudioModal: [["Playing", { playing: true }]],
    AudioCaptureModal: [
      ["Recording", { recording: true }],
      ["Capture error", { error: "Microphone permission is required." }],
    ],
    VideoModal: [["Recording", { recording: true }]],
    ScreenshotModal: [
      ["Capture error", { error: "Screen capture is unavailable." }],
    ],
    EvidenceUploadV2: [
      ["Empty", { defaultFiles: [] }],
      ["Read only", { readOnly: true }],
      ["At limit", { maxFiles: 1 }],
    ],
    EvidencePanel: [["Empty", { defaultFiles: [] }]],
    ImageAnnotator: [
      ["Blank canvas", { defaultMarkers: [] }],
      ["Read only", { readOnly: true }],
    ],
    MarkupPanel: [["Empty", { markers: [] }]],
    MarkupTimeline: [["No history", { events: [] }]],
    ZoomControls: [["Zoomed in", { defaultValue: 2 }]],
    TagInput: [
      ["Empty", { defaultValue: [] }],
      ["At limit", { maxTags: 2 }],
    ],
    BatchActionBar: [["No selection", { count: 0 }]],
    AsyncState: [
      ["Loading", { status: "loading", progress: 45 }],
      ["Empty", { status: "empty" }],
      ["Failed", { status: "error", message: "Unable to load records" }],
    ],
    GanttChartV2: [
      ["Empty timeline", { tasks: [] }],
      ["Selected task", { selected: "2" }],
    ],
    CommandPalette: [["No commands", { commands: [] }]],
    RequestAccess: [
      ["Request failed", { error: "The request could not be sent." }],
    ],
    TaskSwitcher: [["No tasks", { tasks: [] }]],
    RideTimeFareHeader: [
      ["Active trip", { active: true }],
      ["Unknown fare", { pricePerSeat: -1 }],
      ["Scheduled ride", { recurring: "Weekday commute" }],
      [
        "Hindi labels",
        { locale: "hi-IN", departure: "शाम 6:30", arrival: "शाम 7:05" },
      ],
    ],
    RideDriverVehicleSummary: [
      ["Unverified driver", { driver: { name: "Ananya", verified: false } }],
      [
        "Long names",
        {
          driver: { name: "Ananya Lakshmi Rao", rating: 4.8, verified: true },
          vehicle: "Hyundai Grand i10 Nios",
        },
      ],
      ["No rating", { driver: { name: "Arjun R.", verified: true } }],
    ],
    CoRiderPrivacyPanel: [
      ["No consent", { optedIn: false }],
      ["No availability", { seats: 0 }],
      ["Hindi", { locale: "hi-IN" }],
    ],
    DriverReliabilityStats: [
      [
        "Unavailable metrics",
        { onTimePercent: -1, completed: -1, cancellations: -1 },
      ],
      ["Large counts", { completed: 12000, cancellations: 345 }],
      ["Hindi", { locale: "hi-IN" }],
    ],
    VerifiedIdentityLedger: [
      ["No evidence", { evidence: [], summary: "" }],
      [
        "Expired evidence",
        {
          evidence: [
            { id: "license", label: "Driving licence", status: "expired" },
          ],
        },
      ],
    ],
    MaskedRegistrationCopy: [
      ["Unmasked input", { registration: "TS09AB4821" }],
      ["No copy", { copyable: false }],
      ["Unavailable", { registration: "" }],
    ],
    PassengerSeatSelector: [
      ["Segments", { variant: "segmented" }],
      ["Sold out", { max: 0 }],
      ["Disabled", { disabled: true }],
      ["Large capacity", { max: 6, variant: "segmented" }],
    ],
    KeyValueList: [
      ["Stacked", { layout: "stacked" }],
      ["No dividers", { dividers: false }],
      [
        "Long values",
        {
          items: [
            {
              label: "Platform and safety service contribution",
              value: "₹12,345.00",
            },
            {
              label: "Pickup",
              value: "Cyber Towers security entrance, side gate",
            },
          ],
        },
      ],
    ],
    FareBreakdown: [
      ["Mismatch", { showMismatch: true, total: 120 }],
      ["Custom total label", { totalLabel: "Total payable" }],
      ["Hindi locale", { locale: "hi-IN" }],
    ],
    RidePolicyLinks: [
      ["Hindi", { locale: "hi-IN", policy: "रद्द करने की नीति की समीक्षा करें।" }],
    ],
    RideOfferCard: [
      [
        "Segmented seats",
        { variant: "detailed", seatSelectionStyle: "segmented" },
      ],
      ["Booking progress", { variant: "detailed", loading: true }],
      ["Hindi", { locale: "hi-IN", variant: "detailed" }],
    ],
    RideSummaryCard: [
      ["Compact", { variant: "compact" }],
      ["Active", { variant: "active" }],
    ],
    RideDetailsScreen: [
      ["Booking progress", { loading: true }],
      ["Hindi", { locale: "hi-IN" }],
    ],
    ActiveRideScreen: [
      ["PIN concealed", { showPickupPin: false }],
      ["Hindi", { locale: "hi-IN" }],
    ],

    BottomSheet: [
      ["Compact height", { maxHeightRatio: 0.45 }],
      ["No handle", { showHandle: false }],
      ["Explicit close", { closeOnBackdrop: false }],
      ["Instant transition", { animation: "none" }],
      ["Fade", { animation: "fade" }],
      ["Hindi title", { title: "यात्रा का विवरण" }],
      [
        "Long title",
        {
          title:
            "Review the pickup location, route and safety information for your morning commute",
        },
      ],
    ],
    CopyButton: [
      [
        "Custom feedback",
        { copiedLabel: "Plate copied", errorLabel: "Copy unavailable" },
      ],
      ["Persistent feedback", { feedbackMs: 0 }],
      ["Empty value", { value: "" }],
      ["Hindi label", { label: "कॉपी करें", copiedLabel: "कॉपी हो गया" }],
    ],
    Skeleton: [
      ["Loaded content", { loading: false }],
      ["Rounded placeholder", { radius: 24, height: 72 }],
      ["Compact width", { width: "65%", height: 24 }],
      [
        "Accessible loading",
        { accessibilityLabel: "Loading ride information" },
      ],
    ],
    HoldToConfirmButton: [
      [
        "Non-destructive confirmation",
        { label: "Hold to confirm", destructive: false },
      ],
      ["Long hold", { holdMs: 1500 }],
      ["Explicit holding feedback", { holdingLabel: "Keep holding" }],
      ["Hindi", { label: "हटाने के लिए दबाए रखें", holdingLabel: "दबाए रखें…" }],
    ],
    RatingInput: [
      ["Unrated", { value: 0 }],
      ["Full rating", { value: 5 }],
      ["Clearable", { allowClear: true }],
      ["Ten stars", { max: 10, value: 6 }],
      ["Large star", { size: "large", value: 4 }],
    ],
    SearchInput: [
      ["Search unroll", { expandable: true }],
      ["Initially expanded", { expandable: true, defaultExpanded: true }],
      ["Prefilled", { defaultValue: "Cyber Towers" }],
      ["No clear action", { clearable: false, defaultValue: "Cyber Towers" }],
      ["Read only", { editable: false, defaultValue: "Cyber Towers" }],
      ["Hindi", { placeholder: "यात्रा खोजें", label: "खोजें" }],
    ],
    ContextMenu: [
      ["Initially open", { defaultOpen: true }],
      ["Keep open after action", { defaultOpen: true, closeOnSelect: false }],
      ["Empty actions", { actions: [] }],
      ["Disabled", { disabled: true }],
      ["Bounded menu", { maxMenuHeight: 96, defaultOpen: true }],
    ],
    RouteSummary: [
      [
        "With pickup notes",
        {
          originNote: "Wait near security booth",
          walkingMeters: 400,
          walkingMinutes: 4,
          destinationNote: "Main entrance",
        },
      ],
      ["Compact", { variant: "compact" }],
      ["Distance unavailable", { km: -1, minutes: -1 }],
      [
        "Long locations",
        {
          origin:
            "Cyber Towers main security entrance next to the west pedestrian walkway",
          destination:
            "Gachibowli technology park main entrance near the visitor gate",
        },
      ],
      [
        "Hindi",
        {
          origin: "साइबर टावर्स गेट 2",
          destination: "गच्चीबौली मुख्य द्वार",
          locale: "hi-IN",
          walkingMeters: 400,
        },
      ],
    ],
    SeatAvailabilityIndicator: [
      ["Full", { seats: 0 }],
      ["One seat", { seats: 1 }],
      ["Low availability", { seats: 1, lowAvailabilityThreshold: 1 }],
      ["Booked seats", { seats: 2, bookedSeats: 1, capacity: 3 }],
      ["Unknown", { seats: -1 }],
    ],
    IdentityVerificationStatus: [
      "verified",
      "pending",
      "unverified",
      "expired",
      "rejected",
    ].map((status) => ["Status " + status, { status }]),
    OrganizationVerificationBadge: [
      ...["verified", "pending", "unverified", "expired", "rejected"].map(
        (status) => ["Status " + status, { status }],
      ),
      [
        "Long organization name",
        { name: "Hyderabad Technology Park Corporate Commuter Association" },
      ],
    ],

    MotionPressable: [
      ["Subtle feedback", { feedback: "subtle" }],
      ["No automatic feedback", { feedback: "none" }],
      ["Custom pressed opacity", { pressOpacity: 0.75 }],
      ["Disabled", { disabled: true }],
    ],
    MotionCollapse: [
      ["Closed", { open: false }],
      ["Preserve child state", { open: false, keepMounted: true }],
      ["Instant", { duration: 0 }],
      ["Measured reveal", { duration: 280 }],
    ],
    MotionEntrance: [
      ["Instant", { duration: 0 }],
      ["Skip initial entrance", { animateOnMount: false }],
      ["Keyed reveal", { transitionKey: "active-trip", duration: 280 }],
    ],
    Button: [
      ["Localized loading", { loading: true, loadingLabel: "बुकिंग हो रही है" }],
      ["Full width", { fullWidth: true }],
      ["Progress at zero", { loading: true, progress: 0 }],
      [
        "Long label",
        { children: "Confirm morning commute and reserve your seat" },
      ],
    ],
    IconButton: [
      ["Busy", { loading: true }],
      ["Disabled", { disabled: true }],
      ["Outlined", { variant: "outline" }],
    ],
    Divider: [
      ["Vertical", { orientation: "vertical", style: { height: 80 } }],
      ["Strong", { strong: true }],
      ["Inset", { inset: 16 }],
      ["Thick", { thickness: 2 }],
    ],
    Badge: [
      ["Overflow", { badgeContent: 126, max: 99 }],
      ["Zero", { badgeContent: 0, showZero: true }],
      ["Hide zero", { badgeContent: 0, showZero: false }],
      ["Invisible", { invisible: true }],
      ["Custom color", { customColor: "#B4B4B4", variant: "standard" }],
    ],
    Avatar: [
      ["Custom initials", { initials: "AR" }],
      ["Verified", { verified: true }],
      ["Image", { src: names.uri }],
      ["Offline image fallback", { src: "data:image/png;base64,invalid" }],
      [
        "Custom color",
        { customColor: { bgColor: "#D8D8D8", color: "#151515" } },
      ],
      ["Disabled", { disabled: true }],
    ],
    RatingDisplay: [
      ["No maximum", { showMax: false }],
      ["Two decimals", { precision: 2 }],
      ["Large count", { count: 12600 }],
      ["Unavailable", { value: -1 }],
      ["Hindi locale", { locale: "hi-IN" }],
    ],
    Checkbox: [
      ["Selected", { checked: true }],
      ["Mixed", { indeterminate: true }],
      ["Start label", { labelPlacement: "start" }],
      ["Hindi", { label: "सहयात्री की सहमति वाली जानकारी दिखाएँ" }],
    ],
    Switch: [
      ["On", { checked: true }],
      ["End label", { labelPlacement: "end" }],
      ["Hindi", { label: "यात्रा रिमाइंडर" }],
    ],
    SegmentedControl: [
      ["Collapsed", { value: "collapsed" }],
      ["Active trip", { value: "active" }],
      [
        "Disabled option",
        {
          options: [
            { label: "Collapsed", value: "collapsed" },
            { label: "Expanded", value: "expanded" },
            { label: "Active trip", value: "active", disabled: true },
          ],
        },
      ],
      [
        "Scrollable",
        {
          scrollable: true,
          options: [
            { label: "Collapsed", value: "collapsed" },
            { label: "Expanded", value: "expanded" },
            { label: "Active trip", value: "active" },
            { label: "Completed", value: "completed" },
            { label: "Cancelled", value: "cancelled" },
          ],
        },
      ],
      [
        "Hindi",
        {
          options: [
            { label: "संक्षिप्त", value: "collapsed" },
            { label: "विस्तृत", value: "expanded" },
            { label: "सक्रिय यात्रा", value: "active" },
          ],
        },
      ],
    ],
  };
  for (const [name, args] of atomExamples[rec.name] ??
    focusedVariants[rec.name] ??
    []) {
    if (!examples.some((e) => JSON.stringify(e.args) === JSON.stringify(args)))
      examples.push({ name, args });
  }
  if (rec.name === "Avatar") {
    examples.push({
      name: "Badge",
      args: {
        withBadge: true,
        badgeProps: { variant: "standard", badgeContent: 3 },
      },
    });
  }
  if (rec.name === "Button") {
    for (const ex of examples)
      if (ex.name === "Loading on") ex.args.variant = "primary";
    examples.push({
      name: "Determinate progress",
      args: { variant: "primary", loading: true, progress: 0.5 },
    });
  }
  if (rec.name === "IconButton" || rec.name === "FloatingActionButton")
    examples.push({
      name: "Determinate progress",
      args: { loading: true, progress: 0.5 },
    });
  if (
    [
      "RideOfferCard",
      "RideMatchCard",
      "NearbyRideCard",
      "RecommendedRideCard",
      "RideManagementCard",
      "UpcomingRideCard",
    ].includes(rec.name)
  ) {
    const order = [
      "Playground",
      "variant compact",
      "variant active",
      "variant detailed",
      "variant expandable",
    ];
    examples.sort(
      (a, b) =>
        (order.includes(a.name) ? order.indexOf(a.name) : order.length) -
        (order.includes(b.name) ? order.indexOf(b.name) : order.length),
    );
  }
  const defaults = Object.fromEntries(
    api
      .filter((p) => p.default !== undefined && !p.required)
      .map((p) => [p.name, p.default]),
  );
  const title = storyTitle(rec);
  const id = storySlug(legacyTitle(rec));
  const moduleName =
    rec.pkg === "icons"
      ? "@orrb/pulse-icons"
      : rec.pkg === "pulse"
        ? "@orrb/pulse"
        : rec.pkg === "ride-components"
          ? "@orrb/pulse-rides"
          : "@orrb/pulse-charts";
  metadata.push({
    ...rec,
    title,
    id,
    jsDoc: ts.displayPartsToString(exported.getDocumentationComment(checker)),
    api,
    examples,
    fixture,
    moduleName,
    defaults,
  });

  (groups[group] ??= []).push(rec.name);
  fixtureOut +=
    "{name:" +
    q(rec.name) +
    ",group:" +
    q(group) +
    ",component:" +
    ns +
    "." +
    rec.name +
    " as unknown as React.ComponentType<Record<string, unknown>>,props:" +
    fixture +
    " as Record<string,unknown>},\n";
}
fixtureOut +=
  '];\nexport function getFixture(name:string):Fixture{const found=fixtures.find(x=>x.name===name);if(!found)throw new Error("Missing fixture: "+name);return found;}\n';
fs.mkdirSync("apps/playground/story-fixtures", { recursive: true });
fs.writeFileSync(
  "apps/playground/story-fixtures/catalog.ts",
  await prettier.format(fixtureOut, { parser: "typescript" }),
);
const storyDir = "apps/playground/.rnstorybook/stories";
fs.mkdirSync(storyDir, { recursive: true });
for (const file of fs.readdirSync(storyDir))
  if (file.endsWith(".generated.stories.tsx"))
    fs.unlinkSync(path.join(storyDir, file));
const sourcesPath = "apps/playground/storybook-public";
fs.rmSync(sourcesPath + "/components", { recursive: true, force: true });
fs.rmSync(sourcesPath + "/source", { recursive: true, force: true });
fs.mkdirSync(sourcesPath + "/components", { recursive: true });
for (const rec of metadata) {
  const id = rec.id;
  const argTypes = {};
  // Preserve the generated variant order and IDs, but place common, editable
  // props ahead of inherited native accessibility and style options in Docs.
  const commonProps = [
    "title",
    "label",
    "children",
    "value",
    "variant",
    "size",
    "tone",
    "disabled",
    "loading",
    "checked",
    "selected",
    "open",
    "defaultOpen",
    "description",
    "placeholder",
    "error",
    "helper",
    "fullWidth",
  ];
  const priority = (p) => {
    if (/^accessibility|^aria|^testID$|^style$|^onFocus$|^onBlur$/.test(p.name))
      return 1000;
    const common = commonProps.indexOf(p.name);
    if (common >= 0) return common;
    return p.required ? 30 : p.control ? 40 : 60;
  };
  const orderedApi = [...rec.api].sort((a, b) => priority(a) - priority(b));
  for (const p of orderedApi)
    argTypes[p.name] = {
      control:
        p.control === "dimension"
          ? "text"
          : p.control === "icon"
            ? "select"
            : (p.control ?? false),
      options:
        p.control === "icon"
          ? "$iconOptions"
          : p.options.length
            ? p.options
            : undefined,
      mapping: p.control === "icon" ? "$iconMapping" : undefined,
      description: p.description || describeProperty(p),
      type: p.options.length
        ? { name: "enum", value: p.options, required: p.required }
        : p.control === "boolean" ||
            p.control === "number" ||
            p.control === "text"
          ? {
              name: p.control === "text" ? "string" : p.control,
              required: p.required,
            }
          : { name: "other", value: p.type, required: p.required },
      table: {
        disable: p.deprecated || undefined,
        category: /^on[A-Z]/.test(p.name)
          ? "Events"
          : /^accessibility|^aria/.test(p.name)
            ? "Accessibility"
            : /^(style|testID|allowFontScaling|maxFontSizeMultiplier|minimumFontScale|adjustsFontSizeToFit|selectable|ellipsizeMode|haptic)$/.test(
                  p.name,
                )
              ? "Advanced"
              : undefined,
        type: { summary: p.type },
        defaultValue:
          p.default === undefined ? undefined : { summary: p.default },
      },
    };
  const scalarDefaults = Object.fromEntries(
    rec.api.flatMap((p) => {
      if (!p.control || p.default === undefined) return [];
      try {
        const value = JSON.parse(p.default);
        return ["string", "boolean", "number"].includes(typeof value)
          ? [[p.name, value]]
          : [];
      } catch {
        return [];
      }
    }),
  );
  let story =
    'import React from "react";\nimport type { Meta, StoryObj } from "@storybook/react-native";\nimport { getFixture } from "../../story-fixtures/catalog";\nimport { InteractiveExample } from "../../story-fixtures/interactive";\n';
  if (rec.api.some((p) => p.control === "icon"))
    story +=
      'import { iconOptions, iconMapping } from "../../story-fixtures/icon-control";\n';
  if (rec.examples.some((e) => Object.values(e.args).includes(PHOTO)))
    story +=
      'import { portraitSampleUri } from "../../story-fixtures/media";\n';
  const description =
    rec.name === "Box"
      ? "Layout-only native foundation with spacing, flex, sizing, semantic fills and optional viewport-responsive overrides. Explicit style takes precedence."
      : rec.name === "Surface"
        ? "Semantic solid or glass layout surface with accessible transparency fallback, content spacing, configurable borders and optional top-edge highlight."
        : rec.name === "HStack"
          ? "Row-first Stack with center alignment, density, wrapping, native sizing and optional compact collapse."
          : rec.name === "Stack"
            ? "Column-first layout using Box, density presets and optional responsive overrides; all native layout props remain available."
            : rec.name === "PulseThemeProvider"
              ? "Context-only theme foundation by default, with opt-in Obsidian palettes, locale preference, system accessibility and optional root-surface motion."
              : componentSummary(rec.name, rec.kind, rec.api, rec.jsDoc);
  const guidance = {
    overview: description,
    usage:
      rec.name === "Box"
        ? "Use Box for non-interactive layout. Supply numeric spacing or primitive spacing tokens; responsive compact overrides below 360px, medium above 600px and expanded above 900px. Style is last. Preview at 280px, 390px and tablet widths; use ScrollContainer for scrolling."
        : rec.name === "Surface"
          ? "Surface defaults to theme material, 16-point padding and 20-point radius. Standard surfaces are flat; glass highlights are optional. surfaceTone overrides elevated. Reduced transparency keeps the surface opaque. Native style is applied last."
          : rec.name === "HStack"
            ? "HStack defaults to row, center and 12-point spacing. Enable collapseOnCompact for a vertical layout below 360px; explicit responsive overrides win. Use wrap for longer strings and child flex sizing for equal columns."
            : rec.name === "Stack"
              ? "Stack defaults to column and 12-point spacing. Choose compact (8), comfortable (12), spacious (24), or set gap directly; viewport and style overrides take precedence. Preview at 280px and tablet widths; use ScrollContainer for scrolling."
              : rec.name === "PulseThemeProvider"
                ? "ORRB Obsidian is the default; set themeFamily=legacy for prior colors. Use surface=fill with transition=fade only at a bounded root. The visual sample uses theme roles directly; its booking action is illustrative. Test compact 320px, standard 390px, and expanded widths."
                : rec.pkg === "charts"
                  ? "Supply labelled numeric data. Keep the accessible data summary and validate input ranges before rendering."
                  : rec.file.includes("reference-data")
                    ? "Connect selection, change and action callbacks to your data model; server mutations stay in application code."
                    : rec.file.includes("reference-workflows")
                      ? "Connect caller-provided verification, upload and submission callbacks to your application's secure services. Preview data is illustrative."
                      : rec.file.includes("reference-patterns")
                        ? "Compose this pattern using the supplied fields, records or slots. Pass real actions from the application instead of the demo callbacks."
                        : rec.file.includes("advanced-media")
                          ? "Supply local or authorised remote media, handle errors and test the gesture or permission flow on a physical device."
                          : rec.pkg === "ride-components"
                            ? "Use real ride data and application callbacks. Do not treat illustrative fares, driver details or booking policies as live data."
                            : "",
    accessibility:
      rec.name === "Box"
        ? "Box is non-interactive. Keep child reading order meaningful, avoid clipping essential text and do not use Box as a substitute for a semantic button. Direction reverse changes layout, not logical reading order. EN/HI sample text uses the shared locale."
        : rec.name === "Surface"
          ? "Surface is not an interactive control. Decorations are hidden from accessibility and never intercept touches. Enable reduced transparency for a solid fallback. Use strong border for meaningful boundaries, and avoid clipping focus indicators or meaningful text."
          : rec.name === "HStack"
            ? "Maintain source reading order; compact collapse preserves that order. Use directional spacing and permit translated labels to wrap. The structural component never inserts focus targets or animations."
            : rec.name === "Stack"
              ? "Stack creates no focus targets, wrappers or motion. Preserve child reading order, permit text wrapping and provide accessible touch targets in interactive children. EN/HI sample uses shared locale."
              : rec.name === "PulseThemeProvider"
                ? "System reduced motion is never overridden. System reduced transparency on iOS or explicit reducedTransparency keeps consumers opaque. Locale is a preference, not automatic translation. Distinguish status with text and semantic colors; verify actual foreground/background pairs and screen reader behavior."
                : rec.pkg === "charts"
                  ? "Keep the numeric summary available to assistive technology and do not communicate a data distinction using colour alone."
                  : rec.file.includes("inputs") ||
                      rec.file.includes("reference-controls")
                    ? "Use a visible label and meaningful accessibility label; preserve validation messages, focus, disabled state and the minimum 48-point touch target."
                    : rec.file.includes("overlays") ||
                        rec.file.includes("reference-workflows")
                      ? "Provide clear titles, dismissal or cancellation, and meaningful action names. Check keyboard focus and screen-reader navigation on device."
                      : "",
  };
  if (rec.name === "Accordion")
    Object.assign(guidance, {
      overview:
        "Expandable section for optional details, grouped settings or supporting information.",
      usage:
        "Use defaultOpen for uncontrolled disclosure, or open and onOpenChange to manage expanded state.",
      accessibility:
        "The header is a button with expanded and disabled states. Keep its title descriptive and avoid placing separate interactive elements inside it.",
    });
  if (rec.name === "Button")
    Object.assign(guidance, {
      overview:
        "Triggers a user action with semantic variants, loading feedback and optional icons.",
      usage:
        "Use primary for the main action, outline or ghost for secondary actions, and destructive for irreversible operations. Supply onPress to perform the action.",
      accessibility:
        "Use a descriptive label; icon-only actions require an accessibilityLabel. Loading and disabled block repeated activation.",
    });
  if (rec.name === "Checkbox")
    Object.assign(guidance, {
      usage:
        "Use checked and onChange for controlled state, or defaultChecked for uncontrolled state. Set indeterminate for a partially selected group.",
      accessibility:
        "Use a descriptive label. The component announces checked, mixed and disabled states.",
    });
  if (rec.name === "TextInput")
    Object.assign(guidance, {
      usage:
        "Use value and onChangeText for controlled input; use error for validation feedback and helper for supporting information.",
      accessibility:
        "Provide a visible label or accessibilityLabel. Keep validation messages meaningful and preserve the focus indicator.",
    });
  if (rec.name === "IconButton")
    Object.assign(guidance, {
      usage:
        "Supply icon and label; the label is announced when the control is icon-only.",
      accessibility:
        "Use a label that describes the action rather than the icon's appearance.",
    });
  if (typographyGuidance[rec.name])
    Object.assign(guidance, typographyGuidance[rec.name]);
  Object.assign(guidance, atomGuidance[rec.name]);
  story +=
    "const meta={title:" +
    q(rec.title) +
    ",id:" +
    q(id) +
    ",component:getFixture(" +
    q(rec.name) +
    ").component,args:{..." +
    q(scalarDefaults) +
    ",...getFixture(" +
    q(rec.name) +
    ").props},argTypes:" +
    q(argTypes).replace(/"\$(iconOptions|iconMapping)"/g, "$1") +
    ',parameters:{layout:"fullscreen",pulseDocId:' +
    q(id) +
    ",docs:{description:{component:" +
    q(guidance.overview) +
    "}}}} satisfies Meta;\nexport default meta;\ntype Story=StoryObj<typeof meta>;\n";
  const sourceExamples = [];
  for (const [i, variant] of rec.examples.entries()) {
    const storyKey = i === 0 ? "Playground" : "Example" + i;
    const fields = usageFields(rec.fixture);
    const explicit = [
      ...Object.keys(variant.args),
      ...(rec.name === "Button" ? ["variant"] : []),
    ];
    const code = formatUsage(
      rec.name,
      fields,
      variant.args,
      rec.defaults,
      explicit,
    );
    const imports = [
      "import { " + rec.name + " } from " + q(rec.moduleName) + ";",
    ];
    if (
      [
        "Box",
        "Stack",
        "HStack",
        "Surface",
        "MotionCollapse",
        "MotionEntrance",
        "BottomSheet",
      ].includes(rec.name)
    )
      imports.push('import { Text } from "@orrb/pulse";');
    if (rec.name === "PulseThemeProvider")
      imports.push('import { Text } from "@orrb/pulse";');
    if (code.includes("<Icon ") && rec.name !== "Icon")
      imports.push('import { Icon } from "@orrb/pulse-icons";');
    if (
      (code.includes("exampleNode") || code.includes("<Text>")) &&
      rec.name !== "Text"
    )
      imports.push('import { Text } from "@orrb/pulse";');
    const setup = [];
    if (code.includes("exampleNode"))
      setup.push("const exampleNode = <Text>Your morning commute</Text>;");
    if (code.includes("mediaSampleUri"))
      setup.push(
        'const mediaSampleUri = "https://your-authorized-image.example/photo.png"; // replace with your image URI',
      );
    if (code.includes("sampleImage"))
      setup.push("const sampleImage = { uri: " + q(names.uri) + " };");
    sourceExamples.push({
      ...variant,
      storyKey: i === 0 ? "playground" : "example-" + i,
      code,
      fields,
      explicit,
      imports: [...new Set(imports)].join("\n"),
      setup: setup.join("\n"),
    });
    story +=
      "export const " +
      storyKey +
      ":Story={name:" +
      q(variant.name) +
      ",args:" +
      argsSource(variant.args) +
      ",render:(args)=><InteractiveExample name=" +
      q(rec.name) +
      " args={args}/>,parameters:{pulseUsage:" +
      q({
        name: rec.name,
        fields,
        explicit,
        defaults: rec.defaults,
        imports: [...new Set(imports)].join("\n"),
        setup: setup.join("\n"),
        code,
      }) +
      "}};\n";
  }
  const file = path.join(storyDir, id + ".generated.stories.tsx");
  fs.writeFileSync(
    file,
    await prettier.format(story, { parser: "typescript" }),
  );
  fs.writeFileSync(
    sourcesPath + "/components/" + id + ".json",
    JSON.stringify(
      {
        name: rec.name,
        title: rec.title,
        moduleName: rec.moduleName,
        kind: rec.kind,
        api: orderedApi,
        defaults: rec.defaults,
        guidance,
        examples: sourceExamples.map((example) => ({
          ...example,
          showInDocs:
            example.storyKey === "playground" ||
            !(
              Object.keys(example.args).length > 0 &&
              Object.entries(example.args).every(([name, value]) => {
                const field = example.fields.find(
                  (field) => field.name === name,
                );
                try {
                  return (
                    JSON.stringify(value) ===
                    JSON.stringify(
                      JSON.parse(
                        field?.expression ?? rec.defaults[name] ?? "null",
                      ),
                    )
                  );
                } catch {
                  return false;
                }
              })
            ),
        })),
      },
      null,
      2,
    ),
  );
}
fs.writeFileSync(
  sourcesPath + "/catalog.json",
  JSON.stringify(
    metadata.map((r) => ({
      name: r.name,
      title: r.title,
      id: r.id,
      variants: r.examples.length,
    })),
    null,
    2,
  ),
);
console.log(
  "Generated",
  records.length,
  "component documentation files and",
  metadata.reduce((sum, r) => sum + r.examples.length, 0),
  "stories",
);
